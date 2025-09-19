import 'dotenv/config';
import http from 'http';
import { logger } from '../libs/logger';
import app from './app';

export const startServer = () => {
  const port = process.env.PORT || 3000;
  const server = http.createServer(app);

  // Start server
  server.listen(port, () => {
    logger.log(`🚀 Server running at http://localhost:${port}`);
  });

  // Global error handling
  server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.syscall !== 'listen') throw err;

    switch (err.code) {
      case 'EACCES':
        logger.error('❌ Port requires elevated privileges');
        process.exit(1);
        break;
      case 'EADDRINUSE':
        logger.error('❌ Port is already in use');
        process.exit(1);
        break;
      default:
        throw err;
    }
  });

  // Graceful shutdown
  const shutdown = () => {
    logger.log('🛑 Server shutting down...');
    server.close(() => process.exit(0));
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  return server;
};
