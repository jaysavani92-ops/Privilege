import { mockDb } from '../data/mockDb.js'

// 1. Users
export const getUsers = (req, res) => res.json({ success: true, data: mockDb.users })

// 9. Campus Management
export const getCampusZones = (req, res) => res.json({ success: true, data: mockDb.campusZones })

// 13. Party Plot Lawns
export const getLawns = (req, res) => res.json({ success: true, data: mockDb.lawns })

// 6. Banquet Rooms (Hotel Rooms for Destination Weddings)
export const getRooms = (req, res) => res.json({ success: true, data: mockDb.rooms })
export const updateRoomStatus = (req, res) => {
  const { id } = req.params
  const { status, guestName, bookingRef } = req.body
  const room = mockDb.rooms.find(r => r.id === id)
  if (!room) return res.status(404).json({ success: false, message: 'Room not found' })
  if (status) room.status = status
  if (guestName !== undefined) room.guestName = guestName
  if (bookingRef !== undefined) room.bookingRef = bookingRef
  return res.json({ success: true, data: room })
}

// 7. Customers Waiting Management
export const getWaitingList = (req, res) => res.json({ success: true, data: mockDb.waitingList })
export const addWaitingCustomer = (req, res) => {
  const { customerName, phone, pax, preferredSection } = req.body
  const newWait = {
    id: `wt-${Date.now()}`,
    tokenNumber: mockDb.waitingList.length + 101,
    customerName,
    phone,
    pax: Number(pax) || 2,
    preferredSection: preferredSection || 'Any',
    waitTimeMinutes: 15,
    status: 'waiting',
    createdAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  }
  mockDb.waitingList.push(newWait)
  return res.status(201).json({ success: true, data: newWait })
}
export const updateWaitStatus = (req, res) => {
  const { id } = req.params
  const { status } = req.body
  const item = mockDb.waitingList.find(w => w.id === id)
  if (!item) return res.status(404).json({ success: false, message: 'Waitlist item not found' })
  item.status = status
  return res.json({ success: true, data: item })
}

// 8. Royalty / Loyalty Program Management
export const getLoyaltyMembers = (req, res) => res.json({ success: true, data: mockDb.loyaltyMembers })
export const addLoyaltyPoints = (req, res) => {
  const { id } = req.params
  const { points, spendAmount } = req.body
  const member = mockDb.loyaltyMembers.find(m => m.id === id)
  if (!member) return res.status(404).json({ success: false, message: 'Member not found' })
  member.pointsBalance += Number(points) || 0
  member.totalSpend += Number(spendAmount) || 0
  return res.json({ success: true, data: member })
}

// 10. Inquiry Management
export const getInquiries = (req, res) => res.json({ success: true, data: mockDb.inquiries })
export const createInquiry = (req, res) => {
  const newInq = {
    id: `inq-${Date.now()}`,
    inquiryCode: `INQ-26-0${mockDb.inquiries.length + 90}`,
    ...req.body,
    status: 'new'
  }
  mockDb.inquiries.unshift(newInq)
  return res.status(201).json({ success: true, data: newInq })
}

// 3. Recipe Management
export const getRecipes = (req, res) => res.json({ success: true, data: mockDb.recipes })

// 4. Purchase Management & Vendors
export const getVendors = (req, res) => res.json({ success: true, data: mockDb.vendors })
export const getPurchaseOrders = (req, res) => res.json({ success: true, data: mockDb.purchaseOrders })
export const createPurchaseOrder = (req, res) => {
  const newPO = {
    id: `po-${Date.now()}`,
    poNumber: `PO-2026-0${mockDb.purchaseOrders.length + 43}`,
    status: 'ordered',
    ...req.body
  }
  mockDb.purchaseOrders.unshift(newPO)
  return res.status(201).json({ success: true, data: newPO })
}

// 11. Accounts Management
export const getAccountsLedger = (req, res) => res.json({ success: true, data: mockDb.accountsLedger })

// 12. Maintenance Management
export const getMaintenanceTickets = (req, res) => res.json({ success: true, data: mockDb.maintenanceTickets })
export const createMaintenanceTicket = (req, res) => {
  const newTkt = {
    id: `mnt-${Date.now()}`,
    ticketNumber: `TKT-26-0${mockDb.maintenanceTickets.length + 17}`,
    status: 'open',
    ...req.body
  }
  mockDb.maintenanceTickets.unshift(newTkt)
  return res.status(201).json({ success: true, data: newTkt })
}

// 15. Waste Management
export const getWasteLogs = (req, res) => res.json({ success: true, data: mockDb.wasteLogs })
export const addWasteLog = (req, res) => {
  const newLog = {
    id: `wst-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    ...req.body
  }
  mockDb.wasteLogs.unshift(newLog)
  return res.status(201).json({ success: true, data: newLog })
}

// 16. Asset Management
export const getAssets = (req, res) => res.json({ success: true, data: mockDb.assets })

// 18. Super Admin Engine Console
export const getSuperAdminStats = (req, res) => {
  const grandBanquetCapacity = Math.max(0, ...(mockDb.halls || []).map(h => Number(h.capacityMax) || 0))
  const lawnCapacity = Math.max(0, ...(mockDb.lawns || []).map(l => Number(l.capacityMax) || 0))
  const restaurantSeatsTotal = (mockDb.tables || []).reduce((sum, t) => sum + (Number(t.capacity) || 0), 0)

  res.json({
    success: true,
    data: {
      campusStatus: '100% Operational',
      activeModules: 23,
      grandBanquetCapacity,
      lawnCapacity,
      restaurantTablesTotal: mockDb.tables.length,
      restaurantSeatsTotal,
      destinationRoomsTotal: mockDb.rooms.length,
      recentAuditLogs: mockDb.auditLogs,
      systemHealth: 'Healthy',
      syncQueue: '0 pending'
    }
  })
}


// 19. Casual Labor & Event Staff Management
export const getCasualLaborRoster = (req, res) => res.json({ success: true, data: mockDb.casualLaborRoster })
export const addCasualLabor = (req, res) => {
  const newRoster = {
    id: `clr-${Date.now()}`,
    paymentStatus: 'pending',
    ...req.body
  }
  mockDb.casualLaborRoster.unshift(newRoster)
  return res.status(201).json({ success: true, data: newRoster })
}

// 20. External Vendors & Contractor Passes
export const getExternalVendors = (req, res) => res.json({ success: true, data: mockDb.externalEventVendors })
export const getVendorEntryPasses = (req, res) => res.json({ success: true, data: mockDb.vendorEntryPasses })
export const createVendorEntryPass = (req, res) => {
  const newPass = {
    id: `vps-${Date.now()}`,
    passCode: `GATE-PASS-${Date.now().toString().slice(-4)}`,
    status: 'gate_cleared',
    ...req.body
  }
  mockDb.vendorEntryPasses.unshift(newPass)
  return res.status(201).json({ success: true, data: newPass })
}

// 21. Housekeeping & Linen Laundry
export const getHousekeepingLogs = (req, res) => res.json({ success: true, data: mockDb.housekeepingLogs })
export const getLinenTracker = (req, res) => res.json({ success: true, data: mockDb.linenLaundryTracker })
export const updateLinenCount = (req, res) => {
  const { id } = req.params
  const { sentToLaundry, receivedClean } = req.body
  const item = mockDb.linenLaundryTracker.find(l => l.id === id)
  if (!item) return res.status(404).json({ success: false, message: 'Linen item not found' })
  if (sentToLaundry) {
    item.sentToLaundry += Number(sentToLaundry)
    item.cleanInHouse = Math.max(0, item.cleanInHouse - Number(sentToLaundry))
  }
  if (receivedClean) {
    item.cleanInHouse += Number(receivedClean)
    item.sentToLaundry = Math.max(0, item.sentToLaundry - Number(receivedClean))
  }
  return res.json({ success: true, data: item })
}

// 22. Kitchen Display System (KDS)
export const getKdsTickets = (req, res) => res.json({ success: true, data: mockDb.kdsTickets })
export const updateKdsTicketStatus = (req, res) => {
  const { id } = req.params
  const { status, itemIndex, itemStatus } = req.body
  const ticket = mockDb.kdsTickets.find(t => t.id === id)
  if (!ticket) return res.status(404).json({ success: false, message: 'KDS Ticket not found' })

  if (itemIndex !== undefined && ticket.items[itemIndex]) {
    ticket.items[itemIndex].status = itemStatus || 'ready'
    const allReady = ticket.items.every(i => i.status === 'ready')
    if (allReady && ticket.status !== 'served') ticket.status = 'ready'
  }

  if (status) {
    ticket.status = status
    if (status === 'ready' || status === 'served') {
      ticket.items.forEach(i => { i.status = status === 'served' ? 'served' : 'ready' })
    }
  }
  return res.json({ success: true, data: ticket })
}

// 23. WhatsApp & SMS Communication Gateway
export const getCommunicationLogs = (req, res) => res.json({ success: true, data: mockDb.communicationLogs })
export const sendCommunicationMessage = (req, res) => {
  const { channel, recipientName, recipientPhone, templateName, previewText } = req.body
  const newMsg = {
    id: `msg-${Date.now()}`,
    channel: channel || 'WhatsApp',
    recipientName,
    recipientPhone,
    templateName,
    previewText,
    status: 'delivered',
    time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  }
  mockDb.communicationLogs.unshift(newMsg)
  return res.status(201).json({ success: true, message: `Message dispatched via ${newMsg.channel}!`, data: newMsg })
}
