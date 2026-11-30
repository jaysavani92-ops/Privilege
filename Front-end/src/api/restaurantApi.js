import apiClient from './client'

export const restaurantApi = {
  getTables: () => apiClient.get('/restaurant/tables'),
  updateTableStatus: (id, payload) => apiClient.patch(`/restaurant/tables/${id}/status`, payload),
  placeOrder: (payload) => apiClient.post('/restaurant/orders', payload),
  billTable: (id) => apiClient.post(`/restaurant/tables/${id}/bill`),
  settleTable: (id) => apiClient.post(`/restaurant/tables/${id}/settle`)
}
