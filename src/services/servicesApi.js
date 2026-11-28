import { apiRequest } from './apiClient';
import { CITIES, PROMO_CODES } from '../data/categories';

function normalizeService(s) {
  return {
    ...s,
    id: s._id || s.id,
    title: s.name || s.title,
    category: typeof s.category === 'object' ? s.category.slug : s.category,
    categoryName: typeof s.category === 'object' ? s.category.name : '',
  };
}

function normalizeCategory(c) {
  return {
    ...c,
    id: c._id || c.id,
  };
}

export const servicesApi = {
  async getCategories() {
    const data = await apiRequest('/categories');
    return (data.categories || []).map(normalizeCategory);
  },

  async getServices(params = {}) {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'all') query.set('category', params.category);
    if (params.q) query.set('q', params.q);
    if (params.featured) query.set('featured', 'true');
    const qs = query.toString();
    const data = await apiRequest(`/services${qs ? `?${qs}` : ''}`);
    return (data.services || []).map(normalizeService);
  },

  validatePromoCode(code) {
    const normalized = code.trim().toUpperCase();
    return PROMO_CODES[normalized] || null;
  },

  getCities() {
    return CITIES;
  },
};
