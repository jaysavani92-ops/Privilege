import { mockDb } from '../data/mockDb.js'
import { getSupabaseAdmin, isSupabaseConfigured } from '../config/supabase.js'

// Helper to find table in mockDb flexibly
const findTable = (tableId) => {
  return mockDb.tables.find(
    t => t.id === tableId || t.tableNumber === tableId || t.table_number === tableId
  )
}

export const getTables = async (req, res) => {
  try {
    if (isSupabaseConfigured()) {
      const sb = getSupabaseAdmin()
      const { data, error } = await sb.from('dining_tables').select('*').order('table_number')
      if (!error && data && data.length > 0) {
        // Merge runtime mock state with Supabase tables
        const merged = data.map(dbTable => {
          const mockTable = mockDb.tables.find(m => m.tableNumber === dbTable.table_number)
          return {
            id: dbTable.id,
            tableNumber: dbTable.table_number,
            section: dbTable.section,
            capacity: dbTable.capacity,
            status: mockTable ? mockTable.status : dbTable.status,
            orderAmount: mockTable ? mockTable.orderAmount : 0,
            pax: mockTable ? mockTable.pax : 0,
            captain: mockTable ? mockTable.captain : null,
            reservedFor: mockTable ? mockTable.reservedFor : null,
            activeItems: mockTable ? mockTable.activeItems : []
          }
        })
        return res.json({ success: true, source: 'supabase', data: merged })
      }
    }
    return res.json({ success: true, source: 'mockDb', data: mockDb.tables })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const updateTableStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status, pax, captain, reservedFor } = req.body

    const table = findTable(id)
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' })
    }

    if (status !== undefined) table.status = status
    if (pax !== undefined) table.pax = pax
    if (captain !== undefined) table.captain = captain
    if (reservedFor !== undefined) table.reservedFor = reservedFor
    if (status === 'available') {
      table.orderAmount = 0
      table.activeItems = []
      table.currentOrderId = null
      table.reservedFor = null
    }

    // Sync to Supabase if configured
    if (isSupabaseConfigured() && status) {
      const sb = getSupabaseAdmin()
      await sb
        .from('dining_tables')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('table_number', table.tableNumber)
    }

    return res.json({ success: true, data: table })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const createOrUpdateOrder = async (req, res) => {
  try {
    const { tableId, items, captain, pax, notes } = req.body
    const table = findTable(tableId)
    if (!table) {
      return res.status(404).json({ success: false, message: `Table ${tableId} not found` })
    }

    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const cgst = +(subtotal * 0.025).toFixed(2)
    const sgst = +(subtotal * 0.025).toFixed(2)
    const total = Math.round(subtotal + cgst + sgst)

    table.status = 'occupied'
    table.pax = pax || table.pax || 2
    table.captain = captain || table.captain || 'Captain'
    table.orderAmount = total
    table.activeItems = items
    table.currentOrderId = `ord-${Date.now().toString().slice(-4)}`

    // Generate KOT Ticket for Kitchen Display System (Module 22)
    const kotNumber = `KOT-${Math.floor(1000 + Math.random() * 9000)}`
    const newKdsTicket = {
      id: `kds-${Date.now()}`,
      kotNumber,
      orderId: table.currentOrderId,
      tableNumber: table.tableNumber,
      section: table.section,
      captain: table.captain,
      pax: table.pax,
      items: items.map(i => ({
        name: i.name,
        quantity: i.quantity,
        preference: i.preference || 'regular',
        portionSplit: i.portionSplit || '',
        spiceLevel: i.spiceLevel || '',
        modifiers: i.modifiers || [],
        notes: i.notes || ''
      })),
      status: 'pending',
      orderTime: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      elapsedMinutes: 0
    }

    mockDb.kdsTickets.unshift(newKdsTicket)

    const orderRecord = {
      orderId: table.currentOrderId,
      kotNumber,
      tableNumber: table.tableNumber,
      section: table.section,
      captain: table.captain,
      pax: table.pax,
      items,
      subtotal,
      cgst,
      sgst,
      total,
      notes,
      createdAt: new Date().toISOString()
    }

    // Sync status to Supabase
    if (isSupabaseConfigured()) {
      const sb = getSupabaseAdmin()
      await sb
        .from('dining_tables')
        .update({ status: 'occupied', updated_at: new Date().toISOString() })
        .eq('table_number', table.tableNumber)
    }

    return res.json({ success: true, data: orderRecord, table, kot: newKdsTicket })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const billTable = async (req, res) => {
  try {
    const { id } = req.params
    const table = findTable(id)
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' })
    }

    table.status = 'billed'

    if (isSupabaseConfigured()) {
      const sb = getSupabaseAdmin()
      await sb
        .from('dining_tables')
        .update({ status: 'billed', updated_at: new Date().toISOString() })
        .eq('table_number', table.tableNumber)
    }

    return res.json({ success: true, message: `Table ${table.tableNumber} status set to billed`, table })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const settleTable = async (req, res) => {
  try {
    const { id } = req.params
    const { paymentMode = 'UPI / QR', customerName = 'Walk-In Guest', customerPhone = '' } = req.body || {}

    const table = findTable(id)
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' })
    }

    const settledAmount = table.orderAmount || 0
    const subtotal = Math.round(settledAmount / 1.05)
    const tax = settledAmount - subtotal

    // Generate formal GST Invoice
    if (!mockDb.invoices) mockDb.invoices = []
    const invoiceNumber = `INV/2026/0${mockDb.invoices.length + 150}`
    const invoiceRecord = {
      id: `inv-${Date.now()}`,
      invoiceNumber,
      type: 'restaurant',
      referenceTitle: `Table ${table.tableNumber} (${table.section})`,
      tableNumber: table.tableNumber,
      customerName,
      customerPhone,
      captain: table.captain,
      items: table.activeItems || [],
      subtotal,
      cgst: +(tax / 2).toFixed(2),
      sgst: +(tax / 2).toFixed(2),
      total: settledAmount,
      paymentMode,
      status: 'paid',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    }

    mockDb.invoices.unshift(invoiceRecord)

    // Reset Table
    table.status = 'available'
    table.currentOrderId = null
    table.pax = 0
    table.orderAmount = 0
    table.activeItems = []
    table.reservedFor = null

    if (isSupabaseConfigured()) {
      const sb = getSupabaseAdmin()
      await sb
        .from('dining_tables')
        .update({ status: 'available', updated_at: new Date().toISOString() })
        .eq('table_number', table.tableNumber)
    }

    return res.json({
      success: true,
      message: `Table ${table.tableNumber} settled via ${paymentMode}`,
      table,
      invoice: invoiceRecord
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const transferTable = async (req, res) => {
  try {
    const { fromTableNumber, toTableNumber } = req.body

    const fromTable = findTable(fromTableNumber)
    const toTable = findTable(toTableNumber)

    if (!fromTable) return res.status(404).json({ success: false, message: `Source table ${fromTableNumber} not found` })
    if (!toTable) return res.status(404).json({ success: false, message: `Target table ${toTableNumber} not found` })

    if (toTable.status === 'occupied') {
      return res.status(400).json({ success: false, message: `Target table ${toTableNumber} is already occupied!` })
    }

    // Move order properties
    toTable.status = 'occupied'
    toTable.orderAmount = fromTable.orderAmount
    toTable.pax = fromTable.pax
    toTable.captain = fromTable.captain
    toTable.activeItems = fromTable.activeItems || []
    toTable.currentOrderId = fromTable.currentOrderId

    // Reset source table
    fromTable.status = 'available'
    fromTable.orderAmount = 0
    fromTable.pax = 0
    fromTable.captain = null
    fromTable.activeItems = []
    fromTable.currentOrderId = null

    // Update KDS tickets with new table number
    mockDb.kdsTickets.forEach(t => {
      if (t.tableNumber === fromTable.tableNumber) {
        t.tableNumber = toTable.tableNumber
        t.section = toTable.section
      }
    })

    return res.json({
      success: true,
      message: `Successfully transferred guests from ${fromTable.tableNumber} to ${toTable.tableNumber}`,
      fromTable,
      toTable
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}
