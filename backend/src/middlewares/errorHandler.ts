import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors';

const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.name,
      message: err.message,
      status: err.statusCode,
    });
    return;
  }

  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'InternalServerError',
    message: 'Internal server error',
    status: 500,
  });
};

export default errorHandler;
