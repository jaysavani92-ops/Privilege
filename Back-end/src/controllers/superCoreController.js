import { mockDb } from '../data/mockDb.js'
import { getSupabaseAdmin, isSupabaseConfigured } from '../config/supabase.js'

const ensureSuperCoreCollections = () => {
  if (!Array.isArray(mockDb.menuCategories)) {
    const uniqueCats = [...new Set(mockDb.menuItems.map(i => i.category).filter(Boolean))]
    mockDb.menuCategories = uniqueCats.map((name, idx) => ({
      id: `cat-${idx + 1}`,
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      kitchenStation: /soup|starter|tandoor|farsan/i.test(name)
        ? 'Tandoor & Starters'
        : /beverage|mocktail/i.test(name)
          ? 'Beverages'
          : /dessert|mithai/i.test(name)
            ? 'Desserts & Mithai'
            : 'Main Curry',
      displayOrder: idx + 1,
      isActive: true
    }))
  }

  if (!mockDb.customizationPresets) {
    mockDb.customizationPresets = {
      portionSplits: [
        { id: '', label: 'Full Portion', desc: 'Regular full serve' },
        { id: '1/2 (One by Two)', label: '1/2 Split', desc: '1 soup in 2 bowls' },
        { id: '2/3 (Two by Three)', label: '2/3 Split', desc: '2 soups in 3 bowls' },
        { id: '2/4 (Two by Four)', label: '2/4 Split', desc: '2 soups in 4 bowls' },
        { id: '3/5 (Three by Five)', label: '3/5 Split', desc: '3 soups in 5 bowls' },
        { id: '3/6 (Three by Six)', label: '3/6 Split', desc: '3 soups in 6 bowls' },
        { id: '4/8 (Four by Eight)', label: '4/8 Split', desc: '4 soups in 8 bowls' }
      ],
      spiceLevels: [
        { id: 'mild', label: 'Mild / Less Spicy', desc: 'Kid & senior friendly' },
        { id: 'medium', label: 'Medium', desc: 'Standard house taste' },
        { id: 'spicy', label: 'Spicy', desc: 'Extra green chili / mirch' },
        { id: 'extra_spicy', label: 'Extra Spicy', desc: 'Fiery Surati style' },
        { id: 'sweetish', label: 'Sweetish Touch', desc: 'Traditional Gujarati' }
      ],
      exclusions: [
        { id: 'No Coriander', label: 'No Coriander' },
        { id: 'No Garlic', label: 'No Garlic' },
        { id: 'No Onion', label: 'No Onion' },
        { id: 'No Green Chili', label: 'No Green Chili' },
        { id: 'No Ginger', label: 'No Ginger' },
        { id: 'No Sugar', label: 'No Sugar' },
        { id: 'No Cashew/Nuts', label: 'No Cashew/Nuts' }
      ],
      cookingStyles: [
        { id: 'Less Oil / Ghee', label: 'Less Oil / Ghee' },
        { id: 'Extra Butter', label: 'Extra Butter' },
        { id: 'Extra Crispy', label: 'Extra Crispy' },
        { id: 'More Gravy', label: 'More Gravy' },
        { id: 'Dry Preparation', label: 'Dry Preparation' },
        { id: 'Extra Cheese', label: 'Extra Cheese' }
      ],
      serviceTimings: [
        { id: 'Serve First', label: 'Serve First' },
        { id: 'With Main Course', label: 'With Main Course' },
        { id: 'Serve Last', label: 'Serve Last' }
      ]
    }
  }
}

const syncZoneToSupabase = async (zone) => {
  if (!isSupabaseConfigured()) return
  try {
    const supabase = getSupabaseAdmin()
    await supabase.from('campus_zones').upsert({
      zone_name: zone.name,
      zone_type: zone.type || 'restaurant',
      capacity: Number(zone.capacity) || 0,
      area_sqft: Number(zone.areaSqft) || 0,
      description: zone.description || `In-Charge: ${zone.inCharge || 'Floor Manager'}`,
      is_operational: zone.status !== 'closed'
    })
  } catch (err) {
    console.warn('Supabase campus_zones sync skipped:', err.message)
  }
}

const syncTableToSupabase = async (table) => {
  if (!isSupabaseConfigured()) return
  try {
    const supabase = getSupabaseAdmin()
    await supabase.from('dining_tables').upsert(
      {
        table_number: table.tableNumber,
        section: table.section,
        capacity: Number(table.capacity) || 4,
        status: table.status || 'available',
        updated_at: new Date().toISOString()
      },
      { onConflict: 'table_number' }
    )
  } catch (err) {
    console.warn('Supabase dining_tables sync skipped:', err.message)
  }
}

// ==========================================
// 1. ZONES & AREAS CRUD
// ==========================================

export const getZones = (req, res) => {
  const enriched = mockDb.campusZones.map(z => {
    const zoneTables = mockDb.tables.filter(
      t => t.section.toLowerCase() === z.name.toLowerCase()
    )
    const tableSeats = zoneTables.reduce((sum, t) => sum + (Number(t.capacity) || 0), 0)
    return {
      ...z,
      tableCount: zoneTables.length,
      tableSeats
    }
  })
  return res.json({ success: true, data: enriched })
}

export const createZone = async (req, res) => {
  const { name, type, capacity, areaSqft, inCharge, status, description } = req.body
  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, message: 'Zone name is required' })
  }

  const trimmedName = name.trim()
  const duplicate = mockDb.campusZones.find(
    z => z.name.toLowerCase() === trimmedName.toLowerCase()
  )
  if (duplicate) {
    return res.status(409).json({ success: false, message: `Zone "${trimmedName}" already exists` })
  }

  const newZone = {
    id: `zone-${Date.now()}`,
    name: trimmedName,
    type: type || 'restaurant',
    capacity: Number(capacity) || 0,
    areaSqft: Number(areaSqft) || 0,
    inCharge: inCharge?.trim() || 'Floor Manager',
    status: status || 'operational',
    description: description?.trim() || ''
  }

  mockDb.campusZones.push(newZone)
  await syncZoneToSupabase(newZone)

  mockDb.auditLogs.unshift({
    id: `aud-${Date.now()}`,
    user: 'Super Admin',
    action: `Created Zone "${newZone.name}" (${newZone.type})`,
    module: 'Super Core',
    time: 'Just now',
    ip: req.ip || '127.0.0.1'
  })

  return res.status(201).json({ success: true, data: { ...newZone, tableCount: 0, tableSeats: 0 } })
}

export const updateZone = async (req, res) => {
  const { id } = req.params
  const zone = mockDb.campusZones.find(z => z.id === id)
  if (!zone) {
    return res.status(404).json({ success: false, message: 'Zone not found' })
  }

  const oldName = zone.name
  const { name, type, capacity, areaSqft, inCharge, status, description } = req.body

  if (name && name.trim()) {
    const newName = name.trim()
    zone.name = newName
    if (oldName !== newName) {
      mockDb.tables.forEach(t => {
        if (t.section.toLowerCase() === oldName.toLowerCase()) {
          t.section = newName
        }
      })
    }
  }
  if (type !== undefined) zone.type = type
  if (capacity !== undefined) zone.capacity = Number(capacity) || 0
  if (areaSqft !== undefined) zone.areaSqft = Number(areaSqft) || 0
  if (inCharge !== undefined) zone.inCharge = inCharge
  if (status !== undefined) zone.status = status
  if (description !== undefined) zone.description = description

  await syncZoneToSupabase(zone)
  return res.json({ success: true, data: zone })
}

export const deleteZone = (req, res) => {
  const { id } = req.params
  const idx = mockDb.campusZones.findIndex(z => z.id === id)
  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'Zone not found' })
  }

  const zone = mockDb.campusZones[idx]
  const occupiedInZone = mockDb.tables.some(
    t => t.section.toLowerCase() === zone.name.toLowerCase() && t.status === 'occupied'
  )
  if (occupiedInZone) {
    return res.status(409).json({
      success: false,
      message: `Cannot delete "${zone.name}" while tables in this zone are occupied.`
    })
  }

  mockDb.campusZones.splice(idx, 1)
  mockDb.tables = mockDb.tables.filter(t => t.section.toLowerCase() !== zone.name.toLowerCase())
  return res.json({ success: true, message: `Zone "${zone.name}" deleted` })
}

// ==========================================
// 2. DYNAMIC TABLES CRUD (SINGLE & BULK)
// ==========================================

export const getSuperCoreTables = (req, res) => {
  const { section } = req.query
  let tables = [...mockDb.tables]
  if (section) {
    tables = tables.filter(t => t.section.toLowerCase() === section.toLowerCase())
  }
  return res.json({ success: true, data: tables })
}

export const createTables = async (req, res) => {
  const {
    mode = 'single',
    tableNumber,
    prefix = 'T-',
    startNumber = 1,
    count = 1,
    section,
    capacity = 4,
    mergeable = true
  } = req.body

  if (!section || !section.trim()) {
    return res.status(400).json({ success: false, message: 'Target zone/section is required' })
  }

  const created = []

  if (mode === 'bulk') {
    const qty = Math.min(50, Math.max(1, Number(count) || 1))
    let num = Math.max(1, Number(startNumber) || 1)
    let attempts = 0

    while (created.length < qty && attempts < 200) {
      attempts++
      const formatted = `${prefix}${String(num).padStart(2, '0')}`
      num++
      const exists = mockDb.tables.some(
        t => t.tableNumber.toLowerCase() === formatted.toLowerCase()
      )
      if (exists) continue

      const tbl = {
        id: `tbl-${Date.now()}-${created.length}`,
        tableNumber: formatted,
        section: section.trim(),
        capacity: Math.max(1, Number(capacity) || 4),
        mergeable: Boolean(mergeable),
        status: 'available',
        currentOrderId: null,
        pax: 0,
        captain: null,
        orderAmount: 0,
        activeItems: []
      }
      mockDb.tables.push(tbl)
      await syncTableToSupabase(tbl)
      created.push(tbl)
    }
  } else {
    let cleanNum = (tableNumber || '').trim()
    if (!cleanNum) {
      let nextIdx = mockDb.tables.length + 1
      while (mockDb.tables.some(t => t.tableNumber.toLowerCase() === `t-${String(nextIdx).padStart(2, '0')}`)) {
        nextIdx++
      }
      cleanNum = `T-${String(nextIdx).padStart(2, '0')}`
    }
    const exists = mockDb.tables.some(
      t => t.tableNumber.toLowerCase() === cleanNum.toLowerCase()
    )
    if (exists) {
      return res.status(409).json({ success: false, message: `Table "${cleanNum}" already exists` })
    }

    const tbl = {
      id: `tbl-${Date.now()}`,
      tableNumber: cleanNum,
      section: section.trim(),
      capacity: Math.max(1, Number(capacity) || 4),
      mergeable: Boolean(mergeable),
      status: 'available',
      currentOrderId: null,
      pax: 0,
      captain: null,
      orderAmount: 0,
      activeItems: []
    }
    mockDb.tables.push(tbl)
    await syncTableToSupabase(tbl)
    created.push(tbl)
  }

  // Ensure zone capacity stays meaningful if this is a dining zone
  const zone = mockDb.campusZones.find(z => z.name.toLowerCase() === section.trim().toLowerCase())
  if (zone) {
    const totalSeats = mockDb.tables
      .filter(t => t.section.toLowerCase() === zone.name.toLowerCase())
      .reduce((sum, t) => sum + (Number(t.capacity) || 0), 0)
    if (totalSeats > zone.capacity) zone.capacity = totalSeats
  }

  return res.status(201).json({
    success: true,
    message: `Created ${created.length} table(s) in ${section}`,
    data: created
  })
}

export const updateTableConfig = async (req, res) => {
  const { id } = req.params
  const table = mockDb.tables.find(t => t.id === id)
  if (!table) {
    return res.status(404).json({ success: false, message: 'Table not found' })
  }

  const { tableNumber, section, capacity, status, mergeable } = req.body
  if (tableNumber && tableNumber.trim()) {
    const cleanNum = tableNumber.trim()
    const dup = mockDb.tables.find(
      t => t.id !== id && t.tableNumber.toLowerCase() === cleanNum.toLowerCase()
    )
    if (dup) {
      return res.status(409).json({ success: false, message: `Table "${cleanNum}" already exists` })
    }
    table.tableNumber = cleanNum
  }
  if (section !== undefined) table.section = section.trim()
  if (capacity !== undefined) table.capacity = Math.max(1, Number(capacity) || 4)
  if (status !== undefined) table.status = status
  if (mergeable !== undefined) table.mergeable = Boolean(mergeable)

  await syncTableToSupabase(table)
  return res.json({ success: true, data: table })
}

export const deleteTableConfig = (req, res) => {
  const { id } = req.params
  const idx = mockDb.tables.findIndex(t => t.id === id)
  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'Table not found' })
  }
  const table = mockDb.tables[idx]
  if (table.status === 'occupied' || table.status === 'billed') {
    return res.status(409).json({
      success: false,
      message: `Cannot delete ${table.tableNumber} while it has an active order (${table.status})`
    })
  }
  mockDb.tables.splice(idx, 1)
  return res.json({ success: true, message: `Table ${table.tableNumber} removed` })
}

// ==========================================
// 3. MENU CATEGORIES, ITEMS & CUSTOMIZATIONS
// ==========================================

export const getMenuCategories = (req, res) => {
  ensureSuperCoreCollections()
  const data = mockDb.menuCategories.map(cat => ({
    ...cat,
    itemCount: mockDb.menuItems.filter(i => i.category === cat.name).length
  }))
  return res.json({ success: true, data })
}

export const createMenuCategory = (req, res) => {
  ensureSuperCoreCollections()
  const { name, kitchenStation } = req.body
  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, message: 'Category name is required' })
  }
  const cleanName = name.trim()
  const dup = mockDb.menuCategories.find(c => c.name.toLowerCase() === cleanName.toLowerCase())
  if (dup) {
    return res.status(409).json({ success: false, message: `Category "${cleanName}" already exists` })
  }

  const newCat = {
    id: `cat-${Date.now()}`,
    name: cleanName,
    slug: cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    kitchenStation: kitchenStation || 'Main Curry',
    displayOrder: mockDb.menuCategories.length + 1,
    isActive: true
  }
  mockDb.menuCategories.push(newCat)
  return res.status(201).json({ success: true, data: { ...newCat, itemCount: 0 } })
}

export const deleteMenuCategory = (req, res) => {
  ensureSuperCoreCollections()
  const { id } = req.params
  const idx = mockDb.menuCategories.findIndex(c => c.id === id)
  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'Category not found' })
  }
  const cat = mockDb.menuCategories[idx]
  const hasItems = mockDb.menuItems.some(i => i.category === cat.name)
  if (hasItems) {
    return res.status(409).json({
      success: false,
      message: `Move or delete dishes inside "${cat.name}" before deleting the category.`
    })
  }
  mockDb.menuCategories.splice(idx, 1)
  return res.json({ success: true, message: `Category "${cat.name}" deleted` })
}

export const updateMenuItem = (req, res) => {
  const { id } = req.params
  const item = mockDb.menuItems.find(i => i.id === id)
  if (!item) {
    return res.status(404).json({ success: false, message: 'Menu item not found' })
  }

  const {
    name,
    category,
    price,
    weight,
    prepTime,
    kitchenStation,
    dietary,
    isJain,
    isSwaminarayan,
    isAvailable,
    description,
    imageUrl
  } = req.body

  if (name !== undefined && name.trim()) item.name = name.trim()
  if (category !== undefined && category.trim()) item.category = category.trim()
  if (price !== undefined) item.price = Number(price) || 0
  if (weight !== undefined) item.weight = weight.trim()
  if (prepTime !== undefined) item.prepTime = Number(prepTime) || 15
  if (kitchenStation !== undefined) item.kitchenStation = kitchenStation
  if (dietary !== undefined) item.dietary = dietary
  if (isJain !== undefined) item.isJain = Boolean(isJain)
  if (isSwaminarayan !== undefined) item.isSwaminarayan = Boolean(isSwaminarayan)
  if (isAvailable !== undefined) item.isAvailable = Boolean(isAvailable)
  if (description !== undefined) item.description = description
  if (imageUrl !== undefined) item.imageUrl = imageUrl

  return res.json({ success: true, data: item })
}

export const deleteMenuItem = (req, res) => {
  const { id } = req.params
  const idx = mockDb.menuItems.findIndex(i => i.id === id)
  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'Menu item not found' })
  }
  const removed = mockDb.menuItems.splice(idx, 1)[0]
  return res.json({ success: true, message: `Deleted "${removed.name}"` })
}

export const getCustomizations = (req, res) => {
  ensureSuperCoreCollections()
  return res.json({ success: true, data: mockDb.customizationPresets })
}

export const updateCustomizations = (req, res) => {
  ensureSuperCoreCollections()
  const { portionSplits, spiceLevels, exclusions, cookingStyles, serviceTimings } = req.body
  if (Array.isArray(portionSplits)) mockDb.customizationPresets.portionSplits = portionSplits
  if (Array.isArray(spiceLevels)) mockDb.customizationPresets.spiceLevels = spiceLevels
  if (Array.isArray(exclusions)) mockDb.customizationPresets.exclusions = exclusions
  if (Array.isArray(cookingStyles)) mockDb.customizationPresets.cookingStyles = cookingStyles
  if (Array.isArray(serviceTimings)) mockDb.customizationPresets.serviceTimings = serviceTimings

  return res.json({ success: true, data: mockDb.customizationPresets })
}

// ==========================================
// 4. VENUES, PACKAGES, ROOMS & BILLING SETTINGS
// ==========================================

const ensureBusinessSettings = () => {
  if (!mockDb.businessSettings) {
    mockDb.businessSettings = {
      businessName: 'PRAYOSHA PRIVILEGE RESTAURANT',
      address: 'Dumas Road, Surat',
      gstin: '24AAAFP1234F1Z8',
      fssai: '10724031000892',
      upiId: 'prayoshaprivilege@icici',
      upiMerchantName: 'Prayosha Privilege Surat',
      restaurantCgstPct: 2.5,
      restaurantSgstPct: 2.5,
      banquetGstPct: 18,
      roomGstPct: 12,
      maxCaptainDiscountPct: 0,
      maxManagerDiscountPct: 20,
      receiptFooter: 'Thank you for dining at Prayosha Privilege!'
    }
  }
  return mockDb.businessSettings
}

export const getVenuesMaster = (req, res) => {
  return res.json({
    success: true,
    data: {
      halls: mockDb.halls || [],
      lawns: mockDb.lawns || [],
      cateringPackages: mockDb.cateringPackages || [],
      rooms: mockDb.rooms || []
    }
  })
}

export const saveHall = async (req, res) => {
  const { id } = req.params
  const { name, capacityMin, capacityMax, floorAreaSqft, sessionRate, description, isActive } = req.body
  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, message: 'Hall name is required' })
  }

  if (id) {
    const hall = mockDb.halls.find(h => h.id === id)
    if (!hall) return res.status(404).json({ success: false, message: 'Hall not found' })
    const oldName = hall.name
    hall.name = name.trim()
    if (capacityMin !== undefined) hall.capacityMin = Number(capacityMin) || 0
    if (capacityMax !== undefined) hall.capacityMax = Number(capacityMax) || 0
    if (floorAreaSqft !== undefined) hall.floorAreaSqft = Number(floorAreaSqft) || 0
    if (sessionRate !== undefined) hall.sessionRate = Number(sessionRate) || 0
    if (description !== undefined) hall.description = description
    if (isActive !== undefined) hall.isActive = Boolean(isActive)

    if (isSupabaseConfigured()) {
      try {
        const supabase = getSupabaseAdmin()
        await supabase
          .from('banquet_halls')
          .update({
            name: hall.name,
            capacity_min: hall.capacityMin,
            capacity_max: hall.capacityMax,
            floor_area_sqft: hall.floorAreaSqft,
            session_rate: hall.sessionRate
          })
          .eq('name', oldName)
      } catch (e) {
        console.warn('Supabase banquet_halls sync skipped:', e.message)
      }
    }
    return res.json({ success: true, data: hall })
  }

  const newHall = {
    id: `hall-${Date.now()}`,
    name: name.trim(),
    capacityMin: Number(capacityMin) || 50,
    capacityMax: Number(capacityMax) || 500,
    floorAreaSqft: Number(floorAreaSqft) || 5000,
    sessionRate: Number(sessionRate) || 75000,
    description: description || '',
    amenities: ['Central AC', 'Stage Setup'],
    isActive: true
  }
  mockDb.halls.push(newHall)
  return res.status(201).json({ success: true, data: newHall })
}

export const saveLawn = (req, res) => {
  const { id } = req.params
  const { name, capacityMin, capacityMax, lawnAreaSqft, rentalRate, soundCurfew, description } = req.body
  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, message: 'Lawn name is required' })
  }

  if (id) {
    const lawn = mockDb.lawns.find(l => l.id === id)
    if (!lawn) return res.status(404).json({ success: false, message: 'Lawn not found' })
    lawn.name = name.trim()
    if (capacityMin !== undefined) lawn.capacityMin = Number(capacityMin) || 0
    if (capacityMax !== undefined) lawn.capacityMax = Number(capacityMax) || 0
    if (lawnAreaSqft !== undefined) lawn.lawnAreaSqft = Number(lawnAreaSqft) || 0
    if (rentalRate !== undefined) lawn.rentalRate = Number(rentalRate) || 0
    if (soundCurfew !== undefined) lawn.soundCurfew = soundCurfew
    if (description !== undefined) lawn.description = description
    return res.json({ success: true, data: lawn })
  }

  const newLawn = {
    id: `lawn-${Date.now()}`,
    name: name.trim(),
    capacityMin: Number(capacityMin) || 200,
    capacityMax: Number(capacityMax) || 1500,
    lawnAreaSqft: Number(lawnAreaSqft) || 25000,
    rentalRate: Number(rentalRate) || 125000,
    soundCurfew: soundCurfew || '10:00 PM (Surat Police Guidelines)',
    description: description || '',
    hasMandap: true,
    hasDjPowerBackup: true,
    isActive: true
  }
  mockDb.lawns.push(newLawn)
  return res.status(201).json({ success: true, data: newLawn })
}

export const saveCateringPackage = (req, res) => {
  const { id } = req.params
  const { name, pricePerPlate, minPax, tier, highlights } = req.body
  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, message: 'Package name is required' })
  }
  if (!Array.isArray(mockDb.cateringPackages)) mockDb.cateringPackages = []

  if (id) {
    const pkg = mockDb.cateringPackages.find(p => p.id === id)
    if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' })
    pkg.name = name.trim()
    if (pricePerPlate !== undefined) pkg.pricePerPlate = Number(pricePerPlate) || 0
    if (minPax !== undefined) pkg.minPax = Number(minPax) || 50
    if (tier !== undefined) pkg.tier = tier
    if (highlights !== undefined) pkg.highlights = highlights
    return res.json({ success: true, data: pkg })
  }

  const newPkg = {
    id: `pkg-${Date.now()}`,
    name: name.trim(),
    tier: tier || 'Gold',
    pricePerPlate: Number(pricePerPlate) || 650,
    minPax: Number(minPax) || 100,
    highlights: highlights || 'Welcome Drink, 2 Starters, 3 Main Course, Assorted Breads, Dal & Rice, 2 Sweets'
  }
  mockDb.cateringPackages.push(newPkg)
  return res.status(201).json({ success: true, data: newPkg })
}

export const deleteCateringPackage = (req, res) => {
  const { id } = req.params
  const idx = (mockDb.cateringPackages || []).findIndex(p => p.id === id)
  if (idx === -1) return res.status(404).json({ success: false, message: 'Package not found' })
  mockDb.cateringPackages.splice(idx, 1)
  return res.json({ success: true, message: 'Catering package deleted' })
}

export const saveRoomMaster = (req, res) => {
  const { id } = req.params
  const { roomNumber, type, floor, ratePerNight, status } = req.body
  if (!roomNumber || !roomNumber.trim()) {
    return res.status(400).json({ success: false, message: 'Room number is required' })
  }

  if (id) {
    const room = mockDb.rooms.find(r => r.id === id)
    if (!room) return res.status(404).json({ success: false, message: 'Room not found' })
    room.roomNumber = roomNumber.trim()
    if (type !== undefined) room.type = type
    if (floor !== undefined) room.floor = Number(floor) || 1
    if (ratePerNight !== undefined) room.ratePerNight = Number(ratePerNight) || 3500
    if (status !== undefined) room.status = status
    return res.json({ success: true, data: room })
  }

  const newRoom = {
    id: `rm-${Date.now()}`,
    roomNumber: roomNumber.trim(),
    type: type || 'Deluxe Guest Room',
    floor: Number(floor) || 1,
    ratePerNight: Number(ratePerNight) || 3500,
    status: status || 'available',
    guestName: null,
    bookingRef: null
  }
  mockDb.rooms.push(newRoom)
  return res.status(201).json({ success: true, data: newRoom })
}

export const deleteRoomMaster = (req, res) => {
  const { id } = req.params
  const idx = mockDb.rooms.findIndex(r => r.id === id)
  if (idx === -1) return res.status(404).json({ success: false, message: 'Room not found' })
  if (mockDb.rooms[idx].status === 'occupied') {
    return res.status(409).json({ success: false, message: 'Cannot delete an occupied room' })
  }
  mockDb.rooms.splice(idx, 1)
  return res.json({ success: true, message: 'Room deleted' })
}

export const getBusinessSettings = (req, res) => {
  return res.json({ success: true, data: ensureBusinessSettings() })
}

export const updateBusinessSettings = (req, res) => {
  const settings = ensureBusinessSettings()
  const allowed = [
    'businessName',
    'address',
    'gstin',
    'fssai',
    'upiId',
    'upiMerchantName',
    'restaurantCgstPct',
    'restaurantSgstPct',
    'banquetGstPct',
    'roomGstPct',
    'maxCaptainDiscountPct',
    'maxManagerDiscountPct',
    'receiptFooter'
  ]
  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      settings[key] = typeof settings[key] === 'number' ? Number(req.body[key]) || 0 : req.body[key]
    }
  }
  mockDb.auditLogs.unshift({
    id: `aud-${Date.now()}`,
    user: 'Super Admin',
    action: `Updated Business / GST / UPI Settings (${settings.upiId})`,
    module: 'Super Core',
    time: 'Just now',
    ip: req.ip || '127.0.0.1'
  })
  return res.json({ success: true, data: settings })
}

// ==========================================
// 5. RAW MATERIAL SKU MASTER (SUPABASE + MOCKDB)
// ==========================================

const mapSupabaseSku = (row, idx = 0) => ({
  id: row.id,
  skuCode: `SKU-${String(idx + 1).padStart(3, '0')}`,
  itemName: row.item_name,
  category: row.category,
  unit: row.unit,
  currentStock: Number(row.current_stock) || 0,
  minReorder: Number(row.min_reorder_level) || 10,
  unitPrice: Number(row.unit_price) || 0,
  supplier: row.supplier_name || '',
  vendors: row.supplier_name ? [row.supplier_name] : [],
  status: Number(row.current_stock) <= Number(row.min_reorder_level) ? 'low_stock' : 'sufficient',
  source: 'supabase'
})

const ensureSkuDropdownOptions = () => {
  if (!mockDb.skuDropdownOptions) {
    mockDb.skuDropdownOptions = {
      categories: [
        'Dairy & Cheese',
        'Vegetables & Produce',
        'Oils & Spices',
        'Grains & Flours',
        'Dry Fruits & Nuts',
        'Beverages & Syrups',
        'Packaging & Disposables',
        'Cleaning & Housekeeping'
      ],
      units: [
        { value: 'kg', label: 'kg (Kilogram)' },
        { value: 'gm', label: 'gm (Gram)' },
        { value: 'ltr', label: 'ltr (Litre)' },
        { value: 'ml', label: 'ml (Millilitre)' },
        { value: 'pcs', label: 'pcs (Pieces)' },
        { value: 'box', label: 'box (Box)' },
        { value: 'pack', label: 'pack (Packet)' }
      ],
      storageTypes: [
        'Dry Store',
        'Cold Room / Chiller (2-4°C)',
        'Deep Freezer (-18°C)',
        'Fresh Daily'
      ],
      gstRates: [
        { value: 0, label: '0% (Fresh Produce)' },
        { value: 5, label: '5% (Spices / Dairy / Grains)' },
        { value: 12, label: '12% (Processed Foods)' },
        { value: 18, label: '18% (Packaging / Chemicals)' }
      ]
    }
  }
  return mockDb.skuDropdownOptions
}

export const getSkuOptions = async (req, res) => {
  const opts = ensureSkuDropdownOptions()
  let vendors = [...(mockDb.vendors || [])]

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseAdmin()
      const { data: vData, error: vErr } = await supabase.from('vendors').select('*')
      if (!vErr && Array.isArray(vData) && vData.length > 0) {
        vendors = vData.map(v => ({
          id: v.id,
          name: v.vendor_name,
          category: v.category,
          phone: v.phone
        }))
      }
      const { data: optData, error: optErr } = await supabase
        .from('sku_dropdown_options')
        .select('*')
      if (!optErr && Array.isArray(optData)) {
        optData.forEach(row => {
          if (row.option_type === 'categories' && !opts.categories.includes(row.option_label)) {
            opts.categories.push(row.option_label)
          } else if (row.option_type === 'storageTypes' && !opts.storageTypes.includes(row.option_label)) {
            opts.storageTypes.push(row.option_label)
          } else if (row.option_type === 'units' && !opts.units.some(u => u.value === row.option_value)) {
            opts.units.push({ value: row.option_value, label: row.option_label })
          } else if (row.option_type === 'gstRates' && !opts.gstRates.some(g => g.value === Number(row.option_value))) {
            opts.gstRates.push({ value: Number(row.option_value), label: row.option_label })
          }
        })
      }
    } catch {
      // Fallback to local options & vendors
    }
  }

  return res.json({
    success: true,
    data: {
      ...opts,
      vendors: vendors.map(v => ({ id: v.id, name: v.name || v.vendor_name, phone: v.phone || '', category: v.category || 'General' }))
    }
  })
}

export const addSkuOption = async (req, res) => {
  const { optionType, value, label, phone, category } = req.body
  if (!optionType || (!value && !label)) {
    return res.status(400).json({ success: false, message: 'Option type and value are required' })
  }

  const opts = ensureSkuDropdownOptions()
  let supabaseSaved = false

  if (optionType === 'vendors') {
    const vendorName = (label || value || '').trim()
    if (!vendorName) return res.status(400).json({ success: false, message: 'Vendor name is required' })

    const dup = (mockDb.vendors || []).find(v => (v.name || '').toLowerCase() === vendorName.toLowerCase())
    if (dup) {
      return res.json({ success: true, data: dup, supabaseSaved: false })
    }

    let inserted = null
    if (isSupabaseConfigured()) {
      try {
        const supabase = getSupabaseAdmin()
        const { data, error } = await supabase
          .from('vendors')
          .insert({
            vendor_name: vendorName,
            category: category || 'Raw Materials',
            phone: phone?.trim() || 'N/A'
          })
          .select()
          .single()
        if (!error && data) {
          inserted = data
          supabaseSaved = true
        }
      } catch {
        // Fallback locally
      }
    }

    const newVendor = {
      id: inserted?.id || `vnd-${Date.now()}`,
      name: vendorName,
      category: category || 'Raw Materials',
      phone: phone?.trim() || 'N/A'
    }
    if (!Array.isArray(mockDb.vendors)) mockDb.vendors = []
    mockDb.vendors.push(newVendor)
    return res.status(201).json({ success: true, data: newVendor, supabaseSaved })
  }

  const cleanLabel = (label || String(value)).trim()
  const cleanValue = value !== undefined && value !== '' ? value : cleanLabel

  if (optionType === 'categories' && !opts.categories.includes(cleanLabel)) {
    opts.categories.push(cleanLabel)
  } else if (optionType === 'storageTypes' && !opts.storageTypes.includes(cleanLabel)) {
    opts.storageTypes.push(cleanLabel)
  } else if (optionType === 'units' && !opts.units.some(u => u.value.toLowerCase() === String(cleanValue).toLowerCase())) {
    opts.units.push({ value: String(cleanValue).trim(), label: cleanLabel })
  } else if (optionType === 'gstRates' && !opts.gstRates.some(g => g.value === Number(cleanValue))) {
    opts.gstRates.push({ value: Number(cleanValue), label: `${Number(cleanValue)}% (${cleanLabel})` })
  }

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseAdmin()
      const { error } = await supabase
        .from('sku_dropdown_options')
        .insert({
          option_type: optionType,
          option_value: String(cleanValue),
          option_label: cleanLabel
        })
      if (!error) supabaseSaved = true
    } catch {
      // Table optional; local memory updated
    }
  }

  return res.status(201).json({
    success: true,
    data: opts,
    supabaseSaved,
    message: supabaseSaved
      ? `Added "${cleanLabel}" and saved to Supabase!`
      : `Added "${cleanLabel}" to dropdown options!`
  })
}

export const getSkus = async (req, res) => {
  try {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin()
      const { data, error } = await supabase
        .from('inventory_items')
        .select('*')
        .order('created_at', { ascending: false })

      if (!error && Array.isArray(data) && data.length > 0) {
        const mapped = data.map((row, idx) => {
          const local = mockDb.inventory.find(
            i => i.itemName.toLowerCase() === (row.item_name || '').toLowerCase()
          )
          return {
            ...local,
            ...mapSupabaseSku(row, idx),
            skuCode: local?.skuCode || `SKU-${String(idx + 1).padStart(3, '0')}`
          }
        })
        return res.json({ success: true, data: mapped, source: 'supabase' })
      }
    }
    return res.json({ success: true, data: mockDb.inventory, source: 'memory' })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const createSku = async (req, res) => {
  try {
    const {
      itemName,
      category,
      unit,
      currentStock = 0,
      minReorder = 10,
      parMaxLevel = 50,
      unitPrice = 0,
      supplier = '',
      vendors = [],
      purchaseUnit = '',
      conversionFactor = 1,
      gstRate = 5,
      hsnCode = '',
      storageType = 'Dry Store',
      shelfLifeDays = 30
    } = req.body

    if (!itemName || !itemName.trim() || !category || !unit) {
      return res.status(400).json({
        success: false,
        message: 'SKU Name, Category, and Base Unit are required'
      })
    }

    const cleanName = itemName.trim()
    const dup = mockDb.inventory.find(
      i => i.itemName.toLowerCase() === cleanName.toLowerCase()
    )
    if (dup) {
      return res.status(409).json({
        success: false,
        message: `Raw material SKU "${cleanName}" already exists`
      })
    }

    const stockNum = Number(currentStock) || 0
    const reorderNum = Number(minReorder) || 10
    const priceNum = Number(unitPrice) || 0
    const vendorList = Array.isArray(vendors)
      ? [...new Set(vendors.map(v => String(v).trim()).filter(Boolean))]
      : []
    const primaryVendor = supplier?.trim() || vendorList[0] || ''
    if (primaryVendor && !vendorList.includes(primaryVendor)) vendorList.unshift(primaryVendor)

    let nextNum = mockDb.inventory.length + 1
    while (mockDb.inventory.some(i => i.skuCode === `SKU-${String(nextNum).padStart(3, '0')}`)) {
      nextNum++
    }
    const generatedCode = `SKU-${String(nextNum).padStart(3, '0')}`

    let supabaseRow = null
    let supabaseSaved = false

    if (isSupabaseConfigured()) {
      try {
        const supabase = getSupabaseAdmin()
        const { data, error } = await supabase
          .from('inventory_items')
          .insert({
            item_name: cleanName,
            category: category.trim(),
            unit: unit.trim(),
            current_stock: stockNum,
            min_reorder_level: reorderNum,
            unit_price: priceNum,
            supplier_name: primaryVendor || null
          })
          .select()
          .single()

        if (error) {
          const isNetworkErr = /fetch failed|network|ENOTFOUND|ETIMEDOUT/i.test(error.message || '')
          if (!isNetworkErr) {
            return res.status(400).json({
              success: false,
              message: `Supabase error: ${error.message}`
            })
          }
          console.warn('Supabase offline during createSku, falling back to local memory:', error.message)
        } else {
          supabaseRow = data
          supabaseSaved = true
        }
      } catch (netErr) {
        console.warn('Supabase unreachable during createSku:', netErr.message)
      }
    }

    const newSku = {
      id: supabaseRow?.id || `inv-${Date.now()}`,
      skuCode: generatedCode,
      itemName: cleanName,
      category: category.trim(),
      unit: unit.trim(),
      currentStock: stockNum,
      minReorder: reorderNum,
      parMaxLevel: Number(parMaxLevel) || 50,
      unitPrice: priceNum,
      supplier: primaryVendor,
      vendors: vendorList,
      purchaseUnit: purchaseUnit?.trim() || unit.trim(),
      conversionFactor: Number(conversionFactor) || 1,
      gstRate: Number(gstRate) ?? 5,
      hsnCode: hsnCode?.trim() || '',
      storageType,
      shelfLifeDays: Number(shelfLifeDays) || 30,
      status: stockNum <= reorderNum ? 'low_stock' : 'sufficient',
      supabaseSaved
    }

    mockDb.inventory.unshift(newSku)
    mockDb.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      user: 'Super Admin',
      action: `Created Raw Material SKU "${newSku.itemName}" (${newSku.unit})`,
      module: 'Super Core',
      time: 'Just now',
      ip: req.ip || '127.0.0.1'
    })

    return res.status(201).json({
      success: true,
      message: supabaseSaved
        ? `SKU "${cleanName}" saved to Supabase & Inventory!`
        : `SKU "${cleanName}" saved to Inventory!`,
      data: newSku
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const updateSku = async (req, res) => {
  try {
    const { id } = req.params
    const {
      skuCode,
      itemName,
      category,
      unit,
      currentStock,
      minReorder,
      parMaxLevel,
      unitPrice,
      supplier,
      vendors,
      purchaseUnit,
      conversionFactor,
      gstRate,
      hsnCode,
      storageType,
      shelfLifeDays
    } = req.body

    let item = mockDb.inventory.find(i => i.id === id)

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin()
      const updatePayload = {}
      if (itemName !== undefined && itemName.trim()) updatePayload.item_name = itemName.trim()
      if (category !== undefined) updatePayload.category = category.trim()
      if (unit !== undefined) updatePayload.unit = unit.trim()
      if (currentStock !== undefined) updatePayload.current_stock = Number(currentStock) || 0
      if (minReorder !== undefined) updatePayload.min_reorder_level = Number(minReorder) || 0
      if (unitPrice !== undefined) updatePayload.unit_price = Number(unitPrice) || 0
      if (supplier !== undefined) updatePayload.supplier_name = supplier.trim() || null

      const { data, error } = await supabase
        .from('inventory_items')
        .update(updatePayload)
        .eq('id', id)
        .select()
        .maybeSingle()

      if (!error && data && !item) {
        item = mapSupabaseSku(data)
        mockDb.inventory.unshift(item)
      }
    }

    if (!item) {
      return res.status(404).json({ success: false, message: 'SKU not found' })
    }

    if (skuCode !== undefined) item.skuCode = skuCode
    if (itemName !== undefined && itemName.trim()) item.itemName = itemName.trim()
    if (category !== undefined) item.category = category.trim()
    if (unit !== undefined) item.unit = unit.trim()
    if (currentStock !== undefined) item.currentStock = Number(currentStock) || 0
    if (minReorder !== undefined) item.minReorder = Number(minReorder) || 0
    if (parMaxLevel !== undefined) item.parMaxLevel = Number(parMaxLevel) || 50
    if (unitPrice !== undefined) item.unitPrice = Number(unitPrice) || 0
    if (supplier !== undefined) item.supplier = supplier.trim()
    if (Array.isArray(vendors)) {
      item.vendors = [...new Set(vendors.map(v => String(v).trim()).filter(Boolean))]
      if (!item.supplier && item.vendors.length > 0) item.supplier = item.vendors[0]
    }
    if (purchaseUnit !== undefined) item.purchaseUnit = purchaseUnit.trim()
    if (conversionFactor !== undefined) item.conversionFactor = Number(conversionFactor) || 1
    if (gstRate !== undefined) item.gstRate = Number(gstRate) || 0
    if (hsnCode !== undefined) item.hsnCode = hsnCode.trim()
    if (storageType !== undefined) item.storageType = storageType
    if (shelfLifeDays !== undefined) item.shelfLifeDays = Number(shelfLifeDays) || 30
    item.status = item.currentStock <= item.minReorder ? 'low_stock' : 'sufficient'

    return res.json({ success: true, data: item })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const deleteSku = async (req, res) => {
  try {
    const { id } = req.params
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin()
      await supabase.from('inventory_items').delete().eq('id', id)
    }
    const idx = mockDb.inventory.findIndex(i => i.id === id)
    if (idx !== -1) mockDb.inventory.splice(idx, 1)
    return res.json({ success: true, message: 'Raw material SKU deleted' })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

// ==========================================
// 6. FIXED & EVENT ASSETS MASTER (SUPABASE)
// ==========================================

const mapSupabaseAsset = (row) => ({
  id: row.id,
  assetTag: row.asset_tag,
  name: row.asset_name,
  category: row.category,
  quantity: Number(row.total_quantity) || 1,
  location: row.location_zone || 'Main Banquet Store',
  condition: row.condition || 'good',
  purchaseDate: row.purchase_date || '',
  cost: Number(row.purchase_cost) || 0,
  serialNumber: row.serial_number || '',
  modelNumber: row.model_number || '',
  barcode: row.barcode || row.asset_tag,
  vendor: row.vendor_name || '',
  invoiceNumber: row.invoice_number || '',
  warrantyExpiry: row.warranty_expiry || '',
  nextServiceDue: row.next_service_due || '',
  amcAmount: Number(row.amc_amount) || 0,
  amcCycle: row.amc_cycle || 'none',
  photoUrl: row.photo_url || '',
  notes: row.notes || '',
  source: 'supabase'
})

export const getSuperCoreAssets = async (req, res) => {
  try {
    if (isSupabaseConfigured()) {
      try {
        const supabase = getSupabaseAdmin()
        const { data, error } = await supabase
          .from('company_assets')
          .select('*')
          .order('created_at', { ascending: false })

        if (!error && Array.isArray(data) && data.length > 0) {
          return res.json({ success: true, data: data.map(mapSupabaseAsset), source: 'supabase' })
        }
      } catch {
        // Fallback to local memory
      }
    }
    return res.json({ success: true, data: mockDb.assets || [], source: 'memory' })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const createAsset = async (req, res) => {
  try {
    const {
      name,
      category,
      quantity = 1,
      location = 'Main Banquet Store',
      condition = 'good',
      purchaseDate = '',
      cost = 0,
      serialNumber = '',
      modelNumber = '',
      barcode = '',
      vendor = '',
      invoiceNumber = '',
      warrantyExpiry = '',
      nextServiceDue = '',
      amcAmount = 0,
      amcCycle = 'none',
      photoUrl = '',
      notes = ''
    } = req.body

    if (!name || !name.trim() || !category) {
      return res.status(400).json({ success: false, message: 'Asset name and category are required' })
    }

    const cleanName = name.trim()
    let nextNum = (mockDb.assets || []).length + 1
    while ((mockDb.assets || []).some(a => a.assetTag === `AST-${String(nextNum).padStart(3, '0')}`)) {
      nextNum++
    }
    const generatedTag = `AST-${String(nextNum).padStart(3, '0')}`
    const qtyNum = Math.max(1, Number(quantity) || 1)
    const costNum = Number(cost) || 0

    let supabaseRow = null
    let supabaseSaved = false

    if (isSupabaseConfigured()) {
      try {
        const supabase = getSupabaseAdmin()
        const corePayload = {
          asset_tag: generatedTag,
          asset_name: cleanName,
          category: category.trim(),
          total_quantity: qtyNum,
          location_zone: location.trim(),
          condition,
          purchase_date: purchaseDate || null,
          purchase_cost: costNum
        }
        const extendedPayload = {
          ...corePayload,
          serial_number: serialNumber?.trim() || null,
          model_number: modelNumber?.trim() || null,
          barcode: barcode?.trim() || generatedTag,
          vendor_name: vendor?.trim() || null,
          invoice_number: invoiceNumber?.trim() || null,
          warranty_expiry: warrantyExpiry || null,
          next_service_due: nextServiceDue || null,
          amc_amount: Number(amcAmount) || 0,
          amc_cycle: amcCycle || 'none',
          photo_url: photoUrl?.trim() || null,
          notes: notes?.trim() || null
        }

        let { data, error } = await supabase
          .from('company_assets')
          .insert(extendedPayload)
          .select()
          .single()

        if (error && /column|schema cache/i.test(error.message || '')) {
          // Fallback to core schema columns if extended columns aren't migrated yet
          const retry = await supabase
            .from('company_assets')
            .insert(corePayload)
            .select()
            .single()
          data = retry.data
          error = retry.error
        }

        if (error) {
          const isNetErr = /fetch failed|network|ENOTFOUND|ETIMEDOUT/i.test(error.message || '')
          if (!isNetErr) {
            return res.status(400).json({ success: false, message: `Supabase error: ${error.message}` })
          }
          console.warn('Supabase offline during createAsset, saving locally:', error.message)
        } else {
          supabaseRow = data
          supabaseSaved = true
        }
      } catch (netErr) {
        console.warn('Supabase unreachable during createAsset:', netErr.message)
      }
    }

    const newAsset = {
      id: supabaseRow?.id || `ast-${Date.now()}`,
      assetTag: generatedTag,
      name: cleanName,
      category: category.trim(),
      quantity: qtyNum,
      location: location.trim(),
      condition,
      purchaseDate: purchaseDate || '',
      cost: costNum,
      serialNumber: serialNumber?.trim() || '',
      modelNumber: modelNumber?.trim() || '',
      barcode: barcode?.trim() || generatedTag,
      vendor: vendor?.trim() || '',
      invoiceNumber: invoiceNumber?.trim() || '',
      warrantyExpiry: warrantyExpiry || '',
      nextServiceDue: nextServiceDue || '',
      amcAmount: Number(amcAmount) || 0,
      amcCycle: amcCycle || 'none',
      photoUrl: photoUrl?.trim() || '',
      notes: notes?.trim() || '',
      supabaseSaved
    }

    if (!Array.isArray(mockDb.assets)) mockDb.assets = []
    mockDb.assets.unshift(newAsset)
    mockDb.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      user: 'Super Admin',
      action: `Created Asset "${newAsset.name}" (${newAsset.assetTag})`,
      module: 'Super Core',
      time: 'Just now',
      ip: req.ip || '127.0.0.1'
    })

    return res.status(201).json({
      success: true,
      message: supabaseSaved
        ? `Asset "${cleanName}" (${generatedTag}) saved to Supabase!`
        : `Asset "${cleanName}" (${generatedTag}) saved to Asset Register!`,
      data: newAsset
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const updateAsset = async (req, res) => {
  try {
    const { id } = req.params
    const {
      name, category, quantity, location, condition, purchaseDate, cost,
      serialNumber, modelNumber, barcode, vendor, invoiceNumber,
      warrantyExpiry, nextServiceDue, amcAmount, amcCycle, photoUrl, notes
    } = req.body
    let asset = (mockDb.assets || []).find(a => a.id === id)

    if (isSupabaseConfigured()) {
      try {
        const supabase = getSupabaseAdmin()
        const upd = {}
        if (name !== undefined && name.trim()) upd.asset_name = name.trim()
        if (category !== undefined) upd.category = category.trim()
        if (quantity !== undefined) upd.total_quantity = Math.max(1, Number(quantity) || 1)
        if (location !== undefined) upd.location_zone = location.trim()
        if (condition !== undefined) upd.condition = condition
        if (purchaseDate !== undefined) upd.purchase_date = purchaseDate || null
        if (cost !== undefined) upd.purchase_cost = Number(cost) || 0
        if (serialNumber !== undefined) upd.serial_number = serialNumber.trim() || null
        if (modelNumber !== undefined) upd.model_number = modelNumber.trim() || null
        if (barcode !== undefined) upd.barcode = barcode.trim() || null
        if (vendor !== undefined) upd.vendor_name = vendor.trim() || null
        if (invoiceNumber !== undefined) upd.invoice_number = invoiceNumber.trim() || null
        if (warrantyExpiry !== undefined) upd.warranty_expiry = warrantyExpiry || null
        if (nextServiceDue !== undefined) upd.next_service_due = nextServiceDue || null
        if (amcAmount !== undefined) upd.amc_amount = Number(amcAmount) || 0
        if (amcCycle !== undefined) upd.amc_cycle = amcCycle || 'none'
        if (photoUrl !== undefined) upd.photo_url = photoUrl.trim() || null
        if (notes !== undefined) upd.notes = notes.trim() || null

        const { data } = await supabase
          .from('company_assets')
          .update(upd)
          .eq('id', id)
          .select()
          .maybeSingle()

        if (data && !asset) {
          asset = mapSupabaseAsset(data)
          mockDb.assets.unshift(asset)
        }
      } catch {
        // Fallback locally
      }
    }

    if (!asset) return res.status(404).json({ success: false, message: 'Asset not found' })

    if (name !== undefined && name.trim()) asset.name = name.trim()
    if (category !== undefined) asset.category = category.trim()
    if (quantity !== undefined) asset.quantity = Math.max(1, Number(quantity) || 1)
    if (location !== undefined) asset.location = location.trim()
    if (condition !== undefined) asset.condition = condition
    if (purchaseDate !== undefined) asset.purchaseDate = purchaseDate
    if (cost !== undefined) asset.cost = Number(cost) || 0
    if (serialNumber !== undefined) asset.serialNumber = serialNumber.trim()
    if (modelNumber !== undefined) asset.modelNumber = modelNumber.trim()
    if (barcode !== undefined) asset.barcode = barcode.trim()
    if (vendor !== undefined) asset.vendor = vendor.trim()
    if (invoiceNumber !== undefined) asset.invoiceNumber = invoiceNumber.trim()
    if (warrantyExpiry !== undefined) asset.warrantyExpiry = warrantyExpiry
    if (nextServiceDue !== undefined) asset.nextServiceDue = nextServiceDue
    if (amcAmount !== undefined) asset.amcAmount = Number(amcAmount) || 0
    if (amcCycle !== undefined) asset.amcCycle = amcCycle || 'none'
    if (photoUrl !== undefined) asset.photoUrl = photoUrl.trim()
    if (notes !== undefined) asset.notes = notes.trim()

    return res.json({ success: true, data: asset })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

export const deleteAsset = async (req, res) => {
  try {
    const { id } = req.params
    if (isSupabaseConfigured()) {
      try {
        const supabase = getSupabaseAdmin()
        await supabase.from('company_assets').delete().eq('id', id)
      } catch {
        // Ignore offline
      }
    }
    const idx = (mockDb.assets || []).findIndex(a => a.id === id)
    if (idx !== -1) mockDb.assets.splice(idx, 1)
    return res.json({ success: true, message: 'Asset deleted' })
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message })
  }
}

// ==========================================
// 7. OWNER-EDITABLE ASSET WHATSAPP TEMPLATES
// ==========================================

const DEFAULT_ASSET_WA_TEMPLATES = [
  {
    id: 'stopped_functioning',
    label: 'Stopped Functioning (Urgent Technician)',
    badge: 'Urgent Breakdown',
    template: `*URGENT: ASSET STOPPED FUNCTIONING — TECHNICIAN NEEDED*
From: *{{businessName}}*
Asset Tag: *{{assetTag}}*
Equipment: *{{name}}*
Model / Serial: {{modelNumber}} | {{serialNumber}}
Location: {{location}}
AMC Plan: {{amcPlan}}
Issue Notes: {{notes}}
Condition Photo: {{photoUrl}}

This equipment has stopped working and is affecting operations. Please send an urgent technician today and confirm ETA.`
  },
  {
    id: 'damaged_replacement',
    label: 'Broken / Damaged (Replacement Needed)',
    badge: 'Damage / Replace',
    template: `*ASSET DAMAGED / REPLACEMENT REQUEST*
From: *{{businessName}}*
Asset Tag: *{{assetTag}}*
Item: *{{name}}* (Qty: {{quantity}})
Location: {{location}}
Condition: {{condition}}
Damage Details: {{notes}}
Condition Photo: {{photoUrl}}

Please inspect the attached condition photo and arrange for repair or replacement at the earliest.`
  },
  {
    id: 'amc_checkup',
    label: 'Scheduled AMC Preventive Check-Up',
    badge: 'AMC Service',
    template: `*SCHEDULED AMC PREVENTIVE CHECK-UP*
From: *{{businessName}}*
Asset Tag: *{{assetTag}}*
Equipment: *{{name}}*
Model / Serial: {{modelNumber}} | {{serialNumber}}
Location: {{location}}
AMC Plan: {{amcPlan}}
Service Due Date: {{nextServiceDue}}

Please schedule our routine preventive maintenance visit and confirm technician details.`
  },
  {
    id: 'warranty_claim',
    label: 'Under-Warranty Service / Claim',
    badge: 'Warranty Claim',
    template: `*WARRANTY SERVICE / CLAIM REQUEST*
From: *{{businessName}}*
Asset Tag: *{{assetTag}}*
Equipment: *{{name}}*
Model / Serial: {{modelNumber}} | {{serialNumber}}
Invoice No: {{invoiceNumber}}
Warranty Valid Till: {{warrantyExpiry}}
Issue: {{notes}}
Photo: {{photoUrl}}

This unit is under warranty. Kindly arrange inspection & warranty service at zero labor/part cost as per terms.`
  },
  {
    id: 'spare_part',
    label: 'Spare Part / Accessory Order',
    badge: 'Spares Request',
    template: `*SPARE PART / ACCESSORY REQUIREMENT*
From: *{{businessName}}*
Asset Tag: *{{assetTag}}*
Equipment: *{{name}}*
Model / Serial: {{modelNumber}} | {{serialNumber}}
Requirement / Part Notes: {{notes}}
Photo: {{photoUrl}}

Please share availability, price quotation, and delivery timeline for the required spare part.`
  },
  {
    id: 'pickup_return',
    label: 'Workshop Pickup / Return Follow-Up',
    badge: 'Workshop Pickup',
    template: `*WORKSHOP PICKUP / RETURN FOLLOW-UP*
From: *{{businessName}}*
Asset Tag: *{{assetTag}}*
Equipment: *{{name}}*
Location: {{location}}
Notes: {{notes}}

Please confirm pickup timing for workshop repair or share updated return date before our upcoming banquet event.`
  }
]

const ensureWhatsappTemplates = () => {
  if (!Array.isArray(mockDb.assetWhatsappTemplates) || mockDb.assetWhatsappTemplates.length === 0) {
    mockDb.assetWhatsappTemplates = DEFAULT_ASSET_WA_TEMPLATES.map(t => ({ ...t }))
  }
  return mockDb.assetWhatsappTemplates
}

export const getAssetWhatsappTemplates = (req, res) => {
  return res.json({ success: true, data: ensureWhatsappTemplates() })
}

export const updateAssetWhatsappTemplates = (req, res) => {
  const { templates } = req.body
  if (!Array.isArray(templates) || templates.length === 0) {
    return res.status(400).json({ success: false, message: 'Templates array is required' })
  }
  mockDb.assetWhatsappTemplates = templates.map(t => ({
    id: t.id,
    label: t.label,
    badge: t.badge || 'Custom',
    template: t.template || ''
  }))
  mockDb.auditLogs.unshift({
    id: `aud-${Date.now()}`,
    user: 'Super Admin',
    action: 'Updated Asset WhatsApp Situation Templates',
    module: 'Super Core',
    time: 'Just now',
    ip: req.ip || '127.0.0.1'
  })
  return res.json({ success: true, message: 'WhatsApp message templates saved!', data: mockDb.assetWhatsappTemplates })
}
