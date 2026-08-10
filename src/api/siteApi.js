// src/api/index.js
export const BASE = 'http://127.0.0.1:8000/api';
//export const BASE = 'http://127.0.0.1:8000/api';

// ── الـ key الموحّد للتوكن ────────────────────────────────────────────────
const TOKEN_KEY = 'zha_admin_token';

// ── Helper داخلي لكل الطلبات ─────────────────────────────────────────────
async function req(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const hasBody = options.body !== undefined;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 70000); // 10 ثواني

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
}// في api/index.js أضيفي:
export const deleteFile = (url) =>
  req('/upload', {
    method: 'DELETE',
    body: JSON.stringify({ url }),
  });

export const uploadFile = async (file) => {
  const token = localStorage.getItem(TOKEN_KEY);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120000); // 30 ثانية للرفع

  try {
    const fd = new FormData();
    fd.append('file', file);

    const res = await fetch(`${BASE}/upload`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: fd,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Upload HTTP ${res.status}`);
    }

    return (await res.json()).url;

  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('انتهت مهلة الرفع، تحقق من اتصالك');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
};

// ── Hero ──────────────────────────────────────────────────────────────────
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
  getOne: (slug)          => req(`/projects/${slug}`),
  create: (data)        => req('/projects',       { method: 'POST',   body: JSON.stringify(data) }),
  update: (id, data)    => req(`/projects/${id}`, { method: 'PUT',    body: JSON.stringify(data) }),
  delete: (id)          => req(`/projects/${id}`, { method: 'DELETE' }),
};
export const certificationsApi = {
  getAll: ()           => req('/certificates'),
  getOne: (slug)          => req(`/certificates/${slug}`),
  create: (data)        => req('/certificates',       { method: 'POST',   body: JSON.stringify(data) }),
  update: (id, data)    => req(`/certificates/${id}`, { method: 'PUT',    body: JSON.stringify(data) }),
  delete: (id)          => req(`/certificates/${id}`, { method: 'DELETE' }),
};


// ── Team ──────────────────────────────────────────────────────────────────
// GET    /team
// PUT    /team/groups
// POST   /team/members
// PUT    /team/members/{id}
// DELETE /team/members/{id}
export const teamApi = {
  get:                 () => req('/team'),
  updateGroups:        (data) => req('/team/groups', { method: 'PUT', body: JSON.stringify(data) }),
  storeOrUpdateMember: (id, data) =>
    id
      ? req(`/team/members/${id}`, { method: 'PUT', body: JSON.stringify(data) })
      : req('/team/members', { method: 'POST', body: JSON.stringify(data) }),
  destroyMember:       (id) => req(`/team/members/${id}`, { method: 'DELETE' }),
};
// ── Clients ───────────────────────────────────────────────────────────────
// GET   /clients
// POST  /clients/sync
// ── Clients ───────────────────────────────────────────────────────────────
// GET    /clients
// POST   /clients
// PUT    /clients/{id}
// DELETE /clients/{id}
// POST   /clients/sync
export const clientsApi = {
  getAll: ()         => req('/clients'),
  create: (data)      => req('/clients',       { method: 'POST',   body: JSON.stringify(data) }),
  update: (id, data)  => req(`/clients/${id}`, { method: 'PUT',    body: JSON.stringify(data) }),
  delete: (id)        => req(`/clients/${id}`, { method: 'DELETE' }),
  sync:   (data)       => req('/clients/sync', { method: 'POST', body: JSON.stringify(data) }),
};

// ── Contractors ───────────────────────────────────────────────────────────
// GET    /contractors
// POST   /contractors
// PUT    /contractors/{id}
// DELETE /contractors/{id}
// POST   /contractors/sync
export const contractorsApi = {
  getAll: ()         => req('/contractors'),
  create: (data)      => req('/contractors',       { method: 'POST',   body: JSON.stringify(data) }),
  update: (id, data)  => req(`/contractors/${id}`, { method: 'PUT',    body: JSON.stringify(data) }),
  delete: (id)        => req(`/contractors/${id}`, { method: 'DELETE' }),
  sync:   (data)       => req('/contractors/sync', { method: 'POST', body: JSON.stringify(data) }),
};

export const authApi = {
  getProfile: () => req("/auth/me"),
  updateProfile: (data) =>
    req("/auth/profile", { method: "PUT", body: JSON.stringify(data) }),
};// ── Contact ───────────────────────────────────────────────────────────────
