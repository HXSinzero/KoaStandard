const Koa = require('koa');
const bodyParser = require('koa-bodyparser');
const routes = require('./routes');
const errorHandler = require('./middlewares/error-handler');
const requestLogger = require('./middlewares/request-logger');
const staticClient = require('./middlewares/static-client');

function createApp() {
  const app = new Koa();

  app.use(errorHandler);
  app.use(requestLogger);
  app.use(bodyParser());
  app.use(routes.routes());
  app.use(routes.allowedMethods());
  app.use(staticClient);

  return app;
}

module.exports = createApp;
