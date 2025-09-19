import { Options } from 'swagger-jsdoc';

const swaggerOptions: Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Node.js API Documentation',
      version: '1.0.0',
      description:
        'API documentation for Node.js application with Winston logger',
      contact: {
        name: 'API Support',
        email: 'support@example.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
      {
        url: 'https://api.example.com',
        description: 'Production server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        // Error response schema
        ErrorResponse: {
          type: 'object',
          properties: {
            statusCode: {
              type: 'integer',
              example: 400,
            },
            message: {
              type: 'string',
              example: 'Bad Request',
            },
            property: {
              type: 'string',
              example: 'email',
            },
          },
        },
        // Pagination response schema
        PaginatedResponse: {
          type: 'object',
          properties: {
            data: {
              type: 'array',
              items: {
                type: 'object',
              },
            },
            pagination: {
              type: 'object',
              properties: {
                page: {
                  type: 'integer',
                  example: 1,
                },
                itemsPerPage: {
                  type: 'integer',
                  example: 10,
                },
                total: {
                  type: 'integer',
                  example: 100,
                },
                lastPage: {
                  type: 'integer',
                  example: 10,
                },
                prev: {
                  type: 'integer',
                  nullable: true,
                  example: null,
                },
                next: {
                  type: 'integer',
                  nullable: true,
                  example: 2,
                },
              },
            },
          },
        },
        // Log query parameters
        LogQuery: {
          type: 'object',
          properties: {
            logType: {
              type: 'string',
              enum: ['ERROR', 'ACTIVITY'],
              example: 'ERROR',
            },
            startDate: {
              type: 'string',
              format: 'date-time',
              example: '2024-01-01T00:00:00Z',
            },
            endDate: {
              type: 'string',
              format: 'date-time',
              example: '2024-01-31T23:59:59Z',
            },
            timeUnit: {
              type: 'string',
              enum: ['h', 'd', 'w', 'm', 'y'],
              example: 'd',
            },
            timeFrame: {
              type: 'integer',
              example: 7,
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts', './src/**/*.dto.ts'], // Path to your API routes
};

export default swaggerOptions;
