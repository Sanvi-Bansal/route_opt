const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

function getToken() {
  try {
    return localStorage.getItem('routeopt_token');
  } catch {
    return null;
  }
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem('routeopt_token', token);
    else localStorage.removeItem('routeopt_token');
  } catch {
    // The app can still run when browser storage is unavailable; requests will be unauthenticated.
  }
}

export async function apiRequest(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch (error) {
    const networkError = new Error(
      'Cannot connect to RouteOpt backend. Start the CE2 server and check the API URL.'
    );
    networkError.cause = error;
    throw networkError;
  }

  const responseText = await response.text();
  let data = null;
  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = { message: responseText };
    }
  }

  if (!response.ok) {
    const error = new Error(data?.message || response.statusText || 'Request failed');
    error.status = response.status;
    error.data = data;
    throw error;
  }
  return data;
}

export const AuthAPI = {
  register: (name, email, password) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),
  login: (email, password) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => apiRequest('/auth/me'),
};

export const StopsAPI = {
  list: () => apiRequest('/stops'),
  create: (stop) =>
    apiRequest('/stops', { method: 'POST', body: JSON.stringify(stop) }),
  update: (id, updates) =>
    apiRequest(`/stops/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),
  remove: (id) =>
    apiRequest(`/stops/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  clear: () => apiRequest('/stops', { method: 'DELETE' }),
  listSets: () => apiRequest('/stops/sets/list'),
  saveSet: (name, stops) =>
    apiRequest('/stops/sets', {
      method: 'POST',
      body: JSON.stringify({ name, stops }),
    }),
  deleteSet: (name) =>
    apiRequest(`/stops/sets/${encodeURIComponent(name)}`, { method: 'DELETE' }),
};

export const RoutesAPI = {
  optimize: (payload) =>
    apiRequest('/routes/optimize', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  list: () => apiRequest('/routes'),
  get: (id) => apiRequest(`/routes/${encodeURIComponent(id)}`),
  remove: (id) =>
    apiRequest(`/routes/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  clear: () => apiRequest('/routes', { method: 'DELETE' }),
  stats: () => apiRequest('/routes/stats/summary'),
};
