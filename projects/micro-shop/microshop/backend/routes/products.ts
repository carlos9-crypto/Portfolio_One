import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';

export const productRoutes = Router();

// GET /api/products
productRoutes.get('/', asyncHandler(async (req, res) => {
  res.json({
    message: 'Products endpoint - Coming soon!',
    timestamp: new Date().toISOString()
  });
}));

// GET /api/products/:id
productRoutes.get('/:id', asyncHandler(async (req, res) => {
  res.json({
    message: `Product ${req.params.id} - Coming soon!`,
    timestamp: new Date().toISOString()
  });
}));