import { mockDb } from '../data/mockDb.js'
import { getSupabaseAdmin, isSupabaseConfigured } from '../config/supabase.js'

const findTable = (tableId) => {
  return mockDb.tables.find(
    t => t.id === tableId || t.tableNumber === tableId || t.table_number === tableId
  )
}

const calcOrderTotals = (items = [], discountPercent = 0, pointsRedeemed = 0) => {
  const cgstRate = (mockDb.businessSettings?.restaurantCgstPct ?? 2.5) / 100
  const sgstRate = (mockDb.businessSettings?.restaurantSgstPct ?? 2.5) / 100
  const rawSubtotal = items.reduce((sum, item) => sum + ((item.price || 0) * (item.quantity || 1)), 0)
  const discountAmount = Math.round(rawSubtotal * (Math.max(0, Math.min(100, discountPercent)) / 100))
  const discountedSubtotal = Math.max(0, rawSubtotal - discountAmount)
  const cgst = +(discountedSubtotal * cgstRate).toFixed(2)
  const sgst = +(discountedSubtotal * sgstRate).toFixed(2)
  const grossWithTax = Math.round(discountedSubtotal + cgst + sgst)
  const redeemValue = Math.min(grossWithTax, Math.max(0, Number(pointsRedeemed) || 0))
  const total = Math.max(0, grossWithTax - redeemValue)
  return { rawSubtotal, discountAmount, discountedSubtotal, cgst, sgst, redeemValue, total }
}

const inferStation = (items = []) => {
  const cats = items.map(i => (i.category || '').toLowerCase()).join(' ')
  if (cats.includes('beverage') || cats.includes('mocktail')) return 'Beverages'
  if (cats.includes('tandoor') || cats.includes('starter') || cats.includes('soup') || cats.includes('farsan')) {
    return 'Tandoor & Starters'
  }
  return 'Main Curry'
}

const deductInventoryForItems = (items = []) => {
  const alerts = []
  for (const item of items) {
    const qty = item.quantity || 1
    const recipe = mockDb.recipes.find(
      r => r.menuItemId === item.id || r.dishName.toLowerCase() === (item.name || '').toLowerCase()
    )
    if (!recipe || !recipe.ingredients) continue

    for (const ing of recipe.ingredients) {
      const invItem = mockDb.inventory.find(inv =>
        inv.itemName.toLowerCase().includes(ing.name.toLowerCase().split(' ')[0])
      )
      if (!invItem) continue
      invItem.currentStock = Math.max(0, +(invItem.currentStock - (ing.quantity * qty)).toFixed(2))
      if (invItem.currentStock <= invItem.minReorder) {
        invItem.status = 'low_stock'
        alerts.push(`${invItem.itemName} (${invItem.currentStock} ${invItem.unit} left)`)
      }
    }
  }
  return [...new Set(alerts)]
}

const buildKdsTicket = ({ kotNumber, orderId, tableNumber, section, captain, pax, items, isRush = false }) => ({
  id: `kds-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
  kotNumber,
  orderId,
  tableNumber,
  section,
  captain,
  pax,
  station: inferStation(items),
  urgency: isRush || pax >= 6 ? 'priority' : 'normal',
  items: items.map(i => ({
    name: i.name,
    qty: i.quantity,
    quantity: i.quantity,
    preference: [
      i.preference && i.preference !== 'regular' ? i.preference.toUpperCase() : '',
      i.spiceLevel ? i.spiceLevel : '',
      i.portionSplit ? i.portionSplit : '',
      ...(i.modifiers || [])
    ].filter(Boolean).join(' • ') || 'Regular',
    portionSplit: i.portionSplit || '',
    spiceLevel: i.spiceLevel || '',
    modifiers: i.modifiers || [],
    notes: i.notes || '',
    status: 'cooking'
  })),
  status: 'cooking',
  orderTime: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
  createdAt: new Date().toISOString(),
  elapsedMinutes: 0
})

const enrichTableWithKds = (table) => {
  const readyTickets = mockDb.kdsTickets.filter(t =>
    t.status === 'ready' &&
    (t.tableNumber === table.tableNumber || t.tableNumber === `Table ${table.tableNumber}`)
  )
  const cookingTickets = mockDb.kdsTickets.filter(t =>
    (t.status === 'cooking' || t.status === 'pending') &&
    (t.tableNumber === table.tableNumber || t.tableNumber === `Table ${table.tableNumber}`)
  )
  return {
    ...table,
    activeItems: table.activeItems || [],
    readyKotsCount: readyTickets.length,
    cookingKotsCount: cookingTickets.length,
    readyKotNumbers: readyTickets.map(t => t.kotNumber)
  }
}

export const getTables = async (req, res) => {
  try {
    if (isSupabaseConfigured()) {
      const sb = getSupabaseAdmin()
      const { data, error } = await sb.from('dining_tables').select('*').order('table_number')
      if (!error && data && data.length > 0) {
        const merged = data.map(dbTable => {
          const mockTable = mockDb.tables.find(m => m.tableNumber === dbTable.table_number)
          return enrichTableWithKds({
            id: dbTable.id,
            tableNumber: dbTable.table_number,
            section: dbTable.section,
            capacity: dbTable.capacity,
            status: mockTable ? mockTable.status : dbTable.status,
            orderAmount: mockTable ? mockTable.orderAmount : 0,
            pax: mockTable ? mockTable.pax : 0,
            captain: mockTable ? mockTable.captain : null,
            reservedFor: mockTable ? mockTable.reservedFor : null,
            seatedAt: mockTable ? mockTable.seatedAt : null,
            guestName: mockTable ? mockTable.guestName : null,
            guestPhone: mockTable ? mockTable.guestPhone : null,
            loyaltyMemberId: mockTable ? mockTable.loyaltyMemberId : null,
            activeItems: mockTable ? mockTable.activeItems : []
          })
        })
        return res.json({ success: true, source: 'supabase', data: merged })
      }
    }
    return res.json({
      success: true,
      source: 'mockDb',
      data: mockDb.tables.map(enrichTableWithKds),
      takeawayOrders: mockDb.takeawayOrders || []
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const updateTableStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status, pax, captain, reservedFor, guestName, guestPhone } = req.body

    const table = findTable(id)
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' })
    }

    if (status !== undefined) table.status = status
    if (pax !== undefined) table.pax = pax
    if (captain !== undefined) table.captain = captain
    if (reservedFor !== undefined) table.reservedFor = reservedFor
    if (guestName !== undefined) table.guestName = guestName
    if (guestPhone !== undefined) table.guestPhone = guestPhone

    if (status === 'occupied' && !table.seatedAt) {
      table.seatedAt = new Date().toISOString()
    }
    if (status === 'available') {
      table.orderAmount = 0
      table.activeItems = []
      table.currentOrderId = null
      table.reservedFor = null
      table.seatedAt = null
      table.guestName = null
      table.guestPhone = null
      table.loyaltyMemberId = null
    }

    if (isSupabaseConfigured() && status) {
      const sb = getSupabaseAdmin()
      await sb
        .from('dining_tables')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('table_number', table.tableNumber)
    }

    return res.json({ success: true, data: enrichTableWithKds(table) })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const attachGuestToTable = async (req, res) => {
  try {
    const { id } = req.params
    const { guestName, guestPhone, loyaltyMemberId } = req.body
    const table = findTable(id)
    if (!table) return res.status(404).json({ success: false, message: 'Table not found' })

    table.guestName = guestName || table.guestName
    table.guestPhone = guestPhone || table.guestPhone
    table.loyaltyMemberId = loyaltyMemberId || null

    return res.json({ success: true, data: enrichTableWithKds(table) })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const seatFromWaiting = async (req, res) => {
  try {
    const { id } = req.params
    const { waitingId, captain = 'Captain' } = req.body
    const table = findTable(id)
    if (!table) return res.status(404).json({ success: false, message: 'Table not found' })
    if (table.status === 'occupied' || table.status === 'billed') {
      return res.status(400).json({ success: false, message: `Table ${table.tableNumber} is not vacant` })
    }

    const waitItem = mockDb.waitingList.find(w => w.id === waitingId)
    if (!waitItem) return res.status(404).json({ success: false, message: 'Waiting guest not found' })

    waitItem.status = 'seated'
    table.status = 'occupied'
    table.pax = waitItem.pax || table.capacity
    table.captain = captain
    table.guestName = waitItem.customerName
    table.guestPhone = waitItem.phone || ''
    table.seatedAt = new Date().toISOString()
    table.activeItems = table.activeItems || []

    // Auto-match loyalty member by phone
    const cleanPhone = (waitItem.phone || '').replace(/\D/g, '').slice(-10)
    if (cleanPhone) {
      const loy = mockDb.loyaltyMembers.find(m => m.phone.replace(/\D/g, '').endsWith(cleanPhone))
      if (loy) table.loyaltyMemberId = loy.id
    }

    return res.json({
      success: true,
      message: `Seated Token #${waitItem.tokenNumber} (${waitItem.customerName}) at ${table.tableNumber}`,
      table: enrichTableWithKds(table),
      waitingItem: waitItem
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

// Delta KOT + Course Hold + Takeaway Parcel + Auto BOM Inventory Deduction
export const createOrUpdateOrder = async (req, res) => {
  try {
    const {
      tableId,
      items = [],
      captain,
      pax,
      notes,
      orderType = 'dine_in',
      isHeld = false,
      course = 'Course 1',
      isRush = false,
      guestName,
      guestPhone
    } = req.body

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order items cannot be empty' })
    }

    const kotNumber = `KOT-${Math.floor(1000 + Math.random() * 9000)}`

    // Takeaway / Parcel Order Mode
    if (orderType === 'takeaway') {
      const parcelCode = `PARCEL-${Math.floor(100 + Math.random() * 900)}`
      const totals = calcOrderTotals(items)
      const kdsTicket = buildKdsTicket({
        kotNumber,
        orderId: parcelCode,
        tableNumber: parcelCode,
        section: 'Takeaway Parcel',
        captain: captain || 'Captain',
        pax: 1,
        items,
        isRush
      })
      mockDb.kdsTickets.unshift(kdsTicket)
      const inventoryAlerts = deductInventoryForItems(items)

      const parcelOrder = {
        id: `prc-${Date.now()}`,
        orderId: parcelCode,
        kotNumber,
        orderType: 'takeaway',
        guestName: guestName || 'Parcel Pickup Guest',
        guestPhone: guestPhone || '',
        captain: captain || 'Captain',
        items: items.map(i => ({ ...i, status: 'fired', kotNumber, course: 'Parcel' })),
        ...totals,
        notes: notes || 'Takeaway Packaging',
        createdAt: new Date().toISOString()
      }
      if (!mockDb.takeawayOrders) mockDb.takeawayOrders = []
      mockDb.takeawayOrders.unshift(parcelOrder)

      return res.json({
        success: true,
        orderType: 'takeaway',
        data: parcelOrder,
        kot: kdsTicket,
        inventoryAlerts
      })
    }

    // Dine-in Table Order (Delta KOT)
    const table = findTable(tableId)
    if (!table) {
      return res.status(404).json({ success: false, message: `Table ${tableId} not found` })
    }

    if (!table.activeItems) table.activeItems = []
    if (!table.seatedAt) table.seatedAt = new Date().toISOString()

    const taggedNewItems = items.map(i => ({
      ...i,
      lineId: i.lineId || `ln-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      status: isHeld ? 'held' : 'fired',
      kotNumber: isHeld ? 'HELD' : kotNumber,
      course: i.course || course,
      firedAt: isHeld ? null : new Date().toISOString()
    }))

    // Append ONLY delta items to running table order
    table.activeItems.push(...taggedNewItems)

    const totals = calcOrderTotals(table.activeItems)
    table.status = 'occupied'
    table.pax = pax || table.pax || 2
    table.captain = captain || table.captain || 'Captain'
    if (guestName) table.guestName = guestName
    if (guestPhone) table.guestPhone = guestPhone
    table.orderAmount = totals.total
    table.currentOrderId = table.currentOrderId || `ord-${Date.now().toString().slice(-4)}`

    let newKdsTicket = null
    let inventoryAlerts = []

    if (!isHeld) {
      newKdsTicket = buildKdsTicket({
        kotNumber,
        orderId: table.currentOrderId,
        tableNumber: table.tableNumber,
        section: table.section,
        captain: table.captain,
        pax: table.pax,
        items: taggedNewItems,
        isRush
      })
      mockDb.kdsTickets.unshift(newKdsTicket)
      inventoryAlerts = deductInventoryForItems(taggedNewItems)
    }

    if (isSupabaseConfigured()) {
      const sb = getSupabaseAdmin()
      await sb
        .from('dining_tables')
        .update({ status: 'occupied', updated_at: new Date().toISOString() })
        .eq('table_number', table.tableNumber)
    }

    return res.json({
      success: true,
      isHeld,
      data: {
        orderId: table.currentOrderId,
        kotNumber: isHeld ? 'HELD' : kotNumber,
        tableNumber: table.tableNumber,
        section: table.section,
        captain: table.captain,
        pax: table.pax,
        items: taggedNewItems,
        ...totals,
        notes,
        createdAt: new Date().toISOString()
      },
      table: enrichTableWithKds(table),
      kot: newKdsTicket,
      inventoryAlerts
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

// Fire previously held Course 2 items to Kitchen KDS
export const fireHeldItems = async (req, res) => {
  try {
    const { id } = req.params
    const { captain } = req.body || {}
    const table = findTable(id)
    if (!table) return res.status(404).json({ success: false, message: 'Table not found' })

    const heldItems = (table.activeItems || []).filter(i => i.status === 'held')
    if (heldItems.length === 0) {
      return res.status(400).json({ success: false, message: 'No held items on this table' })
    }

    const kotNumber = `KOT-${Math.floor(1000 + Math.random() * 9000)}`
    const now = new Date().toISOString()
    heldItems.forEach(item => {
      item.status = 'fired'
      item.kotNumber = kotNumber
      item.firedAt = now
    })

    const kdsTicket = buildKdsTicket({
      kotNumber,
      orderId: table.currentOrderId || `ord-${Date.now().toString().slice(-4)}`,
      tableNumber: table.tableNumber,
      section: table.section,
      captain: captain || table.captain || 'Captain',
      pax: table.pax || 2,
      items: heldItems
    })
    mockDb.kdsTickets.unshift(kdsTicket)
    const inventoryAlerts = deductInventoryForItems(heldItems)

    return res.json({
      success: true,
      message: `Fired ${heldItems.length} held item(s) to Kitchen (${kotNumber})`,
      table: enrichTableWithKds(table),
      kot: kdsTicket,
      inventoryAlerts
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

// Void a previously fired item with mandatory audit trail
export const voidOrderItem = async (req, res) => {
  try {
    const { id } = req.params
    const { lineId, itemIndex, reason = 'Guest Request', managerName = 'Supervisor' } = req.body || {}
    const table = findTable(id)
    if (!table) return res.status(404).json({ success: false, message: 'Table not found' })
    if (!table.activeItems || table.activeItems.length === 0) {
      return res.status(400).json({ success: false, message: 'No active items on table' })
    }

    let idx = -1
    if (lineId) {
      idx = table.activeItems.findIndex(i => i.lineId === lineId)
    } else if (typeof itemIndex === 'number') {
      idx = itemIndex
    }

    if (idx < 0 || idx >= table.activeItems.length) {
      return res.status(404).json({ success: false, message: 'Order item not found' })
    }

    const [removed] = table.activeItems.splice(idx, 1)
    const totals = calcOrderTotals(table.activeItems)
    table.orderAmount = totals.total

    mockDb.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      time: new Date().toISOString().replace('T', ' ').slice(0, 16),
      user: managerName,
      action: `Voided ${removed.quantity}x ${removed.name} on ${table.tableNumber} (${reason})`,
      module: 'POS Terminal',
      ip: 'POS-TABLET'
    })

    return res.json({
      success: true,
      message: `Voided ${removed.name} (${reason})`,
      table: enrichTableWithKds(table)
    })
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

    return res.json({ success: true, message: `Table ${table.tableNumber} status set to billed`, table: enrichTableWithKds(table) })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const settleTable = async (req, res) => {
  try {
    const { id } = req.params
    const {
      paymentMode = 'UPI / QR',
      paymentSplits = [],
      discountPercent = 0,
      pointsRedeemed = 0,
      customerName,
      customerPhone,
      loyaltyMemberId,
      sendWhatsappReceipt = false
    } = req.body || {}

    const table = findTable(id)
    if (!table) {
      return res.status(404).json({ success: false, message: 'Table not found' })
    }

    const items = table.activeItems || []
    let totals
    if (items.length > 0) {
      totals = calcOrderTotals(items, discountPercent, pointsRedeemed)
    } else {
      const base = table.orderAmount || 0
      const disc = Math.round(base * (Math.max(0, Math.min(100, discountPercent)) / 100))
      const afterDisc = Math.max(0, base - disc)
      const redeem = Math.min(afterDisc, Math.max(0, Number(pointsRedeemed) || 0))
      const finalAmt = Math.max(0, afterDisc - redeem)
      const sub = Math.round(finalAmt / 1.05)
      const tax = finalAmt - sub
      totals = {
        rawSubtotal: base,
        discountAmount: disc,
        discountedSubtotal: sub,
        cgst: +(tax / 2).toFixed(2),
        sgst: +(tax / 2).toFixed(2),
        redeemValue: redeem,
        total: finalAmt
      }
    }

    const finalCustomerName = customerName || table.guestName || 'Walk-In Guest'
    const finalCustomerPhone = customerPhone || table.guestPhone || ''
    const resolvedPaymentLabel = paymentSplits.length > 1
      ? paymentSplits.map(s => `${s.mode}: ₹${s.amount}`).join(' + ')
      : (paymentSplits[0]?.mode || paymentMode)

    if (!mockDb.invoices) mockDb.invoices = []
    const invoiceNumber = `INV/2026/0${mockDb.invoices.length + 150}`
    const invoiceRecord = {
      id: `inv-${Date.now()}`,
      invoiceNumber,
      type: 'restaurant',
      referenceTitle: `Table ${table.tableNumber} (${table.section})`,
      tableNumber: table.tableNumber,
      customerName: finalCustomerName,
      customerPhone: finalCustomerPhone,
      captain: table.captain,
      items,
      subtotal: totals.discountedSubtotal,
      discountAmount: totals.discountAmount,
      pointsRedeemed: totals.redeemValue,
      cgst: totals.cgst,
      sgst: totals.sgst,
      total: totals.total,
      paymentMode: resolvedPaymentLabel,
      paymentSplits,
      status: 'paid',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    }
    mockDb.invoices.unshift(invoiceRecord)

    // Loyalty Points Auto-Credit / Redemption (Module 8)
    let loyaltyUpdate = null
    const memberId = loyaltyMemberId || table.loyaltyMemberId
    if (memberId) {
      const member = mockDb.loyaltyMembers.find(m => m.id === memberId)
      if (member) {
        const earned = Math.floor(totals.total / 100) * 5
        member.pointsBalance = Math.max(0, member.pointsBalance - totals.redeemValue + earned)
        member.totalSpend += totals.total
        member.lastVisit = new Date().toISOString().split('T')[0]
        if (member.totalSpend >= 200000) member.tier = 'VIP Royal'
        else if (member.totalSpend >= 75000) member.tier = 'Gold'
        loyaltyUpdate = { name: member.name, earned, newBalance: member.pointsBalance, tier: member.tier }
      }
    }

    // WhatsApp Digital GST Bill Dispatch (Module 23)
    if (sendWhatsappReceipt && finalCustomerPhone) {
      mockDb.communicationLogs.unshift({
        id: `msg-${Date.now()}`,
        channel: 'WhatsApp',
        recipientName: finalCustomerName,
        recipientPhone: finalCustomerPhone,
        templateName: 'Digital GST Bill Receipt',
        previewText: `Prayosha Privilege Surat: Thank you ${finalCustomerName}! Your GST Bill #${invoiceNumber} for ₹${totals.total.toLocaleString('en-IN')} (${resolvedPaymentLabel}) is settled.`,
        status: 'delivered',
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      })
    }

    // Reset Table
    table.status = 'available'
    table.currentOrderId = null
    table.pax = 0
    table.orderAmount = 0
    table.activeItems = []
    table.reservedFor = null
    table.seatedAt = null
    table.guestName = null
    table.guestPhone = null
    table.loyaltyMemberId = null

    if (isSupabaseConfigured()) {
      const sb = getSupabaseAdmin()
      await sb
        .from('dining_tables')
        .update({ status: 'available', updated_at: new Date().toISOString() })
        .eq('table_number', table.tableNumber)
    }

    return res.json({
      success: true,
      message: `Table ${table.tableNumber} settled via ${resolvedPaymentLabel}`,
      table: enrichTableWithKds(table),
      invoice: invoiceRecord,
      loyaltyUpdate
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

    toTable.status = 'occupied'
    toTable.orderAmount = fromTable.orderAmount
    toTable.pax = fromTable.pax
    toTable.captain = fromTable.captain
    toTable.activeItems = fromTable.activeItems || []
    toTable.currentOrderId = fromTable.currentOrderId
    toTable.seatedAt = fromTable.seatedAt || new Date().toISOString()
    toTable.guestName = fromTable.guestName || null
    toTable.guestPhone = fromTable.guestPhone || null
    toTable.loyaltyMemberId = fromTable.loyaltyMemberId || null

    fromTable.status = 'available'
    fromTable.orderAmount = 0
    fromTable.pax = 0
    fromTable.captain = null
    fromTable.activeItems = []
    fromTable.currentOrderId = null
    fromTable.seatedAt = null
    fromTable.guestName = null
    fromTable.guestPhone = null
    fromTable.loyaltyMemberId = null

    mockDb.kdsTickets.forEach(t => {
      if (t.tableNumber === fromTable.tableNumber) {
        t.tableNumber = toTable.tableNumber
        t.section = toTable.section
      }
    })

    return res.json({
      success: true,
      message: `Successfully transferred guests from ${fromTable.tableNumber} to ${toTable.tableNumber}`,
      fromTable: enrichTableWithKds(fromTable),
      toTable: enrichTableWithKds(toTable)
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

// Merge source occupied table into target occupied table
export const mergeTables = async (req, res) => {
  try {
    const { fromTableNumber, toTableNumber } = req.body
    const fromTable = findTable(fromTableNumber)
    const toTable = findTable(toTableNumber)

    if (!fromTable) return res.status(404).json({ success: false, message: `Source table ${fromTableNumber} not found` })
    if (!toTable) return res.status(404).json({ success: false, message: `Target table ${toTableNumber} not found` })
    if (fromTable.tableNumber === toTable.tableNumber) {
      return res.status(400).json({ success: false, message: 'Cannot merge a table into itself' })
    }

    toTable.status = 'occupied'
    toTable.activeItems = [...(toTable.activeItems || []), ...(fromTable.activeItems || [])]
    toTable.pax = (toTable.pax || 0) + (fromTable.pax || 0)
    toTable.orderAmount = calcOrderTotals(toTable.activeItems).total
    toTable.seatedAt = toTable.seatedAt || fromTable.seatedAt || new Date().toISOString()

    fromTable.status = 'available'
    fromTable.orderAmount = 0
    fromTable.pax = 0
    fromTable.captain = null
    fromTable.activeItems = []
    fromTable.currentOrderId = null
    fromTable.seatedAt = null
    fromTable.guestName = null
    fromTable.guestPhone = null
    fromTable.loyaltyMemberId = null

    mockDb.kdsTickets.forEach(t => {
      if (t.tableNumber === fromTable.tableNumber) {
        t.tableNumber = toTable.tableNumber
      }
    })

    return res.json({
      success: true,
      message: `Merged ${fromTable.tableNumber} into ${toTable.tableNumber} (${toTable.pax} Pax)`,
      fromTable: enrichTableWithKds(fromTable),
      toTable: enrichTableWithKds(toTable)
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}
