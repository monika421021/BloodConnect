const API_URL = import.meta.env.VITE_API_URL || '/api';

function getToken() {
  return localStorage.getItem('bc_token');
}

export async function api(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = { success: false, message: 'Unexpected server response.' };
  }

  if (!response.ok || payload?.success === false) {
    const error = new Error(payload?.message || 'Request failed.');
    error.status = response.status;
    error.errors = payload?.errors || null;
    throw error;
  }

  return payload;
}

export const authApi = {
  register: (body) => api('/auth/register', { method: 'POST', body }),
  login: (body) => api('/auth/login', { method: 'POST', body }),
  me: () => api('/auth/me', { auth: true }),
};

export const donorApi = {
  search: (bloodGroup, city) =>
    api(`/donors/search?bloodGroup=${encodeURIComponent(bloodGroup)}&city=${encodeURIComponent(city)}`),
  create: (body) => api('/donors', { method: 'POST', body, auth: true }),
  me: () => api('/donors/me', { auth: true }),
  update: (body) => api('/donors/me', { method: 'PUT', body, auth: true }),
  matchingRequests: () => api('/donors/requests/matching', { auth: true }),
  acceptRequest: (id) => api(`/donors/requests/${id}/accept`, { method: 'PATCH', auth: true }),
  contact: (id) => api(`/donors/${id}/contact`, { method: 'POST', auth: true }),
};

export const requestApi = {
  create: (body) => api('/requests', { method: 'POST', body, auth: true }),
  mine: () => api('/requests/mine', { auth: true }),
  cancel: (id) => api(`/requests/${id}/cancel`, { method: 'PATCH', auth: true }),
};

export const adminApi = {
  users: () => api('/admin/users', { auth: true }),
  donors: () => api('/admin/donors', { auth: true }),
  updateDonor: (id, body) => api(`/admin/donors/${id}`, { method: 'PUT', body, auth: true }),
  requests: () => api('/admin/requests', { auth: true }),
  updateRequestStatus: (id, status) =>
    api(`/admin/requests/${id}/status`, { method: 'PATCH', body: { status }, auth: true }),
};

export const statsApi = {
  get: () => api('/stats'),
};

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
export const URGENCY_LEVELS = ['low', 'medium', 'high', 'critical'];
export const REQUEST_STATUSES = ['pending', 'approved', 'in_progress', 'fulfilled', 'rejected', 'cancelled'];
