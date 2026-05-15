const Router = require('@koa/router');
const userService = require('../services/user-service');

const router = new Router({
  prefix: '/api/users'
});

router.get('/', async (ctx) => {
  const users = await userService.listUsers();

  ctx.body = {
    success: true,
    data: users
  };
});

router.post('/', async (ctx) => {
  const user = await userService.createUser(ctx.request.body || {});

  ctx.status = 201;
  ctx.body = {
    success: true,
    data: user
  };
});

module.exports = router;
