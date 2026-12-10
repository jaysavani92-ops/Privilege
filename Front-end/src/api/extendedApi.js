import apiClient from './client'

export const extendedApi = {
  // 1. Users
  getUsers: () => apiClient.get('/users'),

  // 9. Campus
  getCampusZones: () => apiClient.get('/campus'),

  // 13. Lawns
  getLawns: () => apiClient.get('/lawns'),

  // 6. Banquet Rooms (Destination Wedding)
  getRooms: () => apiClient.get('/rooms'),
  updateRoomStatus: (id, payload) => apiClient.patch(`/rooms/${id}/status`, payload),

  // 7. Customers Waiting
  getWaitingList: () => apiClient.get('/waiting-queue'),
  addWaitingCustomer: (payload) => apiClient.post('/waiting-queue', payload),
  updateWaitStatus: (id, status) => apiClient.patch(`/waiting-queue/${id}/status`, { status }),

  // 8. Royalty Program
  getLoyaltyMembers: () => apiClient.get('/loyalty'),
  addLoyaltyPoints: (id, payload) => apiClient.post(`/loyalty/${id}/points`, payload),

  // 10. Inquiries
  getInquiries: () => apiClient.get('/inquiries'),
  createInquiry: (payload) => apiClient.post('/inquiries', payload),

  // 3. Recipes
  getRecipes: () => apiClient.get('/recipes'),

  // 4. Purchases & Vendors
  getVendors: () => apiClient.get('/vendors'),
  getPurchases: () => apiClient.get('/purchases'),
  createPurchase: (payload) => apiClient.post('/purchases', payload),

  // 11. Accounts
  getAccountsLedger: () => apiClient.get('/accounts/ledger'),

  // 12. Maintenance
  getMaintenanceTickets: () => apiClient.get('/maintenance'),
  createMaintenanceTicket: (payload) => apiClient.post('/maintenance', payload),

  // 15. Waste
  getWasteLogs: () => apiClient.get('/waste'),
  addWasteLog: (payload) => apiClient.post('/waste', payload),

  // 16. Assets
  getAssets: () => apiClient.get('/assets'),

  // 18. Super Admin Console
  getSuperAdminStats: () => apiClient.get('/admin/console'),

  // 19. Casual Labor & Event Staff
  getCasualLabor: () => apiClient.get('/casual-labor'),
  addCasualLabor: (payload) => apiClient.post('/casual-labor', payload),

  // 20. External Vendors & Passes
  getExternalVendors: () => apiClient.get('/external-vendors'),
  getVendorPasses: () => apiClient.get('/vendor-passes'),
  createVendorPass: (payload) => apiClient.post('/vendor-passes', payload),

  // 21. Housekeeping & Linen
  getHousekeeping: () => apiClient.get('/housekeeping'),
  getLinen: () => apiClient.get('/linen'),
  updateLinen: (id, payload) => apiClient.patch(`/linen/${id}`, payload),

  // 22. KDS
  getKdsTickets: () => apiClient.get('/kds/tickets'),
  updateKdsStatus: (id, payload) =>
    apiClient.patch(`/kds/tickets/${id}/status`, typeof payload === 'string' ? { status: payload } : payload),

  // 23. Communication Gateway
  getCommunicationLogs: () => apiClient.get('/communication/logs'),
  sendMessage: (payload) => apiClient.post('/communication/send', payload)
}
