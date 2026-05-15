const path = require('node:path');
const fs = require('node:fs');
const send = require('koa-send');
const serve = require('koa-static');
const config = require('../config');
const logger = require('../utils/logger');

const distPath = path.resolve(process.cwd(), config.clientDist);
const staticMiddleware = serve(distPath);

function shouldFallbackToSpa(ctx) {
  if (ctx.method !== 'GET') {
    return false;
  }

  if (ctx.path.startsWith('/api') || ctx.path === '/health') {
    return false;
  }

  return ctx.accepts('html');
}

async function staticClient(ctx, next) {
  if (!config.serveClient) {
    await next();
    return;
  }

  if (!fs.existsSync(distPath)) {
    logger.warn({ distPath }, 'client dist directory was not found');
    await next();
    return;
  }

  await staticMiddleware(ctx, async () => {
    await next();

    if (ctx.status === 404 && shouldFallbackToSpa(ctx)) {
      await send(ctx, 'index.html', { root: distPath });
    }
  });
}

module.exports = staticClient;
