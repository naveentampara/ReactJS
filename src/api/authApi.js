import { request, USE_MOCK } from './client';
import { mock } from './mock';

const BASE = import.meta.env.VITE_API_BASE_URL;

export async function login({ username, password }) {
  if (USE_MOCK) return mock.login({ username, password });

  const res = await fetch(`${BASE}/auth/token`, {
    method: 'POST',
    body: new URLSearchParams({ username, password }), // form data
  });
  const data = await res.json().catch(() => null);

  if (!data?.access_token) {
    throw new Error(data?.detail || 'Incorrect username or password');
  }
  return { token: data.access_token, user: { name: username } };
}

export async function register(body) {
  if (USE_MOCK) return mock.register(body);

  await request('/auth/user/new', { method: 'POST', body });
  return login(body); // gets the token
}

export const updatePassword = ({ currentPassword, newPassword }) =>
  USE_MOCK
    ? mock.password()
    : request('/auth/password', {
        method: 'PUT',
        body: { current_password: currentPassword, new_password: newPassword },
});