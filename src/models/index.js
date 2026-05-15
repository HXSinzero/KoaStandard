const { sequelize, storagePath, existedBeforeConnect } = require('../db/sequelize');
const User = require('./user');
const logger = require('../utils/logger');

async function connectDatabase() {
  await sequelize.authenticate();
}

async function syncDatabase(options = {}) {
  await connectDatabase();
  await sequelize.sync(options);
}

async function ensureDatabase() {
  if (!existedBeforeConnect) {
    await syncDatabase();
    logger.info({ storagePath }, 'database file was missing, created sqlite database');
    return;
  }

  await connectDatabase();
}

module.exports = {
  sequelize,
  connectDatabase,
  syncDatabase,
  ensureDatabase,
  User
};
