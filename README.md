# Koa Standard

一个简洁的 Koa2 + Vue3 全栈模板，包含日志模块、路由模块、快速测试入口、生产入口，以及前后端协同调试框架。

## 目录

```text
src/
  app.js                  # Koa 应用工厂
  dev.js                  # 快速开发/调试入口
  server.js               # 生产入口
  config/
    index.js              # 环境配置
  middlewares/
    error-handler.js      # 统一错误处理中间件
    request-logger.js     # 请求日志中间件
  db/
    sequelize.js          # Sequelize 连接
  models/
    index.js              # 模型聚合与数据库初始化
    user.js               # 示例 User 模型
  services/
    user-service.js       # 示例业务服务
  routes/
    index.js              # 路由汇总
    debug.js              # 协同调试接口
    health.js             # 健康检查路由
    ping.js               # 示例路由
    users.js              # Sequelize 示例接口
  utils/
    logger.js             # 日志模块
client/
  src/
    App.vue               # Vue3 调试工作台
    api.js                # 前端 API 封装
  vite.config.js          # Vite 开发代理
scripts/
  quick-test.js           # 快速接口自测脚本
```

## 使用

```bash
npm install
cp .env.example .env
npm run dev
```

默认会同时启动：

- Koa API：`http://127.0.0.1:3000`
- Vue Web：`http://127.0.0.1:5173`

快速自测：

```bash
npm run test:quick
```

同步 SQLite 表结构：

```bash
npm run db:sync
```

构建前端：

```bash
npm run build
```

生产启动：

```bash
npm run build
npm start
```

## 入口说明

- `src/dev.js`：面向本地快速调试，默认开启 `NODE_ENV=development`。
- `client/vite.config.js`：开发环境将 `/api` 和 `/health` 代理到 Koa 服务。
- `scripts/quick-test.js`：启动一个临时服务并请求基础接口，适合快速验证模板是否工作。
- `src/server.js`：面向生产环境，包含启动日志、异常监听、优雅关闭，并托管 `client/dist`。

## 协同调试机制

开发环境：

```bash
npm run dev
```

这个命令会通过 `concurrently` 同时启动 Koa 和 Vite。前端请求 `/api/*`、`/health` 时由 Vite 代理到 Koa，因此前端代码里可以直接写相对路径。

生产环境：

```bash
npm run build
npm start
```

Koa 会在 `NODE_ENV=production` 时自动托管 `client/dist`，并对非 API 的 HTML 请求回退到 Vue 入口页，方便后续接入 Vue Router。

## 默认接口

- `GET /health`：健康检查
- `GET /api/ping`：示例 API
- `GET /api/debug/runtime`：运行时信息
- `POST /api/debug/echo`：请求体回显
- `GET /api/users`：查询用户列表
- `POST /api/users`：创建用户

## ORM 模块

默认使用 Sequelize + SQLite，配置项在 `.env`：

```bash
DB_DIALECT=sqlite
DB_STORAGE=data/app.sqlite
DB_LOGGING=false
```

启动时如果 SQLite 数据库文件不存在，应用会自动创建 `data/app.sqlite` 并同步表结构；如果文件已存在，则只做连接校验。也可以手动执行 `npm run db:sync` 同步表结构。
