process.env.NODE_ENV = 'test';
process.env.PORT = '0';
process.env.LOG_LEVEL = process.env.LOG_LEVEL || 'silent';
process.env.DB_STORAGE = 'data/test.sqlite';

const createApp = require('../src/app');
const { sequelize, syncDatabase } = require('../src/models');

const app = createApp();

function requestJson(port, pathname, options) {
  return fetch(`http://127.0.0.1:${port}${pathname}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  }).then(async (response) => ({
    status: response.status,
    body: await response.json()
  }));
}

async function main() {
  await syncDatabase({ force: true });

  const server = app.listen(0, '127.0.0.1');

  await new Promise((resolve) => {
    server.once('listening', resolve);
  });

  const { port } = server.address();

  try {
    const health = await requestJson(port, '/health');
    const ping = await requestJson(port, '/api/ping');
    const runtime = await requestJson(port, '/api/debug/runtime');
    const createdUser = await requestJson(port, '/api/users', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Template User',
        email: 'template@example.com'
      })
    });
    const users = await requestJson(port, '/api/users');

    if (health.status !== 200 || health.body.status !== 'ok') {
      throw new Error('GET /health failed');
    }

    if (ping.status !== 200 || ping.body.data.message !== 'pong') {
      throw new Error('GET /api/ping failed');
    }

    if (runtime.status !== 200 || !runtime.body.data.node) {
      throw new Error('GET /api/debug/runtime failed');
    }

    if (createdUser.status !== 201 || createdUser.body.data.email !== 'template@example.com') {
      throw new Error('POST /api/users failed');
    }

    if (users.status !== 200 || users.body.data.length < 1) {
      throw new Error('GET /api/users failed');
    }

    console.log('Quick test passed: API and Sequelize SQLite are working.');
  } finally {
    server.close();
    await sequelize.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
