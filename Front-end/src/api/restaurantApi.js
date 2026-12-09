import apiClient from './client'

export const restaurantApi = {
  getTables: () => apiClient.get('/restaurant/tables'),
  updateTableStatus: (id, payload) => apiClient.patch(`/restaurant/tables/${id}/status`, payload),
  attachGuest: (id, payload) => apiClient.patch(`/restaurant/tables/${id}/guest`, payload),
  seatFromWaiting: (id, payload) => apiClient.post(`/restaurant/tables/${id}/seat-waiting`, payload),
  fireHeldItems: (id, payload) => apiClient.post(`/restaurant/tables/${id}/fire-held`, payload),
  voidOrderItem: (id, payload) => apiClient.post(`/restaurant/tables/${id}/void-item`, payload),
  placeOrder: (payload) => apiClient.post('/restaurant/orders', payload),
  transferTable: (payload) => apiClient.post('/restaurant/tables/transfer', payload),
  mergeTables: (payload) => apiClient.post('/restaurant/tables/merge', payload),
  billTable: (id) => apiClient.post(`/restaurant/tables/${id}/bill`),
  settleTable: (id, payload) => apiClient.post(`/restaurant/tables/${id}/settle`, payload)
}
