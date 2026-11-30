import apiClient from './client'

export const mediaApi = {
  getMediaList: (category) => apiClient.get('/media', { params: { category } }),
  getPresignedUrl: (payload) => apiClient.post('/media/presigned-url', payload),
  uploadDirect: (formData) => apiClient.post('/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteMedia: (id) => apiClient.delete(`/media/${id}`)
}
