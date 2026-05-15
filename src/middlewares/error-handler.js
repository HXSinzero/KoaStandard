const logger = require('../utils/logger');

async function errorHandler(ctx, next) {
  try {
    await next();
  } catch (error) {
    const isOrmClientError =
      error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError';
    const status = error.status || error.statusCode || (isOrmClientError ? 400 : 500);

    logger.error(
      {
        err: error,
        method: ctx.method,
        path: ctx.path,
        status
      },
      'request failed'
    );

    ctx.status = status;
    ctx.body = {
      success: false,
      message: status >= 500 ? 'Internal Server Error' : error.message
    };
  }
}

module.exports = errorHandler;
