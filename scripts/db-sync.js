const { sequelize, syncDatabase } = require('../src/models');
const logger = require('../src/utils/logger');

async function main() {
  await syncDatabase();
  logger.info('database synced');
}

main()
  .catch((error) => {
    logger.fatal({ err: error }, 'database sync failed');
    process.exitCode = 1;
  })
  .finally(async () => {
    await sequelize.close();
  });
