import { mockDb } from '../data/mockDb.js'

export const getInvoices = async (req, res) => {
  try {
    const { type, status } = req.query
    let invoices = [...mockDb.invoices]

    if (type) {
      invoices = invoices.filter(i => i.type === type)
    }
    if (status) {
      invoices = invoices.filter(i => i.status === status)
    }

    return res.json({ success: true, data: invoices })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const createInvoice = async (req, res) => {
  try {
    const {
      type, // 'restaurant' or 'banquet'
      referenceTitle,
      customerName,
      customerPhone,
      subtotal,
      paymentMode,
      status = 'paid'
    } = req.body

    const sub = Number(subtotal) || 0
    const cgst = +(sub * 0.025).toFixed(2)
    const sgst = +(sub * 0.025).toFixed(2)
    const total = Math.round(sub + cgst + sgst)

    const nextInvNum = `INV/2026/0${mockDb.invoices.length + 145}`

    const newInvoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber: nextInvNum,
      type: type || 'restaurant',
      referenceTitle: referenceTitle || 'Restaurant Dine-In',
      customerName: customerName || 'Valued Guest',
      customerPhone: customerPhone || '',
      subtotal: sub,
      cgst,
      sgst,
      total,
      paymentMode: paymentMode || 'UPI / QR',
      status,
      date: new Date().toISOString().split('T')[0]
    }

    mockDb.invoices.unshift(newInvoice)

    return res.status(201).json({ success: true, message: 'GST Invoice created successfully', data: newInvoice })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}
