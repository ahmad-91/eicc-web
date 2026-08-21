// Same-origin Next.js API (Netlify) — override with NEXT_PUBLIC_API_URL if needed
export const BASE =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_URL) || "/api";

const TOKEN_KEY = "zha_admin_token";

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function req(path, options = {}) {
  const token =
    typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
  const hasBody = options.body !== undefined;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 70000);

  try {
    const res = await fetch(`${BASE}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(hasBody && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new ApiError(err.message || `HTTP ${res.status}`, res.status);
    }
    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } catch (err) {
    if (err.name === "AbortError") {
      throw new ApiError("الطلب استغرق وقتاً طويلاً، تحقق من اتصالك", 408);
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

export const deleteFile = (url) =>
  req("/upload", {
    method: "DELETE",
    body: JSON.stringify({ url }),
  });

export const uploadFile = async (file) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120000);

  try {
    const fd = new FormData();
    fd.append("file", file);

    const res = await fetch(`${BASE}/upload`, {
      method: "POST",
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: fd,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new ApiError(err.message || `Upload HTTP ${res.status}`, res.status);
    }

    return (await res.json()).url;
  } catch (err) {
    if (err.name === "AbortError") {
      throw new ApiError("انتهت مهلة الرفع، تحقق من اتصالك", 408);
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
};

export const heroApi = {
  get: () => req("/hero"),
  update: (data) => req("/hero", { method: "PUT", body: JSON.stringify(data) }),
};

export const aboutApi = {
  get: () => req("/about"),
  update: (data) => req("/about", { method: "PUT", body: JSON.stringify(data) }),
};

export const contactApi = {
  get: () => req("/contact"),
  update: (data) => req("/contact", { method: "PUT", body: JSON.stringify(data) }),
};

export const projectsApi = {
  getAll: () => req("/projects"),
  getOne: (slug) => req(`/projects/${slug}`),
  create: (data) => req("/projects", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => req(`/projects/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => req(`/projects/${id}`, { method: "DELETE" }),
};

export const certificationsApi = {
  getAll: () => req("/certificates"),
  getOne: (slug) => req(`/certificates/${slug}`),
  create: (data) => req("/certificates", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => req(`/certificates/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => req(`/certificates/${id}`, { method: "DELETE" }),
};

export const teamApi = {
  get: () => req("/team"),
  updateGroups: (data) => req("/team/groups", { method: "PUT", body: JSON.stringify(data) }),
  storeOrUpdateMember: (id, data) =>
    id
      ? req(`/team/members/${id}`, { method: "PUT", body: JSON.stringify(data) })
      : req("/team/members", { method: "POST", body: JSON.stringify(data) }),
  destroyMember: (id) => req(`/team/members/${id}`, { method: "DELETE" }),
};

export const clientsApi = {
  getAll: () => req("/clients"),
  create: (data) => req("/clients", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => req(`/clients/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => req(`/clients/${id}`, { method: "DELETE" }),
  sync: (data) => req("/clients/sync", { method: "POST", body: JSON.stringify(data) }),
};

export const contractorsApi = {
  getAll: () => req("/contractors"),
  create: (data) => req("/contractors", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => req(`/contractors/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => req(`/contractors/${id}`, { method: "DELETE" }),
  sync: (data) => req("/contractors/sync", { method: "POST", body: JSON.stringify(data) }),
};

export const authApi = {
  getProfile: () => req("/auth/me"),
  updateProfile: (data) =>
    req("/auth/profile", { method: "PUT", body: JSON.stringify(data) }),
  changePassword: (data) =>
    req("/auth/change-password", { method: "PUT", body: JSON.stringify(data) }),
};
