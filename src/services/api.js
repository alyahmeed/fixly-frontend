import { CATEGORIES } from '../data/categories';
import { SERVICES } from '../data/services';
import { TECHNICIANS } from '../data/technicians';
import { INITIAL_BOOKINGS, ORDER_STATUS_STEPS } from '../data/bookings';

const STORAGE_KEYS = {
  BOOKINGS: 'fixly_bookings_v1',
  CART: 'fixly_cart_v1',
  COUPON: 'fixly_coupon_v1',
  CITY: 'fixly_city_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function getStoredBookings() {
  const existing = readStorage(STORAGE_KEYS.BOOKINGS, null);
  if (existing && Array.isArray(existing) && existing.length > 0) {
    return existing;
  }
  writeStorage(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
  return INITIAL_BOOKINGS;
}

function saveBookings(bookings) {
  writeStorage(STORAGE_KEYS.BOOKINGS, bookings);
  return bookings;
}

function formatNowTime() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'م' : 'ص';
  hours = hours % 12 || 12;
  return `${String(hours).padStart(2, '0')}:${minutes} ${period}`;
}

export const fixlyApi = {
  async getCategories() {
    return CATEGORIES;
  },

  async getCategoryBySlug(slug) {
    return CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
  },

  async getAllServices() {
    return SERVICES;
  },

  async getServicesByCategory(categorySlug) {
    if (!categorySlug || categorySlug === 'all') return SERVICES;
    return SERVICES.filter((s) => s.category === categorySlug);
  },

  async searchServices(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return SERVICES;
    return SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tag.toLowerCase().includes(q) ||
        s.subCategory.toLowerCase().includes(q)
    );
  },

  async getTechnicians() {
    return TECHNICIANS;
  },

  async getTechnicianById(id) {
    return TECHNICIANS.find((t) => t.id === id) || null;
  },

  async getBookings() {
    return getStoredBookings();
  },

  async getBookingById(id) {
    const cleanId = (id || '').replace(/^#/, '').toUpperCase();
    const bookings = getStoredBookings();
    const found = bookings.find((b) => b.id.toUpperCase() === cleanId);
    if (found) return found;

    if (cleanId === 'FIX-1042') {
      const demo1042 = {
        ...INITIAL_BOOKINGS[0],
        id: 'FIX-1042',
        status: 'received',
        technicianId: 'tech-karim',
        statusTimestamps: {
          received: formatNowTime(),
        },
      };
      saveBookings([demo1042, ...bookings]);
      return demo1042;
    }
    return null;
  },

  async createBooking(payload) {
    const bookings = getStoredBookings();
    const has1042 = bookings.some((b) => b.id === 'FIX-1042');
    const nextNum = 1052 + bookings.length;
    const newId = has1042 ? `FIX-${nextNum}` : 'FIX-1042';

    const firstCategory = payload.items?.[0]?.category || 'ac';
    const catObj = CATEGORIES.find((c) => c.slug === firstCategory) || CATEGORIES[0];
    const title =
      payload.items.length > 1
        ? `${payload.items[0].title} + ${payload.items.length - 1} خدمة أخرى`
        : payload.items[0]?.title || 'طلب صيانة منزلية';

    const newBooking = {
      id: newId,
      category: catObj.slug,
      categoryName: catObj.name,
      title,
      items: payload.items,
      subtotal: payload.subtotal,
      discount: payload.discount || 0,
      couponCode: payload.couponCode || null,
      total: payload.total,
      status: 'received',
      scheduledDate: payload.scheduledDate || 'اليوم',
      scheduledDayLabel: payload.scheduledDayLabel || '24 أكتوبر 2024',
      scheduledSlot: payload.scheduledSlot || '01:00 م - 05:00 م',
      createdAt: `24 أكتوبر 2024 - ${formatNowTime()}`,
      customer: payload.customer,
      notes: payload.notes || '',
      paymentMethod: payload.paymentMethod || 'cash',
      paymentLabel:
        payload.paymentMethod === 'card'
          ? 'دفع إلكتروني'
          : 'نقداً بعد إتمام الخدمة',
      technicianId: null,
      statusTimestamps: {
        received: formatNowTime(),
      },
      rating: null,
    };

    const updated = [newBooking, ...bookings];
    saveBookings(updated);
    return newBooking;
  },

  async updateBookingStatus(id, newStatus) {
    const bookings = getStoredBookings();
    const validIndex = ORDER_STATUS_STEPS.findIndex((s) => s.key === newStatus);
    if (validIndex === -1) return null;

    let updatedBooking = null;
    const nextList = bookings.map((b) => {
      if (b.id !== id) return b;
      const nextTimestamps = { ...(b.statusTimestamps || {}) };
      if (!nextTimestamps[newStatus]) {
        nextTimestamps[newStatus] = formatNowTime();
      }
      updatedBooking = {
        ...b,
        status: newStatus,
        statusTimestamps: nextTimestamps,
      };
      return updatedBooking;
    });

    saveBookings(nextList);
    return updatedBooking;
  },

  async advanceBookingStatus(id) {
    const bookings = getStoredBookings();
    const target = bookings.find((b) => b.id === id);
    if (!target) return null;
    const currentIndex = ORDER_STATUS_STEPS.findIndex((s) => s.key === target.status);
    const nextStep = ORDER_STATUS_STEPS[Math.min(currentIndex + 1, ORDER_STATUS_STEPS.length - 1)];
    return this.updateBookingStatus(id, nextStep.key);
  },

  async assignTechnician(bookingId, technicianId, operationalNotes = '') {
    const bookings = getStoredBookings();
    let updatedBooking = null;
    const nextList = bookings.map((b) => {
      if (b.id !== bookingId) return b;
      const nextStatus = b.status === 'received' ? 'confirmed' : b.status;
      updatedBooking = {
        ...b,
        technicianId,
        status: nextStatus,
        operationalNotes,
        statusTimestamps: {
          ...(b.statusTimestamps || {}),
          confirmed: b.statusTimestamps?.confirmed || formatNowTime(),
        },
      };
      return updatedBooking;
    });

    saveBookings(nextList);
    return updatedBooking;
  },

  async submitBookingRating(id, stars, comment) {
    const bookings = getStoredBookings();
    let updatedBooking = null;
    const nextList = bookings.map((b) => {
      if (b.id !== id) return b;
      updatedBooking = {
        ...b,
        rating: {
          stars,
          comment,
          submittedAt: 'اليوم',
        },
      };
      return updatedBooking;
    });

    saveBookings(nextList);
    return updatedBooking;
  },

  getCart() {
    return readStorage(STORAGE_KEYS.CART, []);
  },

  saveCart(cart) {
    writeStorage(STORAGE_KEYS.CART, cart);
  },

  getCoupon() {
    return readStorage(STORAGE_KEYS.COUPON, null);
  },

  saveCoupon(coupon) {
    writeStorage(STORAGE_KEYS.COUPON, coupon);
  },

  getCity() {
    return readStorage(STORAGE_KEYS.CITY, 'القاهرة - التجمع الخامس');
  },

  saveCity(city) {
    writeStorage(STORAGE_KEYS.CITY, city);
  },

  resetDemoData() {
    writeStorage(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
    writeStorage(STORAGE_KEYS.CART, []);
    writeStorage(STORAGE_KEYS.COUPON, null);
    return INITIAL_BOOKINGS;
  },
};
