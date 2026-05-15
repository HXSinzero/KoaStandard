process.env.NODE_ENV = process.env.NODE_ENV || 'development';

const createApp = require('./app');
const config = require('./config');
const logger = require('./utils/logger');
const { ensureDatabase } = require('./models');

async function bootstrap() {
  await ensureDatabase();

  const app = createApp();

  return app.listen(config.port, config.host, () => {
    logger.info(
      {
        env: config.env,
        host: config.host,
        port: config.port
      },
      'development server started'
    );
  });
}

module.exports = bootstrap().catch((error) => {
  logger.fatal({ err: error }, 'development server bootstrap failed');
  process.exit(1);
});
