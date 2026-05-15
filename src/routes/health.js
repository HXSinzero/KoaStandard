const Router = require('@koa/router');

const router = new Router();

router.get('/health', (ctx) => {
  ctx.body = {
    success: true,
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  };
});

module.exports = router;
