import apiClient from './client'

export const inventoryApi = {
  getItems: (params) => apiClient.get('/inventory/items', { params }),
  adjustStock: (id, payload) => apiClient.post(`/inventory/items/${id}/adjust`, payload)
}
