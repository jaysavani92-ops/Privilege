import apiClient from './client'

export const superCoreApi = {
  // Zones & Areas
  getZones: () => apiClient.get('/super-core/zones'),
  createZone: (payload) => apiClient.post('/super-core/zones', payload),
  updateZone: (id, payload) => apiClient.put(`/super-core/zones/${id}`, payload),
  deleteZone: (id) => apiClient.delete(`/super-core/zones/${id}`),

  // Dynamic Table Builder
  getTables: (section) => apiClient.get('/super-core/tables', { params: section ? { section } : {} }),
  createTables: (payload) => apiClient.post('/super-core/tables', payload),
  updateTable: (id, payload) => apiClient.put(`/super-core/tables/${id}`, payload),
  deleteTable: (id) => apiClient.delete(`/super-core/tables/${id}`),

  // Menu Categories & Items (with weight, prepTime, station)
  getCategories: () => apiClient.get('/super-core/menu/categories'),
  createCategory: (payload) => apiClient.post('/super-core/menu/categories', payload),
  deleteCategory: (id) => apiClient.delete(`/super-core/menu/categories/${id}`),
  createMenuItem: (payload) => apiClient.post('/menu/items', payload),
  updateMenuItem: (id, payload) => apiClient.put(`/super-core/menu/items/${id}`, payload),
  deleteMenuItem: (id) => apiClient.delete(`/super-core/menu/items/${id}`),

  // Ready Dish Customizations / Modifiers Master
  getCustomizations: () => apiClient.get('/super-core/customizations'),
  updateCustomizations: (payload) => apiClient.put('/super-core/customizations', payload),

  // Venues, Catering Packages & Hotel Rooms Master
  getVenues: () => apiClient.get('/super-core/venues'),
  saveHall: (payload, id = null) =>
    id ? apiClient.put(`/super-core/venues/halls/${id}`, payload) : apiClient.post('/super-core/venues/halls', payload),
  saveLawn: (payload, id = null) =>
    id ? apiClient.put(`/super-core/venues/lawns/${id}`, payload) : apiClient.post('/super-core/venues/lawns', payload),
  savePackage: (payload, id = null) =>
    id ? apiClient.put(`/super-core/venues/packages/${id}`, payload) : apiClient.post('/super-core/venues/packages', payload),
  deletePackage: (id) => apiClient.delete(`/super-core/venues/packages/${id}`),
  saveRoom: (payload, id = null) =>
    id ? apiClient.put(`/super-core/venues/rooms/${id}`, payload) : apiClient.post('/super-core/venues/rooms', payload),
  deleteRoom: (id) => apiClient.delete(`/super-core/venues/rooms/${id}`),

  // Business, GST Slabs & UPI Receipt Settings
  getSettings: () => apiClient.get('/super-core/settings'),
  updateSettings: (payload) => apiClient.put('/super-core/settings', payload),

  // Raw Material SKU Master (Supabase Synced)
  getSkuOptions: () => apiClient.get('/super-core/skus/options'),
  addSkuOption: (payload) => apiClient.post('/super-core/skus/options', payload),
  getSkus: () => apiClient.get('/super-core/skus'),
  createSku: (payload) => apiClient.post('/super-core/skus', payload),
  updateSku: (id, payload) => apiClient.put(`/super-core/skus/${id}`, payload),
  deleteSku: (id) => apiClient.delete(`/super-core/skus/${id}`),

  // Fixed & Event Assets Master (Supabase Synced)
  getAssets: () => apiClient.get('/super-core/assets'),
  createAsset: (payload) => apiClient.post('/super-core/assets', payload),
  updateAsset: (id, payload) => apiClient.put(`/super-core/assets/${id}`, payload),
  deleteAsset: (id) => apiClient.delete(`/super-core/assets/${id}`),

  // Owner-Editable Asset WhatsApp Situation Templates
  getWhatsappTemplates: () => apiClient.get('/super-core/whatsapp-templates'),
  updateWhatsappTemplates: (templates) => apiClient.put('/super-core/whatsapp-templates', { templates })
}
