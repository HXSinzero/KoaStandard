const fs = require('node:fs');
const path = require('node:path');
const { Sequelize } = require('sequelize');
const config = require('../config');
const logger = require('../utils/logger');

const storagePath = path.resolve(process.cwd(), config.db.storage);
const storageDir = path.dirname(storagePath);
const existedBeforeConnect = config.db.dialect === 'sqlite' && fs.existsSync(storagePath);

if (config.db.dialect === 'sqlite' && !fs.existsSync(storageDir)) {
  fs.mkdirSync(storageDir, { recursive: true });
}

const sequelize = new Sequelize({
  dialect: config.db.dialect,
  storage: storagePath,
  logging: config.db.logging ? (message) => logger.debug(message) : false
});

module.exports = {
  sequelize,
  storagePath,
  existedBeforeConnect
};
