import { TECHNICIANS } from '../data/technicians';

/**
 * Technicians API
 * Replace these mock implementations with fetch/axios calls when connecting to a backend.
 */
export const techniciansApi = {
  async getTechnicians(category = null) {
    if (!category) return TECHNICIANS;
    const filtered = TECHNICIANS.filter((t) => t.category === category);
    return filtered.length > 0 ? filtered : TECHNICIANS;
  },

  async getTechnicianById(id) {
    return TECHNICIANS.find((t) => t.id === id) || null;
  },
};
