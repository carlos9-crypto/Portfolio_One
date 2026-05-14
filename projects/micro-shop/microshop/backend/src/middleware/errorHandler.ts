import { Request, Response, NextFunction } from 'express';

// Logger simple inline (sin depender de archivos externos)
const logger = {
  info: (msg: string, meta?: any) => console.log(`\x1b[36m[INFO]\x1b[0m ${msg}`, meta || ''),
  error: (msg: string, meta?: any) => console.error(`\x1b[31m[ERROR]\x1b[0m ${msg}`, meta || ''),
  warn: (msg: string, meta?: any) => console.warn(`\x1b[33m[WARN]\x1b[0m ${msg}`, meta || '')
};

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  logger.error(`${message}`, {
    stack: err.stack,
    statusCode,
    path: req.path,
    method: req.method
  });

  res.status(statusCode).json({
    error: {
      message,
      statusCode,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    },
    timestamp: new Date().toISOString()
  });
};

export const asyncHandler = (fn: Function) => (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};