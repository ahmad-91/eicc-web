// src/api/index.js
export const BASE = 'http://127.0.0.1:8000/api';

const TOKEN_KEY = 'zha_admin_token';

async function req(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const hasBody = options.body !== undefined;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 70000);

  try {
    const res = await fetch(`${BASE}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(hasBody && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `HTTP ${res.status}`);
    }
    return res.json();

  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('الطلب استغرق وقتاً طويلاً، تحقق من اتصالك');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

// ── Hero ──────────────────────────────────────────────────────────────────
// GET  /hero
// PUT  /hero
export const heroApi = {
  get:    ()     => req('/hero'),
  update: (data) => req('/hero', { method: 'PUT', body: JSON.stringify(data) }),
};

// ── About ─────────────────────────────────────────────────────────────────
// GET  /about
// PUT  /about
export const aboutApi = {
  get:    ()     => req('/about'),
  update: (data) => req('/about', { method: 'PUT', body: JSON.stringify(data) }),
};

// ── Contact ───────────────────────────────────────────────────────────────
// GET  /contact
// PUT  /contact
export const contactApi = {
  get:    ()     => req('/contact'),
  update: (data) => req('/contact', { method: 'PUT', body: JSON.stringify(data) }),
};

// ── Projects ──────────────────────────────────────────────────────────────
// GET    /projects
// POST   /projects
// PUT    /projects/{id}
// DELETE /projects/{id}
export const projectsApi = {
  getAll: ()           => req('/projects'),
  create: (data)       => req('/projects',       { method: 'POST',   body: JSON.stringify(data) }),
  update: (id, data)   => req(`/projects/${id}`, { method: 'PUT',    body: JSON.stringify(data) }),
  delete: (id)         => req(`/projects/${id}`, { method: 'DELETE' }),
};

// ── Team ──────────────────────────────────────────────────────────────────
// GET    /team
// PUT    /team/groups
// POST   /team/members
// PUT    /team/members/{id}
// DELETE /team/members/{id}
export const teamApi = {
  get:          ()           => req('/team'),
  updateGroups: (data)       => req('/team/groups',        { method: 'PUT',    body: JSON.stringify(data) }),
  saveMember:   (data)       => req('/team/members',       { method: 'POST',   body: JSON.stringify(data) }),
  updateMember: (id, data)   => req(`/team/members/${id}`, { method: 'PUT',    body: JSON.stringify(data) }),
  deleteMember: (id)         => req(`/team/members/${id}`, { method: 'DELETE' }),
};

// ── Clients ───────────────────────────────────────────────────────────────
// GET   /clients
// POST  /clients/sync
export const clientsApi = {
  getAll: ()     => req('/clients'),
  sync:   (data) => req('/clients/sync', { method: 'POST', body: JSON.stringify(data) }),
};

// ── Contractors ───────────────────────────────────────────────────────────
// GET   /contractors
// POST  /contractors/sync
export const contractorsApi = {
  getAll: ()     => req('/contractors'),
  sync:   (data) => req('/contractors/sync', { method: 'POST', body: JSON.stringify(data) }),
};