import { apiRequest, getStoredToken, setStoredToken } from './apiClient';

export const authApi = {
  getToken() {
    return getStoredToken();
  },

  async register({ name, email, phone, password, role, specialty }) {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, phone, password, role, specialty }),
    });
    setStoredToken(data.token);
    return data.user;
  },

  async login({ email, password }) {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setStoredToken(data.token);
    return data.user;
  },

  async me() {
    const token = getStoredToken();
    if (!token) return null;
    const data = await apiRequest('/auth/me');
    return data.user;
  },

  logout() {
    setStoredToken(null);
  },
};
