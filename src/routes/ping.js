const Router = require('@koa/router');

const router = new Router({
  prefix: '/api'
});

router.get('/ping', (ctx) => {
  ctx.body = {
    success: true,
    data: {
      message: 'pong'
    }
  };
});

module.exports = router;
