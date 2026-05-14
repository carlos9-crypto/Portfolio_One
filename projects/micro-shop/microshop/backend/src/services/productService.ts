import { GetCommand, PutCommand, QueryCommand, ScanCommand, UpdateCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { getDocumentClient, tables } from '../database/dynamodb.js';
import { logger } from '../utils/logger.js';
import { v4 as uuidv4 } from 'uuid';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  imageUrl?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  metadata?: Record<string, any>;
}

export interface CreateProductInput extends Omit<Product, 'id' | 'createdAt' | 'updatedAt'> {}
export interface UpdateProductInput extends Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>> {}

const TABLE_NAME = tables.products.TableName;

export const productService = {
  // 📋 Listar productos con filtros
  async listProducts(filters?: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    limit?: number;
    lastEvaluatedKey?: any;
  }): Promise<{ items: Product[]; lastEvaluatedKey?: any }> {
    try {
      const client = getDocumentClient();
      
      // Si hay categoría, usar índice
      if (filters?.category) {
        const result = await client.send(new QueryCommand({
          TableName: TABLE_NAME,
          IndexName: 'category-index',
          KeyConditionExpression: 'category = :category',
          ExpressionAttributeValues: { ':category': filters.category },
          Limit: filters?.limit || 20,
          ExclusiveStartKey: filters?.lastEvaluatedKey
        }));
        
        return {
          items: result.Items as Product[] || [],
          lastEvaluatedKey: result.LastEvaluatedKey
        };
      }
      
      // Búsqueda general con Scan + filtro
      const scanParams: any = {
        TableName: TABLE_NAME,
        Limit: filters?.limit || 20,
        ExclusiveStartKey: filters?.lastEvaluatedKey
      };
      
      if (filters?.search) {
        scanParams.FilterExpression = 'contains(#name, :search) OR contains(description, :search)';
        scanParams.ExpressionAttributeNames = { '#name': 'name' };
        scanParams.ExpressionAttributeValues = { ':search': filters.search };
      }
      
      const result = await client.send(new ScanCommand(scanParams));
      
      return {
        items: (result.Items as Product[] || []).filter((p: Product) => {
          if (filters?.minPrice && p.price < filters.minPrice) return false;
          if (filters?.maxPrice && p.price > filters.maxPrice) return false;
          return true;
        }),
        lastEvaluatedKey: result.LastEvaluatedKey
      };
    } catch (error) {
      logger.error('Error listing products:', error);
      throw new Error('Failed to fetch products');
    }
  },

  // 🔍 Obtener producto por ID
  async getProductById(id: string): Promise<Product | null> {
    try {
      const client = getDocumentClient();
      const result = await client.send(new GetCommand({
        TableName: TABLE_NAME,
        Key: { id }
      }));
      return result.Item as Product || null;
    } catch (error) {
      logger.error(`Error fetching product ${id}:`, error);
      throw new Error('Failed to fetch product');
    }
  },

  // ➕ Crear nuevo producto
  async createProduct(input: CreateProductInput): Promise<Product> {
    try {
      const now = new Date().toISOString();
      const product: Product = {
        id: uuidv4(),
        ...input,
        createdAt: now,
        updatedAt: now
      };
      
      const client = getDocumentClient();
      await client.send(new PutCommand({
        TableName: TABLE_NAME,
        Item: product
      }));
      
      logger.info(`✅ Product created: ${product.id}`);
      return product;
    } catch (error) {
      logger.error('Error creating product:', error);
      throw new Error('Failed to create product');
    }
  },

  // ✏️ Actualizar producto
  async updateProduct(id: string, updates: UpdateProductInput): Promise<Product> {
    try {
      const now = new Date().toISOString();
      
      // Construir UpdateExpression dinámicamente
      const updateExpressions: string[] = [];
      const expressionAttributeNames: Record<string, string> = {};
      const expressionAttributeValues: Record<string, any> = {};
      
      Object.entries(updates).forEach(([key, value]) => {
        if (value !== undefined) {
          updateExpressions.push(`#${key} = :${key}`);
          expressionAttributeNames[`#${key}`] = key;
          expressionAttributeValues[`:${key}`] = value;
        }
      });
      
      updateExpressions.push('#updatedAt = :updatedAt');
      expressionAttributeNames['#updatedAt'] = 'updatedAt';
      expressionAttributeValues[':updatedAt'] = now;
      
      const client = getDocumentClient();
      const result = await client.send(new UpdateCommand({
        TableName: TABLE_NAME,
        Key: { id },
        UpdateExpression: `SET ${updateExpressions.join(', ')}`,
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: expressionAttributeValues,
        ReturnValues: 'ALL_NEW'
      }));
      
      logger.info(`✏️ Product updated: ${id}`);
      return result.Attributes as Product;
    } catch (error) {
      logger.error(`Error updating product ${id}:`, error);
      throw new Error('Failed to update product');
    }
  },

  // 🗑️ Eliminar producto (soft delete)
  async deleteProduct(id: string): Promise<boolean> {
    try {
      const client = getDocumentClient();
      
      // Soft delete: marcar como eliminado
      await client.send(new UpdateCommand({
        TableName: TABLE_NAME,
        Key: { id },
        UpdateExpression: 'SET #deleted = :deleted, #updatedAt = :updatedAt',
        ExpressionAttributeNames: {
          '#deleted': 'deleted',
          '#updatedAt': 'updatedAt'
        },
        ExpressionAttributeValues: {
          ':deleted': true,
          ':updatedAt': new Date().toISOString()
        }
      }));
      
      logger.info(`🗑️ Product soft-deleted: ${id}`);
      return true;
    } catch (error) {
      logger.error(`Error deleting product ${id}:`, error);
      throw new Error('Failed to delete product');
    }
  }
};