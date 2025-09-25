import { NextFunction, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '../libs/logger';
import { ActivityLogData } from '../utils/types/base.type';

export const createActivityInterceptor =
  () => (req: Request, res: Response, next: NextFunction) => {
    const originalSend = res.send.bind(res);
    let responseBody: unknown;

    const activityLog: ActivityLogData = {
      id: uuidv4(),
      method: req.method,
      ip: req.ip || req.connection.remoteAddress || '',
      level: 'info',
      url: req.originalUrl,
      status: res.statusCode,
      timestamp: new Date().toISOString(),
      res: {},
    };

    // Override res.send to capture response body with proper typing
    res.send = function (body: unknown): Response {
      responseBody = body;
      return originalSend(body);
    };

    res.on('finish', () => {
      activityLog.status = res.statusCode;

      // Safely handle response body
      if (responseBody !== undefined) {
        if (typeof responseBody === 'object' && responseBody !== null) {
          activityLog.res = { ...(responseBody as Record<string, unknown>) };
        } else if (typeof responseBody === 'string') {
          try {
            /* eslint-disable */
            // Try to parse JSON string
            activityLog.res = JSON.parse(responseBody);
          } catch (error) {
            // If it's not JSON, store as plain text
            activityLog.res = { message: responseBody };
          }
        } else {
          activityLog.res = { data: responseBody };
        }
      } else {
        activityLog.res = {};
      }

      if (
        !(
          req.originalUrl.includes('/logs') ||
          req.originalUrl === '/' ||
          req.originalUrl === '/health' ||
          req.originalUrl === '/secret-path'
        )
      ) {
        // logger.log('', { ...activityLog });
      }
    });

    next();
  };
