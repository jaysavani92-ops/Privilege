import apiClient from './client'

export const banquetApi = {
  getHalls: () => apiClient.get('/banquet/halls'),
  getCateringPackages: () => apiClient.get('/banquet/packages'),
  getBookings: (params) => apiClient.get('/banquet/bookings', { params }),
  getBookingById: (id) => apiClient.get(`/banquet/bookings/${id}`),
  createBooking: (payload) => apiClient.post('/banquet/bookings', payload),
  updateBookingStatus: (id, payload) => apiClient.patch(`/banquet/bookings/${id}/status`, payload)
}
