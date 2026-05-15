async function request(pathname, options) {
  const response = await fetch(pathname, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });

  const body = await response.json();

  if (!response.ok) {
    throw new Error(body.message || `Request failed with status ${response.status}`);
  }

  return body;
}

export function getHealth() {
  return request('/health');
}

export function getPing() {
  return request('/api/ping');
}

export function getRuntime() {
  return request('/api/debug/runtime');
}

export function postEcho(payload) {
  return request('/api/debug/echo', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function listUsers() {
  return request('/api/users');
}

export function createUser(payload) {
  return request('/api/users', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}
