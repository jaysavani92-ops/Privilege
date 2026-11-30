import apiClient from './client'

export const menuApi = {
  getItems: (params) => apiClient.get('/menu/items', { params }),
  createItem: (payload) => apiClient.post('/menu/items', payload),
  toggleAvailability: (id) => apiClient.patch(`/menu/items/${id}/toggle-availability`)
}
