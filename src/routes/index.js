const Router = require('@koa/router');
const healthRoutes = require('./health');
const pingRoutes = require('./ping');
const debugRoutes = require('./debug');
const userRoutes = require('./users');

const router = new Router();

router.use(healthRoutes.routes(), healthRoutes.allowedMethods());
router.use(pingRoutes.routes(), pingRoutes.allowedMethods());
router.use(debugRoutes.routes(), debugRoutes.allowedMethods());
router.use(userRoutes.routes(), userRoutes.allowedMethods());

module.exports = router;
