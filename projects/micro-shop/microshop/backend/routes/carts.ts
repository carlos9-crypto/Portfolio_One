import { Router } from 'express';
import { asyncHandler } from '../../middleware/errorHandler.js';

export const cartRoutes = Router();

// GET /api/carts
cartRoutes.get('/', asyncHandler(async (req, res) => {
  res.json({
    message: 'Carts endpoint - Coming soon!',
    timestamp: new Date().toISOString()
  });
}));