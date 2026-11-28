import { apiRequest } from './apiClient';

export const bookingsApi = {
  async createBooking(payload) {
    const data = await apiRequest('/bookings', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data.booking;
  },

  async getMyBookings() {
    const data = await apiRequest('/bookings/my');
    return data.bookings || [];
  },

  async getBookingById(id) {
    const data = await apiRequest(`/bookings/${encodeURIComponent(id)}`);
    return data.booking;
  },

  async cancelBooking(id) {
    const data = await apiRequest(`/bookings/${encodeURIComponent(id)}/cancel`, {
      method: 'PATCH',
    });
    return data.booking;
  },

  async createReview(bookingId, { stars, comment }) {
    const data = await apiRequest(`/bookings/${encodeURIComponent(bookingId)}/review`, {
      method: 'POST',
      body: JSON.stringify({ stars, comment }),
    });
    return data.review;
  },
};
