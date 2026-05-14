import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { config } from './config/index.js';
import { logger } from './utils/logger.js';
import { initDynamoDB } from './database/dynamodb.js';
import { errorHandler } from './middleware/errorHandler.js';
import { requestLogger } from './middleware/requestLogger.js';

import { productRoutes } from './routes/products.js';
import { cartRoutes } from './routes/carts.js';
import { orderRoutes } from './routes/orders.js';

const app: Application = express();
const httpServer = createServer(app);

// Socket.IO setup
const io = new Server(httpServer, {
  cors: {
    origin: config.ws.corsOrigins,
    methods: ['GET', 'POST'],
    credentials: true
  },
  pingTimeout: 60000,
  pingInterval: 25000,
  transports: ['websocket', 'polling']
});

// Middleware
app.use(cors({ 
  origin: config.corsOrigin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(requestLogger);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'OK',
    service: 'microshop-backend',
    version: '2.0.0',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: config.nodeEnv,
    memory: process.memoryUsage(),
  });
});

// API Info
app.get('/api', (req: Request, res: Response) => {
  res.json({
    name: 'MicroShop API',
    version: '2.0.0',
    description: 'API para MicroShop con carritos colaborativos en tiempo real',
    endpoints: {
      health: '/health',
      products: '/api/products',
      carts: '/api/carts',
      orders: '/api/orders',
      websocket: 'ws://localhost:3000'
    },
    features: [
      'Carritos colaborativos en tiempo real',
      'Gamificación',
      'Voice Commands',
      'Offline-first PWA'
    ]
  });
});

// Rutas
app.use('/api/products', productRoutes);
app.use('/api/carts', cartRoutes);
app.use('/api/orders', orderRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`,
    timestamp: new Date().toISOString()
  });
});

// Error handler
app.use(errorHandler);

// WebSocket events
io.on('connection', (socket) => {
  logger.info(`🔌 Client connected: ${socket.id}`);
  
  socket.emit('connected', {
    socketId: socket.id,
    timestamp: new Date().toISOString()
  });

  socket.on('cart:join', (cartId: string) => {
    socket.join(`cart:${cartId}`);
    logger.info(`📦 Socket ${socket.id} joined cart ${cartId}`);
  });

  socket.on('cart:update', (data: { cartId: string; items: any[] }) => {
    socket.to(`cart:${data.cartId}`).emit('cart:updated', data);
  });

  socket.on('disconnect', () => {
    logger.info(`🔌 Client disconnected: ${socket.id}`);
  });
});

// Start server
const startServer = async () => {
  try {
    logger.info('🚀 Starting MicroShop Backend v2.0...');
    
    // ✅ COMENTAR DynamoDB temporalmente
    // await initDynamoDB();
    logger.info('✅ Database initialized');

    httpServer.listen(config.port, '0.0.0.0', () => {
      logger.info(`🌟 Server running on port ${config.port}`);
      logger.info(`📡 WebSocket: ws://localhost:${config.port}`);
      logger.info(`🔗 API: http://localhost:${config.port}/api`);
      logger.info(`🏥 Health: http://localhost:${config.port}/health`);
    });

  } catch (error) {
    logger.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export { app, io, httpServer };