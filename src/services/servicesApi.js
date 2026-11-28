import { CATEGORIES, CITIES, PROMO_CODES } from '../data/categories';
import { SERVICES } from '../data/services';

/**
 * Services & Catalog API
 * Replace these mock implementations with fetch/axios calls when connecting to a backend.
 */
export const servicesApi = {
  async getCategories() {
    return CATEGORIES;
  },

  async getCategoryBySlug(slug) {
    return CATEGORIES.find((cat) => cat.slug === slug) || CATEGORIES[0];
  },

  async getServicesByCategory(categorySlug) {
    if (!categorySlug || categorySlug === 'all') return SERVICES;
    return SERVICES.filter((service) => service.category === categorySlug);
  },

  async getFeaturedServices(limit = 4) {
    return SERVICES.filter((s) => s.featured).slice(0, limit);
  },

  async searchServices(query) {
    const q = query.trim().toLowerCase();
    if (!q) return SERVICES;
    return SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.subCategory.toLowerCase().includes(q)
    );
  },

  async validatePromoCode(code) {
    const normalized = code.trim().toUpperCase();
    return PROMO_CODES[normalized] || null;
  },

  async getCities() {
    return CITIES;
  },
};
