const AUTH_STORAGE_KEY = 'fixly_user_v1';

/**
 * Authentication API
 * Replace these mock implementations with real backend calls (JWT / OAuth) later.
 */
export const authApi = {
  getCurrentUser() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  async login({ identifier, role = 'customer' }) {
    const user = {
      id: 'user-1',
      name: role === 'technician' ? 'م. كريم محمود' : role === 'admin' ? 'م. أحمد علي' : 'م. أحمد الشربيني',
      identifier,
      role,
    };
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
    return user;
  },

  async register({ name, phone, email, role = 'customer' }) {
    const user = {
      id: `user-${Date.now()}`,
      name,
      identifier: phone || email,
      phone,
      email,
      role,
    };
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
    return user;
  },

  async logout() {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  },
};
