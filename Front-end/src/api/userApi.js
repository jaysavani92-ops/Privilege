import apiClient from './client'

export const userApi = {
  getUsers: () => apiClient.get('/users'),
  getRoles: () => apiClient.get('/users/roles'),
  getUserById: (id) => apiClient.get(`/users/${id}`),
  createUser: (data) => apiClient.post('/users', data),
  updateUser: (id, data) => apiClient.put(`/users/${id}`, data),
  deleteUser: (id) => apiClient.delete(`/users/${id}`),
  verifyPin: (pinCode) => apiClient.post('/users/verify-pin', { pinCode })
}
