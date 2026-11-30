import apiClient from './client'

export const billingApi = {
  getInvoices: (params) => apiClient.get('/billing/invoices', { params }),
  createInvoice: (payload) => apiClient.post('/billing/invoices', payload)
}
