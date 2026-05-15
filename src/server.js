process.env.NODE_ENV = process.env.NODE_ENV || 'production';

const createApp = require('./app');
const config = require('./config');
const logger = require('./utils/logger');
const { ensureDatabase } = require('./models');

let server;

async function bootstrap() {
  await ensureDatabase();

  const app = createApp();

  server = app.listen(config.port, config.host, () => {
    logger.info(
      {
        env: config.env,
        host: config.host,
        port: config.port
      },
      'production server started'
    );
  });
}

function shutdown(signal) {
  logger.info({ signal }, 'shutdown signal received');

  if (!server) {
    process.exit(0);
  }

  server.close((error) => {
    if (error) {
      logger.error({ err: error }, 'server shutdown failed');
      process.exit(1);
    }

    logger.info('server closed');
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

process.on('uncaughtException', (error) => {
  logger.fatal({ err: error }, 'uncaught exception');
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  logger.fatal({ err: reason }, 'unhandled rejection');
  process.exit(1);
});

bootstrap().catch((error) => {
  logger.fatal({ err: error }, 'production server bootstrap failed');
  process.exit(1);
});
