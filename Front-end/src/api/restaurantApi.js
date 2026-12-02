import apiClient from './client'

export const restaurantApi = {
  getTables: () => apiClient.get('/restaurant/tables'),
  updateTableStatus: (id, payload) => apiClient.patch(`/restaurant/tables/${id}/status`, payload),
  placeOrder: (payload) => apiClient.post('/restaurant/orders', payload),
  transferTable: (payload) => apiClient.post('/restaurant/tables/transfer', payload),
  billTable: (id) => apiClient.post(`/restaurant/tables/${id}/bill`),
  settleTable: (id, payload) => apiClient.post(`/restaurant/tables/${id}/settle`, payload)
}
