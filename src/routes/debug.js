const Router = require('@koa/router');
const config = require('../config');

const router = new Router({
  prefix: '/api/debug'
});

router.get('/runtime', (ctx) => {
  ctx.body = {
    success: true,
    data: {
      appName: config.appName,
      env: config.env,
      node: process.version,
      pid: process.pid,
      uptime: process.uptime(),
      serverTime: new Date().toISOString()
    }
  };
});

router.post('/echo', (ctx) => {
  ctx.body = {
    success: true,
    data: {
      headers: {
        'content-type': ctx.get('content-type'),
        'user-agent': ctx.get('user-agent')
      },
      body: ctx.request.body || null,
      receivedAt: new Date().toISOString()
    }
  };
});

module.exports = router;
