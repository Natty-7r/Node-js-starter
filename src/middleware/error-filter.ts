import { ErrorRequestHandler, NextFunction, Request, Response } from 'express';
import { v4 as uuid } from 'uuid';
import { logger } from '../libs/logger';
import { parseStackTrace } from '../utils/helpers/parser.helper';
import { ErrorLogData } from '../utils/types/base.type';

// Define a proper error interface
interface AppError extends Error {
  statusCode?: number;
  status?: number;
  property?: string;
  stack?: string;
  message: string;
}

export const createErrorFilter =
  (): ErrorRequestHandler =>
  (error: unknown, req: Request, res: Response, _next: NextFunction) => {
    // Safely extract error properties with defaults
    const appError = error as AppError;
    const messageResponse = appError.message || 'Internal Server Error';
    const property = appError.property;

    let stackInfo;
    if (appError.stack) {
      stackInfo = parseStackTrace(appError.stack);
    }

    const statusCode = appError.statusCode || appError.status || 500;

    const loggerResponse: ErrorLogData = {
      id: uuid(),
      status: statusCode,
      url: req.url,
      level: 'error',
      method: req.method,
      ip: req.ip || req.connection.remoteAddress || '',
      timestamp: new Date().toISOString(),
      stack: appError.stack,
      ...stackInfo,
    };

    // Handle error message safely
    let errorMessage: string;
    if (typeof appError.message === 'string') {
      errorMessage = appError.message;
    } else if (
      appError.message &&
      typeof appError.message === 'object' &&
      'message' in appError.message
    ) {
      errorMessage = (appError.message as { message: string }).message;
    } else {
      errorMessage = 'Unknown error occurred';
    }

    if (statusCode >= 400 && statusCode < 500) {
      // Log user errors as activity
      logger.log(errorMessage, {
        ...loggerResponse,
        level: 'info', // Override level for client errors
      });
    } else {
      // Log server errors as errors
      logger.error(errorMessage, loggerResponse as any);
    }

    res.status(statusCode).json({
      statusCode,
      message: messageResponse,
      property,
      ...(process.env.NODE_ENV !== 'production' && { stack: appError.stack }),
    });
  };
