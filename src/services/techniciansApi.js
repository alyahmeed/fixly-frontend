import { apiRequest } from './apiClient';

export const techniciansApi = {
  async getAssignedVisits() {
    const data = await apiRequest('/technician/visits');
    return data.visits || [];
  },

  async updateVisitStatus(visitId, status) {
    const data = await apiRequest(`/technician/visits/${encodeURIComponent(visitId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    return data.visit;
  },
};
