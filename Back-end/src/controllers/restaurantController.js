import { mockDb } from '../data/mockDb.js'
import { getSupabase, isSupabaseConfigured } from '../config/supabase.js'

export const getTables = async (req, res) => {
  try {
    if (isSupabaseConfigured()) {
      const supabase = getSupabase()
      const { data, error } = await supabase.from('dining_tables').select('*').order('table_number')
      if (!error && data && data.length > 0) {
        return res.json({ success: true, data })
      }
    }
    return res.json({ success: true, data: mockDb.tables })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const updateTableStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status, pax, captain, reservedFor } = req.body

    const tableIndex = mockDb.tables.findIndex(t => t.id === id)
    if (tableIndex === -1) {
      return res.status(404).json({ success: false, message: 'Table not found' })
    }

    mockDb.tables[tableIndex] = {
      ...mockDb.tables[tableIndex],
      status: status ?? mockDb.tables[tableIndex].status,
      pax: pax !== undefined ? pax : mockDb.tables[tableIndex].pax,
      captain: captain ?? mockDb.tables[tableIndex].captain,
      reservedFor: reservedFor ?? mockDb.tables[tableIndex].reservedFor,
      orderAmount: status === 'available' ? 0 : mockDb.tables[tableIndex].orderAmount
    }

    return res.json({ success: true, data: mockDb.tables[tableIndex] })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const createOrUpdateOrder = async (req, res) => {
  try {
    const { tableId, items, captain, pax, notes } = req.body
    const table = mockDb.tables.find(t => t.id === tableId)
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' })
    }

    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const cgst = +(subtotal * 0.025).toFixed(2)
    const sgst = +(subtotal * 0.025).toFixed(2)
    const total = Math.round(subtotal + cgst + sgst)

    table.status = 'occupied'
    table.pax = pax || table.pax || 2
    table.captain = captain || table.captain || 'Captain'
    table.orderAmount = total
    table.currentOrderId = `ord-${Date.now().toString().slice(-4)}`

    const orderRecord = {
      orderId: table.currentOrderId,
      tableNumber: table.tableNumber,
      items,
      subtotal,
      cgst,
      sgst,
      total,
      notes,
      createdAt: new Date().toISOString()
    }

    return res.json({ success: true, data: orderRecord, table })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const billTable = async (req, res) => {
  try {
    const { id } = req.params
    const table = mockDb.tables.find(t => t.id === id)
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' })
    }

    table.status = 'billed'
    return res.json({ success: true, message: `Table ${table.tableNumber} status set to billed`, table })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const settleTable = async (req, res) => {
  try {
    const { id } = req.params
    const table = mockDb.tables.find(t => t.id === id)
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' })
    }

    table.status = 'available'
    table.currentOrderId = null
    table.pax = 0
    table.orderAmount = 0
    table.reservedFor = null

    return res.json({ success: true, message: `Table ${table.tableNumber} is now vacant and clean`, table })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}
