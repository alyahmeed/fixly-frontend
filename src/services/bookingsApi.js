import { INITIAL_BOOKINGS, ORDER_STATUS_STEPS } from '../data/bookings';

const STORAGE_KEY = 'fixly_bookings_v1';

function readStoredBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Fallback to initial mock data
  }
  return INITIAL_BOOKINGS;
}

function writeStoredBookings(bookings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors
  }
}

function formatCurrentArabicTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'م' : 'ص';
  const hour12 = String(hours % 12 || 12).padStart(2, '0');
  return `${hour12}:${minutes} ${period}`;
}

/**
 * Bookings & Orders API
 * Replace these mock implementations with fetch/axios calls when connecting to a backend.
 */
export const bookingsApi = {
  async getBookings() {
    return readStoredBookings();
  },

  async getBookingById(id) {
    const normalized = id.replace(/^#/, '').toUpperCase();
    const list = readStoredBookings();
    return list.find((b) => b.id.toUpperCase() === normalized) || null;
  },

  async createBooking(payload) {
    const list = readStoredBookings();
    const nextNum = 1050 + list.length;
    const newBooking = {
      id: payload.id || `FIX-${nextNum}`,
      ...payload,
      status: 'received',
      stepTimestamps: {
        received: formatCurrentArabicTime(),
        confirmed: null,
        on_the_way: null,
        in_progress: null,
        completed: null,
      },
      technicianId: null,
      rating: null,
    };
    const updated = [newBooking, ...list];
    writeStoredBookings(updated);
    return newBooking;
  },

  async assignTechnician(bookingId, technicianId, adminNotes = '') {
    const list = readStoredBookings();
    const updated = list.map((b) => {
      if (b.id !== bookingId) return b;
      return {
        ...b,
        technicianId,
        status: b.status === 'received' ? 'confirmed' : b.status,
        adminNotes: adminNotes || b.adminNotes,
        stepTimestamps: {
          ...b.stepTimestamps,
          confirmed: b.stepTimestamps?.confirmed || formatCurrentArabicTime(),
        },
      };
    });
    writeStoredBookings(updated);
    return updated;
  },

  async updateBookingStatus(bookingId, nextStatus) {
    const list = readStoredBookings();
    const updated = list.map((b) => {
      if (b.id !== bookingId) return b;
      return {
        ...b,
        status: nextStatus,
        stepTimestamps: {
          ...b.stepTimestamps,
          [nextStatus]: b.stepTimestamps?.[nextStatus] || formatCurrentArabicTime(),
        },
      };
    });
    writeStoredBookings(updated);
    return updated;
  },

  async advanceBookingStatus(bookingId) {
    const list = readStoredBookings();
    const target = list.find((b) => b.id === bookingId);
    if (!target) return list;
    const currentIndex = ORDER_STATUS_STEPS.findIndex((s) => s.key === target.status);
    if (currentIndex === -1 || currentIndex >= ORDER_STATUS_STEPS.length - 1) {
      return list;
    }
    const nextKey = ORDER_STATUS_STEPS[currentIndex + 1].key;
    return this.updateBookingStatus(bookingId, nextKey);
  },

  async submitRating(bookingId, stars, comment) {
    const list = readStoredBookings();
    const updated = list.map((b) =>
      b.id === bookingId ? { ...b, rating: { stars, comment } } : b
    );
    writeStoredBookings(updated);
    return updated;
  },

  async resetDemoData() {
    writeStoredBookings(INITIAL_BOOKINGS);
    return INITIAL_BOOKINGS;
  },
};
