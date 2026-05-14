import { DynamoDBClient, CreateTableCommand, DescribeTableCommand } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { config } from '../config/index.js';
import { logger } from '../utils/logger.js';

let dynamoDBClient: DynamoDBClient | null = null;
let documentClient: DynamoDBDocumentClient | null = null;

export const getDynamoDBClient = (): DynamoDBClient => {
  if (!dynamoDBClient) {
    dynamoDBClient = new DynamoDBClient({
      region: config.aws.region,
      endpoint: config.aws.dynamodbEndpoint,
      credentials: {
        accessKeyId: config.aws.accessKeyId,
        secretAccessKey: config.aws.secretAccessKey
      },
      maxAttempts: 3,
      retryMode: 'standard'
    });
    logger.info('✅ DynamoDB client created successfully');
  }
  return dynamoDBClient;
};

export const getDocumentClient = (): DynamoDBDocumentClient => {
  if (!documentClient) {
    const client = getDynamoDBClient();
    documentClient = DynamoDBDocumentClient.from(client, {
      marshallOptions: {
        convertEmptyValues: true,
        removeUndefinedValues: true,
        convertClassInstanceToMap: true,
      },
    });
    logger.info('✅ DynamoDB Document client created successfully');
  }
  return documentClient;
};

// Definición de tablas
export const tables = {
  products: {
    TableName: 'microshop-products',
    KeySchema: [
      { AttributeName: 'id', KeyType: 'HASH' }
    ],
    AttributeDefinitions: [
      { AttributeName: 'id', AttributeType: 'S' },
      { AttributeName: 'category', AttributeType: 'S' },
      { AttributeName: 'price', AttributeType: 'N' }
    ],
    GlobalSecondaryIndexes: [
      {
        IndexName: 'category-index',
        KeySchema: [
          { AttributeName: 'category', KeyType: 'HASH' }
        ],
        Projection: { ProjectionType: 'ALL' }
      },
      {
        IndexName: 'price-index',
        KeySchema: [
          { AttributeName: 'price', KeyType: 'HASH' }
        ],
        Projection: { ProjectionType: 'ALL' }
      }
    ],
    BillingMode: 'PAY_PER_REQUEST'
  },
  carts: {
    TableName: 'microshop-carts',
    KeySchema: [
      { AttributeName: 'id', KeyType: 'HASH' }
    ],
    AttributeDefinitions: [
      { AttributeName: 'id', AttributeType: 'S' },
      { AttributeName: 'userId', AttributeType: 'S' },
      { AttributeName: 'updatedAt', AttributeType: 'S' }
    ],
    GlobalSecondaryIndexes: [
      {
        IndexName: 'userId-index',
        KeySchema: [
          { AttributeName: 'userId', KeyType: 'HASH' }
        ],
        Projection: { ProjectionType: 'ALL' }
      }
    ],
    BillingMode: 'PAY_PER_REQUEST'
  },
  orders: {
    TableName: 'microshop-orders',
    KeySchema: [
      { AttributeName: 'id', KeyType: 'HASH' }
    ],
    AttributeDefinitions: [
      { AttributeName: 'id', AttributeType: 'S' },
      { AttributeName: 'userId', AttributeType: 'S' },
      { AttributeName: 'createdAt', AttributeType: 'S' },
      { AttributeName: 'status', AttributeType: 'S' }
    ],
    GlobalSecondaryIndexes: [
      {
        IndexName: 'userId-status-index',
        KeySchema: [
          { AttributeName: 'userId', KeyType: 'HASH' },
          { AttributeName: 'status', KeyType: 'RANGE' }
        ],
        Projection: { ProjectionType: 'ALL' }
      },
      {
        IndexName: 'createdAt-index',
        KeySchema: [
          { AttributeName: 'createdAt', KeyType: 'HASH' }
        ],
        Projection: { ProjectionType: 'ALL' }
      }
    ],
    BillingMode: 'PAY_PER_REQUEST'
  },
  users: {
    TableName: 'microshop-users',
    KeySchema: [
      { AttributeName: 'id', KeyType: 'HASH' }
    ],
    AttributeDefinitions: [
      { AttributeName: 'id', AttributeType: 'S' },
      { AttributeName: 'email', AttributeType: 'S' }
    ],
    GlobalSecondaryIndexes: [
      {
        IndexName: 'email-index',
        KeySchema: [
          { AttributeName: 'email', KeyType: 'HASH' }
        ],
        Projection: { ProjectionType: 'ALL' }
      }
    ],
    BillingMode: 'PAY_PER_REQUEST'
  }
};

export const initDynamoDB = async (): Promise<void> => {
  const client = getDynamoDBClient();
  
  try {
    // Crear todas las tablas
    for (const [tableName, tableConfig] of Object.entries(tables)) {
      try {
        // Verificar si la tabla ya existe
        await client.send(new DescribeTableCommand({ 
          TableName: tableConfig.TableName 
        }));
        logger.info(`✅ Tabla ${tableName} ya existe`);
      } catch (error: any) {
        if (error.name === 'ResourceNotFoundException') {
          // Crear la tabla
          await client.send(new CreateTableCommand(tableConfig as any));
          logger.info(` Creando tabla ${tableName}...`);
          
          // Esperar a que la tabla esté activa
          await waitForTableActive(tableConfig.TableName);
          logger.info(`✅ Tabla ${tableName} creada y activa`);
        } else {
          throw error;
        }
      }
    }
    
    logger.info('🎉 Todas las tablas de DynamoDB están listas');
  } catch (error) {
    logger.error('❌ Error inicializando DynamoDB:', error);
    throw error;
  }
};

const waitForTableActive = async (tableName: string, maxAttempts = 10): Promise<void> => {
  const client = getDynamoDBClient();
  
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const result = await client.send(new DescribeTableCommand({ TableName: tableName }));
      if (result.Table?.TableStatus === 'ACTIVE') {
        return;
      }
    } catch (error) {
      // Ignorar errores y reintentar
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  throw new Error(`Timeout esperando que la tabla ${tableName} esté activa`);
};

export const createAllTables = async (): Promise<void> => {
  await initDynamoDB();
};

export default {
  getDynamoDBClient,
  getDocumentClient,
  initDynamoDB,
  tables
};