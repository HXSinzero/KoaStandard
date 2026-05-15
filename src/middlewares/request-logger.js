const logger = require('../utils/logger');

async function requestLogger(ctx, next) {
  const startedAt = Date.now();

  await next();

  const responseTime = Date.now() - startedAt;

  logger.info(
    {
      method: ctx.method,
      path: ctx.path,
      status: ctx.status,
      responseTime
    },
    'request completed'
  );

  ctx.set('X-Response-Time', `${responseTime}ms`);
}

module.exports = requestLogger;
