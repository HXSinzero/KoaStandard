<script setup>
import { computed, onMounted, ref } from 'vue';
import { createUser, getHealth, getPing, getRuntime, listUsers, postEcho } from './api';

const loading = ref(false);
const error = ref('');
const health = ref(null);
const ping = ref(null);
const runtime = ref(null);
const echoText = ref('{"from":"vue3","purpose":"debug"}');
const echoResult = ref(null);
const users = ref([]);
const userForm = ref({
  name: 'Dev User',
  email: `dev-${Date.now()}@example.com`
});

const apiState = computed(() => {
  if (error.value) {
    return '连接异常';
  }

  if (health.value?.status === 'ok' && ping.value?.data?.message === 'pong') {
    return '已连接';
  }

  return '待检测';
});

async function refreshAll() {
  loading.value = true;
  error.value = '';

  try {
    const [healthResult, pingResult, runtimeResult] = await Promise.all([
      getHealth(),
      getPing(),
      getRuntime()
    ]);

    health.value = healthResult;
    ping.value = pingResult;
    runtime.value = runtimeResult.data;
    await refreshUsers();
  } catch (currentError) {
    error.value = currentError.message;
  } finally {
    loading.value = false;
  }
}

async function sendEcho() {
  error.value = '';

  try {
    echoResult.value = await postEcho(JSON.parse(echoText.value));
  } catch (currentError) {
    error.value = currentError.message;
  }
}

async function refreshUsers() {
  const userResult = await listUsers();
  users.value = userResult.data;
}

async function submitUser() {
  error.value = '';

  try {
    await createUser(userForm.value);
    userForm.value.email = `dev-${Date.now()}@example.com`;
    await refreshUsers();
  } catch (currentError) {
    error.value = currentError.message;
  }
}

onMounted(refreshAll);
</script>

<template>
  <main class="shell">
    <section class="workspace">
      <div class="summary">
        <p class="eyebrow">Koa2 + Vue3</p>
        <h1>协同调试工作台</h1>
        <p class="description">
          前端通过 Vite 代理访问 Koa API，生产构建后由 Koa 直接托管静态资源。
        </p>
        <div class="actions">
          <button type="button" @click="refreshAll" :disabled="loading">
            {{ loading ? '检测中' : '刷新状态' }}
          </button>
          <span class="status" :class="{ danger: error }">{{ apiState }}</span>
        </div>
        <p v-if="error" class="error">{{ error }}</p>
      </div>

      <div class="panel grid">
        <article>
          <span>Health</span>
          <strong>{{ health?.status || '-' }}</strong>
        </article>
        <article>
          <span>Ping</span>
          <strong>{{ ping?.data?.message || '-' }}</strong>
        </article>
        <article>
          <span>Node</span>
          <strong>{{ runtime?.node || '-' }}</strong>
        </article>
        <article>
          <span>Env</span>
          <strong>{{ runtime?.env || '-' }}</strong>
        </article>
      </div>
    </section>

    <section class="debug-grid">
      <div class="panel">
        <div class="panel-head">
          <h2>Echo 调试</h2>
          <button type="button" @click="sendEcho">发送</button>
        </div>
        <textarea v-model="echoText" spellcheck="false"></textarea>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2>响应结果</h2>
          <span>{{ runtime?.serverTime || '-' }}</span>
        </div>
        <pre>{{ JSON.stringify(echoResult || { waiting: true }, null, 2) }}</pre>
      </div>
    </section>

    <section class="data-grid">
      <div class="panel">
        <div class="panel-head">
          <h2>SQLite 用户表</h2>
          <button type="button" @click="submitUser">创建</button>
        </div>
        <div class="form-grid">
          <label>
            <span>姓名</span>
            <input v-model="userForm.name" type="text" />
          </label>
          <label>
            <span>邮箱</span>
            <input v-model="userForm.email" type="email" />
          </label>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2>用户列表</h2>
          <button type="button" @click="refreshUsers">刷新</button>
        </div>
        <ul class="user-list">
          <li v-for="user in users" :key="user.id">
            <strong>{{ user.name }}</strong>
            <span>{{ user.email }}</span>
          </li>
          <li v-if="users.length === 0" class="empty">暂无数据</li>
        </ul>
      </div>
    </section>
  </main>
</template>
