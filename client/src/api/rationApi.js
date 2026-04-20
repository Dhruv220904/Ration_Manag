import { request } from './http';

export const rationApi = {
  getDashboard(month) {
    return request(`/api/dashboard/stats?month=${month}`);
  },
  getBeneficiaries() {
    return request('/api/beneficiaries');
  },
  createBeneficiary(payload) {
    return request('/api/beneficiaries', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },
  updateBeneficiary(id, payload) {
    return request(`/api/beneficiaries/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  },
  deleteBeneficiary(id) {
    return request(`/api/beneficiaries/${id}`, { method: 'DELETE' });
  },
  getStock() {
    return request('/api/stock');
  },
  createStock(payload) {
    return request('/api/stock', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },
  updateStock(id, payload) {
    return request(`/api/stock/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  },
  deleteStock(id) {
    return request(`/api/stock/${id}`, { method: 'DELETE' });
  },
  getAllocations(month) {
    return request(`/api/allocations?month=${month}`);
  },
  createAllocation(payload) {
    return request('/api/allocations', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },
  createBulkAllocations(payload) {
    return request('/api/allocations/bulk', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },
  getDistributions(month) {
    return request(`/api/distributions?month=${month}`);
  },
  createDistribution(payload) {
    return request('/api/distributions', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }
};
