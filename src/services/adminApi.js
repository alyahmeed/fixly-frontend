import { apiRequest } from './apiClient';

export const adminApi = {
  async getBookings(params = {}) {
    const query = new URLSearchParams();
    if (params.status && params.status !== 'all') query.set('status', params.status);
    if (params.q) query.set('q', params.q);
    const qs = query.toString();
    const data = await apiRequest(`/admin/bookings${qs ? `?${qs}` : ''}`);
    return data.bookings || [];
  },

  async assignTechnician(bookingId, technicianId) {
    const data = await apiRequest(`/admin/bookings/${encodeURIComponent(bookingId)}/assign`, {
      method: 'PATCH',
      body: JSON.stringify({ technicianId }),
    });
    return data.booking;
  },

  async getStats() {
    const data = await apiRequest('/admin/stats');
    return data.stats;
  },

  async getUsers(role) {
    const qs = role ? `?role=${encodeURIComponent(role)}` : '';
    const data = await apiRequest(`/admin/users${qs}`);
    return data.users || [];
  },

  async toggleUserStatus(userId, isActive) {
    const data = await apiRequest(`/admin/users/${encodeURIComponent(userId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ isActive }),
    });
    return data.user;
  },

  async getServices() {
    const data = await apiRequest('/admin/services');
    return data.services || [];
  },

  async createService(payload) {
    const data = await apiRequest('/admin/services', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data.service;
  },

  async updateService(id, payload) {
    const data = await apiRequest(`/admin/services/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
    return data.service;
  },

  async deleteService(id) {
    return apiRequest(`/admin/services/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};
