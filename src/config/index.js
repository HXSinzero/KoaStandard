require('dotenv').config();

const config = {
  env: process.env.NODE_ENV || 'development',
  appName: process.env.APP_NAME || 'koa-standard',
  host: process.env.HOST || '0.0.0.0',
  port: Number.parseInt(process.env.PORT || '3000', 10),
  logLevel: process.env.LOG_LEVEL || 'info',
  clientDist: process.env.CLIENT_DIST || 'client/dist',
  serveClient: process.env.SERVE_CLIENT === 'true' || process.env.NODE_ENV === 'production',
  db: {
    dialect: process.env.DB_DIALECT || 'sqlite',
    storage: process.env.DB_STORAGE || 'data/app.sqlite',
    logging: process.env.DB_LOGGING === 'true'
  }
};

module.exports = config;
