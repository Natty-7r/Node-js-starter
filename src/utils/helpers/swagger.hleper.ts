import { Express } from 'express';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import swaggerOptions from '../../config/swagger.config';
import { logger } from '../../libs/logger';
export const setupSwagger = (app: Express): void => {
  const specs = swaggerJsdoc(swaggerOptions);

  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(specs, {
      explorer: true,
      customCss: '.swagger-ui .topbar { display: none }',
      customSiteTitle: 'API Documentation',
    })
  );

  logger.debug('Swagger documentation available at /api-docs');
};
