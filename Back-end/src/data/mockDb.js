// Complete 23-Module In-Memory Data Store for Prayosha Privilege ERP
// Tailored for Surat Restaurant, 1,200-Pax Banquet Hall, Open Party Plot Lawn & Destination Wedding Rooms

export const mockDb = {
  // 1. User Management
  users: [
    { id: 'usr-1', name: 'Devendra Patel', email: 'admin@prayosha.com', role: 'super_admin', phone: '+91 98250 11000', status: 'active', pinCode: '1111', assignedSection: 'All Sections' },
    { id: 'usr-2', name: 'Rajesh Shah', email: 'banquet@prayosha.com', role: 'banquet_manager', phone: '+91 98251 22000', status: 'active', pinCode: '2222', assignedSection: 'Grand Ballroom' },
    { id: 'usr-3', name: 'Nilesh Varma', email: 'lawn@prayosha.com', role: 'lawn_coordinator', phone: '+91 98252 33000', status: 'active', pinCode: '3333', assignedSection: 'Family Lounge' },
    { id: 'usr-4', name: 'Ramesh Patel', email: 'captain@prayosha.com', role: 'restaurant_captain', phone: '+91 98253 44000', status: 'active', pinCode: '1234', assignedSection: 'AC Dining Hall' },
    { id: 'usr-5', name: 'Chef Arvind Maharaj', email: 'kitchen@prayosha.com', role: 'executive_chef', phone: '+91 98254 55000', status: 'active', pinCode: '5566', assignedSection: 'Central Mega-Kitchen' },
    { id: 'usr-6', name: 'Suresh Desai', email: 'suresh.cap@prayosha.com', role: 'restaurant_captain', phone: '+91 98255 77880', status: 'active', pinCode: '7788', assignedSection: 'Terrace Garden' }
  ],

  // 9. Campus Management
  campusZones: [
    { id: 'zone-1', name: 'AC Dining Hall', type: 'restaurant', capacity: 32, areaSqft: 2200, status: 'operational', inCharge: 'Ramesh Patel' },
    { id: 'zone-2', name: 'Family Lounge', type: 'restaurant', capacity: 28, areaSqft: 1400, status: 'operational', inCharge: 'Nilesh Varma' },
    { id: 'zone-3', name: 'Terrace Garden', type: 'restaurant', capacity: 24, areaSqft: 1800, status: 'operational', inCharge: 'Suresh Desai' },
    { id: 'zone-4', name: 'Grand Crystal Banquet Hall', type: 'banquet_hall', capacity: 1200, areaSqft: 14000, status: 'operational', inCharge: 'Rajesh Shah' },
    { id: 'zone-5', name: 'Prayosha Royal Green Lawn (Party Plot)', type: 'party_lawn', capacity: 2500, areaSqft: 45000, status: 'operational', inCharge: 'Nilesh Varma' },
    { id: 'zone-6', name: 'Destination Wedding Guest Rooms (Phase 2)', type: 'hotel_rooms', capacity: 48, areaSqft: 8000, status: 'under_setup', inCharge: 'Rajesh Shah' },
    { id: 'zone-7', name: 'Central Production Mega-Kitchen', type: 'kitchen', capacity: 2000, areaSqft: 3500, status: 'operational', inCharge: 'Chef Arvind' },
    { id: 'zone-8', name: 'Valet & Parking Grounds', type: 'parking', capacity: 450, areaSqft: 20000, status: 'operational', inCharge: 'Security Lead' }
  ],

  // 5. Banquet Hall (Up to 1,200 Pax Capacity)
  halls: [
    {
      id: 'hall-01',
      name: 'The Grand Imperial Ballroom (1,200 Pax)',
      capacityMin: 250,
      capacityMax: 1200,
      floorAreaSqft: 14000,
      sessionRate: 150000,
      description: 'Surat premier pillar-less air-conditioned grand banquet with high ceiling, royal crystal chandeliers, elevated mandap stage, VIP lounges and green rooms.',
      amenities: ['Central HVAC', 'Grand Mandap Stage', 'JBL Line Array Sound', 'Dual LED Video Walls', '4 Green Rooms', 'Valet Parking for 400+ cars'],
      imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
      isActive: true
    },
    {
      id: 'hall-02',
      name: 'The Royal Orchid Hall (350 Pax)',
      capacityMin: 75,
      capacityMax: 350,
      floorAreaSqft: 4500,
      sessionRate: 55000,
      description: 'Sophisticated hall tailored for Ring Ceremonies (Saghai), Sangeet nights, corporate conferences, and family celebrations.',
      amenities: ['Centrally Air Conditioned', 'LED Screen', 'Cordless Mics', 'Attached Buffet Gallery'],
      imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
      isActive: true
    }
  ],

  // 13. Open Party Plot Lawn Management
  lawns: [
    {
      id: 'lawn-01',
      name: 'Prayosha Royal Green Lawn & Party Plot',
      capacityMin: 300,
      capacityMax: 2500,
      lawnAreaSqft: 45000,
      rentalRate: 175000,
      description: 'Manicured lush green party plot with grand welcome foyer, elevated RCC stage, food court canopy, and 100% DG generator backup.',
      hasMandap: true,
      hasDjPowerBackup: true,
      soundCurfew: '10:30 PM (Surat Police Guidelines)',
      features: ['Lush Natural Grass', '3000-Pax Buffet Walkway', 'Gazebo Photo Booths', 'Heavy Vehicle Staging Entry'],
      imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      isActive: true
    }
  ],

  // 6. Banquet Room Management (Destination Wedding Hotel Rooms)
  rooms: [
    { id: 'rm-101', roomNumber: 'Room 101', type: 'Bridal Royal Suite', floor: 1, ratePerNight: 7500, status: 'occupied', guestName: 'Drashti Shah (Bride)', bookingRef: 'PP-BNQ-2601' },
    { id: 'rm-102', roomNumber: 'Room 102', type: 'Groom Luxury Suite', floor: 1, ratePerNight: 7500, status: 'occupied', guestName: 'Harshil Shah (Groom)', bookingRef: 'PP-BNQ-2601' },
    { id: 'rm-103', roomNumber: 'Room 103', type: 'Family Suite (4 Pax)', floor: 1, ratePerNight: 5500, status: 'available', guestName: null, bookingRef: null },
    { id: 'rm-201', roomNumber: 'Room 201', type: 'Deluxe Guest Room', floor: 2, ratePerNight: 3500, status: 'available', guestName: null, bookingRef: null },
    { id: 'rm-202', roomNumber: 'Room 202', type: 'Deluxe Guest Room', floor: 2, ratePerNight: 3500, status: 'cleaning', guestName: null, bookingRef: null },
    { id: 'rm-203', roomNumber: 'Room 203', type: 'Deluxe Guest Room', floor: 2, ratePerNight: 3500, status: 'maintenance', guestName: null, bookingRef: null },
    { id: 'rm-204', roomNumber: 'Room 204', type: 'Deluxe Guest Room', floor: 2, ratePerNight: 3500, status: 'available', guestName: null, bookingRef: null }
  ],

  // 7. Customers Waiting Management (Live Restaurant Queue)
  waitingList: [
    { id: 'wt-1', tokenNumber: 101, customerName: 'Bhaveshbhai Jariwala', phone: '+91 98251 77889', pax: 6, preferredSection: 'AC Dining Hall', waitTimeMinutes: 15, status: 'waiting', createdAt: '12:20 PM' },
    { id: 'wt-2', tokenNumber: 102, customerName: 'Snehal Choksi', phone: '+91 98980 44556', pax: 4, preferredSection: 'Terrace Garden', waitTimeMinutes: 10, status: 'notified', createdAt: '12:25 PM' },
    { id: 'wt-3', tokenNumber: 103, customerName: 'Amit Desai', phone: '+91 94268 99881', pax: 2, preferredSection: 'Any', waitTimeMinutes: 5, status: 'waiting', createdAt: '12:35 PM' }
  ],

  // 8. Royalty / Loyalty Program Management
  loyaltyMembers: [
    { id: 'loy-1', memberCode: 'PP-VIP-1001', name: 'Pareshbhai Kothari', phone: '+91 98250 88991', tier: 'VIP Royal', pointsBalance: 4250, totalSpend: 285000, lastVisit: '2026-11-20', preferredDiet: 'jain', preferredSpice: 'medium' },
    { id: 'loy-2', memberCode: 'PP-GLD-1045', name: 'Dharmesh Mehta', phone: '+91 98795 33221', tier: 'Gold', pointsBalance: 1680, totalSpend: 92000, lastVisit: '2026-11-25', preferredDiet: 'regular', preferredSpice: 'spicy' },
    { id: 'loy-3', memberCode: 'PP-SLV-2102', name: 'Jayshreeben Patel', phone: '+91 94280 66778', tier: 'Silver', pointsBalance: 650, totalSpend: 34500, lastVisit: '2026-11-18', preferredDiet: 'swaminarayan', preferredSpice: 'mild' }
  ],

  // 10. Inquiry Management (Leads & CRM)
  inquiries: [
    {
      id: 'inq-1',
      inquiryCode: 'INQ-26-088',
      customerName: 'Maheshbhai Goti (Diamond Trader)',
      phone: '+91 98250 99112',
      eventType: 'Grand Destination Wedding & Sangeet',
      targetVenue: 'Banquet Hall + Party Plot Lawn + 10 Rooms',
      proposedDate: '2027-01-18',
      expectedPax: 1100,
      budgetEstimate: 1450000,
      status: 'site_visit_scheduled',
      nextFollowUp: '2026-11-29',
      assignedTo: 'Rajesh Shah',
      notes: 'Customer looking for 3-day wedding package with complete outdoor lawn sangeet & indoor reception.'
    },
    {
      id: 'inq-2',
      inquiryCode: 'INQ-26-089',
      customerName: 'Dr. Alkesh Vashi',
      phone: '+91 98980 55443',
      eventType: 'Ring Ceremony (Saghai)',
      targetVenue: 'The Royal Orchid Hall (350 Pax)',
      proposedDate: '2026-12-24',
      expectedPax: 280,
      budgetEstimate: 320000,
      status: 'quoted',
      nextFollowUp: '2026-11-28',
      assignedTo: 'Rajesh Shah',
      notes: 'Quotation shared with Gold Banquet Catering Package.'
    }
  ],

  // 17. Restaurant & POS Tables
  tables: [
    {
      id: 'tbl-01', tableNumber: 'T-01', section: 'AC Dining Hall', capacity: 4, status: 'occupied',
      currentOrderId: 'ord-101', pax: 3, captain: 'Ramesh Patel', orderAmount: 1850,
      guestName: 'Pareshbhai Kothari', guestPhone: '+91 98250 88991',
      seatedAt: new Date(Date.now() - 32 * 60000).toISOString(),
      activeItems: [
        { id: 'menu-04', name: 'Paneer Angara Tikka', price: 360, quantity: 2, preference: 'jain', spiceLevel: 'spicy', portionSplit: '', modifiers: [], notes: '', status: 'fired', kotNumber: 'KOT-8491', course: 'Course 1' },
        { id: 'menu-01', name: 'Surati Sev Khaman Platter', price: 220, quantity: 1, preference: 'regular', spiceLevel: 'medium', portionSplit: '', modifiers: [], notes: '', status: 'fired', kotNumber: 'KOT-8491', course: 'Course 1' },
        { id: 'menu-12', name: 'Butter Garlic Naan', price: 85, quantity: 4, preference: 'regular', spiceLevel: 'medium', portionSplit: '', modifiers: [], notes: '', status: 'fired', kotNumber: 'KOT-8491', course: 'Course 2' }
      ]
    },
    { id: 'tbl-02', tableNumber: 'T-02', section: 'AC Dining Hall', capacity: 2, status: 'available', currentOrderId: null, pax: 0, captain: null, orderAmount: 0, activeItems: [] },
    { id: 'tbl-03', tableNumber: 'T-03', section: 'AC Dining Hall', capacity: 4, status: 'available', currentOrderId: null, pax: 0, captain: null, orderAmount: 0, activeItems: [] },
    {
      id: 'tbl-04', tableNumber: 'T-04', section: 'AC Dining Hall', capacity: 6, status: 'billed',
      currentOrderId: 'ord-104', pax: 5, captain: 'Sanjay Shah', orderAmount: 3420,
      guestName: 'Dharmesh Mehta', guestPhone: '+91 98795 33221',
      seatedAt: new Date(Date.now() - 58 * 60000).toISOString(),
      activeItems: [
        { id: 'menu-07', name: 'Prayosha Special Kaju Curry', price: 420, quantity: 3, preference: 'jain', spiceLevel: 'medium', portionSplit: '', modifiers: [], notes: '', status: 'fired', kotNumber: 'KOT-8480', course: 'Course 2' },
        { id: 'menu-08', name: 'Paneer Butter Masala', price: 380, quantity: 2, preference: 'regular', spiceLevel: 'medium', portionSplit: '', modifiers: [], notes: '', status: 'fired', kotNumber: 'KOT-8480', course: 'Course 2' }
      ]
    },
    { id: 'tbl-05', tableNumber: 'T-05', section: 'AC Dining Hall', capacity: 4, status: 'reserved', currentOrderId: null, pax: 4, captain: 'Jayesh', orderAmount: 0, reservedFor: 'Pooja Desai (08:30 PM)', activeItems: [] },
    { id: 'tbl-06', tableNumber: 'T-06', section: 'AC Dining Hall', capacity: 8, status: 'available', currentOrderId: null, pax: 0, captain: null, orderAmount: 0, activeItems: [] },
    {
      id: 'tbl-07', tableNumber: 'T-07', section: 'Family Lounge', capacity: 6, status: 'occupied',
      currentOrderId: 'ord-107', pax: 6, captain: 'Nilesh Varma', orderAmount: 4100,
      guestName: 'Kothari Family', guestPhone: '',
      seatedAt: new Date(Date.now() - 45 * 60000).toISOString(),
      activeItems: [
        { id: 'menu-07', name: 'Prayosha Special Kaju Curry', price: 420, quantity: 2, preference: 'jain', spiceLevel: 'medium', portionSplit: '', modifiers: [], notes: '', status: 'fired', kotNumber: 'KOT-8492', course: 'Course 2' },
        { id: 'menu-08', name: 'Paneer Butter Masala', price: 380, quantity: 2, preference: 'regular', spiceLevel: 'medium', portionSplit: '', modifiers: [], notes: '', status: 'fired', kotNumber: 'KOT-8492', course: 'Course 2' }
      ]
    },
    { id: 'tbl-08', tableNumber: 'T-08', section: 'Family Lounge', capacity: 8, status: 'available', currentOrderId: null, pax: 0, captain: null, orderAmount: 0, activeItems: [] },
    { id: 'tbl-11', tableNumber: 'T-11', section: 'Terrace Garden', capacity: 4, status: 'available', currentOrderId: null, pax: 0, captain: null, orderAmount: 0, activeItems: [] },
    {
      id: 'tbl-12', tableNumber: 'T-12', section: 'Terrace Garden', capacity: 4, status: 'occupied',
      currentOrderId: 'ord-112', pax: 2, captain: 'Vikram', orderAmount: 1250,
      guestName: 'Walk-In Terrace Guest', guestPhone: '',
      seatedAt: new Date(Date.now() - 18 * 60000).toISOString(),
      activeItems: [
        { id: 'soup-01', name: 'Manchow Soup with Crispy Noodles', price: 170, quantity: 2, preference: 'regular', spiceLevel: 'spicy', portionSplit: '1/2 (One by Two)', modifiers: [], notes: '', status: 'fired', kotNumber: 'KOT-8494', course: 'Course 1' }
      ]
    }
  ],
  takeawayOrders: [],

  // 3. Recipe Management (BOM)
  recipes: [
    {
      id: 'rcp-1',
      dishName: 'Paneer Angara Tikka',
      menuItemId: 'menu-02',
      portionSize: '8 Pieces / Sizzler Platter',
      yieldPax: 2,
      prepTimeMinutes: 20,
      costPerPortion: 125.50,
      sellingPrice: 360.00,
      profitMargin: '65.1%',
      ingredients: [
        { name: 'Amul Malai Paneer', quantity: 0.25, unit: 'kg', unitCost: 360, cost: 90.00 },
        { name: 'Hung Curd', quantity: 0.08, unit: 'kg', unitCost: 120, cost: 9.60 },
        { name: 'Mathania Red Chili Paste', quantity: 0.03, unit: 'kg', unitCost: 240, cost: 7.20 },
        { name: 'Pure Desi Ghee', quantity: 0.02, unit: 'kg', unitCost: 680, cost: 13.60 },
        { name: 'Capsicum & Onion Salad', quantity: 0.05, unit: 'kg', unitCost: 40, cost: 2.00 }
      ]
    },
    {
      id: 'rcp-2',
      dishName: 'Surati Undhiyu & Puri',
      menuItemId: 'menu-05',
      portionSize: '1 Handi (350 gm) + 4 Puris',
      yieldPax: 2,
      prepTimeMinutes: 35,
      costPerPortion: 110.00,
      sellingPrice: 340.00,
      profitMargin: '67.6%',
      ingredients: [
        { name: 'Surti Papdi & Vaal', quantity: 0.15, unit: 'kg', unitCost: 140, cost: 21.00 },
        { name: 'Ratalu (Purple Yam)', quantity: 0.10, unit: 'kg', unitCost: 80, cost: 8.00 },
        { name: 'Methi Muthia', quantity: 0.10, unit: 'kg', unitCost: 180, cost: 18.00 },
        { name: 'Pure Desi Cow Ghee / Groundnut Oil', quantity: 0.06, unit: 'ltr', unitCost: 380, cost: 22.80 }
      ]
    }
  ],

  // 4. Purchase Management & Vendors
  vendors: [
    { id: 'ven-1', name: 'Sumul Dairy Cooperative Surat', category: 'Dairy & Milk', contact: 'Mahendra Patel', phone: '+91 261 242222', gstin: '24AAACT1234K1Z2', status: 'approved' },
    { id: 'ven-2', name: 'Surat APMC Grain & Spice Wholesalers', category: 'Grains & Spices', contact: 'Kantilal Shah', phone: '+91 261 289901', gstin: '24ABBPA4321L1Z9', status: 'approved' },
    { id: 'ven-3', name: 'Royal Mandap & Floral Decorators', category: 'Event Decor & Sound', contact: 'Deepak Decorator', phone: '+91 98251 66554', gstin: '24ACDPE9876M1Z1', status: 'approved' }
  ],

  purchaseOrders: [
    {
      id: 'po-1',
      poNumber: 'PO-2026-041',
      vendorName: 'Sumul Dairy Cooperative Surat',
      expectedDate: '2026-11-28',
      totalAmount: 38400,
      status: 'received',
      items: [
        { itemName: 'Amul Malai Paneer', qty: 60, unit: 'kg', rate: 360 },
        { itemName: 'Full Cream Milk', qty: 150, unit: 'ltr', rate: 64 },
        { itemName: 'Sumul Pure Desi Ghee', qty: 25, unit: 'kg', rate: 680 }
      ]
    }
  ],

  // 2. Inventory Management
  inventory: [
    { id: 'inv-01', itemName: 'Amul Malai Paneer', category: 'Dairy & Cheese', currentStock: 45, unit: 'kg', minReorder: 15, unitPrice: 360, status: 'sufficient', supplier: 'Sumul / Amul Surat' },
    { id: 'inv-02', itemName: 'Pure Desi Cow Ghee', category: 'Oils & Spices', currentStock: 35, unit: 'kg', minReorder: 10, unitPrice: 680, status: 'sufficient', supplier: 'Sumul Dairy Surat' },
    { id: 'inv-03', itemName: 'Basmati Rice (Royal 1121)', category: 'Grains & Flours', currentStock: 180, unit: 'kg', minReorder: 50, unitPrice: 115, status: 'sufficient', supplier: 'Surat APMC Grain Market' },
    { id: 'inv-04', itemName: 'Full Cream Milk', category: 'Dairy & Cheese', currentStock: 8, unit: 'ltr', minReorder: 20, unitPrice: 64, status: 'low_stock', supplier: 'Sumul Daily Supply' },
    { id: 'inv-05', itemName: 'Cashew Nuts (Kaju W320)', category: 'Oils & Spices', currentStock: 4.5, unit: 'kg', minReorder: 8, unitPrice: 850, status: 'low_stock', supplier: 'Bhagwati Dry Fruits Surat' },
    { id: 'inv-06', itemName: 'Green Peas (Frozen)', category: 'Vegetables', currentStock: 28, unit: 'kg', minReorder: 10, unitPrice: 120, status: 'sufficient', supplier: 'Fresh Coldstore Vesu' },
    { id: 'inv-07', itemName: 'Bio-degradable Banquet Plates', category: 'Packaging', currentStock: 1400, unit: 'pcs', minReorder: 400, unitPrice: 6.5, status: 'sufficient', supplier: 'EcoPack Solutions Surat' }
  ],

  // Invoices & Billing
  invoices: [
    { id: 'inv-101', invoiceNumber: 'INV/2026/0148', type: 'restaurant', referenceTitle: 'Table T-01 (AC Dining Hall)', customerName: 'Rajesh Shah', subtotal: 1762, cgst: 44.05, sgst: 44.05, total: 1850, paymentMode: 'UPI / QR', status: 'paid', date: '2026-11-26' },
    { id: 'inv-102', invoiceNumber: 'INV/2026/0149', type: 'restaurant', referenceTitle: 'Table T-07 (Family Lounge)', customerName: 'Dinesh Patel', subtotal: 3904, cgst: 97.60, sgst: 97.60, total: 4100, paymentMode: 'Credit / Debit Card', status: 'paid', date: '2026-11-26' }
  ],

  // 11. Accounts Management
  accountsLedger: [
    { id: 'acc-1', voucherNumber: 'VCH-26-081', type: 'income', category: 'Banquet Advance', amount: 150000, mode: 'Bank Transfer / RTGS', ref: 'PP-BNQ-2601 (Harshil Shah Reception)', date: '2026-11-15' },
    { id: 'acc-2', voucherNumber: 'VCH-26-082', type: 'income', category: 'Restaurant POS Sales', amount: 48500, mode: 'UPI & Cash Drawer', ref: 'Lunch Shift Nov 26', date: '2026-11-26' },
    { id: 'acc-3', voucherNumber: 'VCH-26-083', type: 'expense', category: 'Vendor Raw Material', amount: 38400, mode: 'Cheque / NEFT', ref: 'PO-2026-041 (Sumul Dairy)', date: '2026-11-27' },
    { id: 'acc-4', voucherNumber: 'VCH-26-084', type: 'expense', category: 'DGVCL Commercial Power', amount: 42000, mode: 'Auto Debit', ref: 'Campus Electricity Bill Oct-Nov', date: '2026-11-25' }
  ],

  // 12. Maintenance Management
  maintenanceTickets: [
    { id: 'mnt-1', ticketNumber: 'TKT-26-014', zone: 'Grand Imperial Banquet', issue: 'Chiller Unit AC-3 cooling coil service', priority: 'high', status: 'in_progress', technician: 'CoolAir Surat', cost: 4500 },
    { id: 'mnt-2', ticketNumber: 'TKT-26-015', zone: 'Party Plot Lawn', issue: 'High-mast LED floodlight replacement (Pole 4)', priority: 'medium', status: 'resolved', technician: 'In-house Electrician', cost: 1800 }
  ],

  // 15. Waste Management
  wasteLogs: [
    { id: 'wst-1', date: '2026-11-26', source: 'Mega-Kitchen Prep', itemName: 'Vegetable Trimmings & Peels', quantity: 18.5, unit: 'kg', estimatedCost: 450, method: 'Organic Bio-Compost Bed' },
    { id: 'wst-2', date: '2026-11-25', source: 'Restaurant Dine-In', itemName: 'Cooked Gravy Leftover Audit', quantity: 3.2, unit: 'kg', estimatedCost: 380, method: 'Safe Disposal Logged' }
  ],

  // 16. Asset Management
  assets: [
    { id: 'ast-1', assetTag: 'AST-CHR-1200', name: 'Golden Chiavari Banquet Chairs', category: 'Banquet Furniture', quantity: 1200, location: 'Grand Ballroom & Lawn Store', condition: 'excellent', cost: 1800000 },
    { id: 'ast-2', assetTag: 'AST-CHF-150', name: 'Heavy Brass & Stainless Steel Chafing Dishes', category: 'Catering Equipment', quantity: 90, location: 'Catering Pantry', condition: 'good', cost: 450000 },
    { id: 'ast-3', assetTag: 'AST-SND-01', name: 'JBL VRX Line Array Sound & Wireless Mic Console', category: 'AV & Acoustics', quantity: 1, location: 'Grand Ballroom Tech Desk', condition: 'excellent', cost: 850000 },
    { id: 'ast-4', assetTag: 'AST-GEN-01', name: '250 KVA Silent Soundproof Diesel Generator', category: 'Campus Utility', quantity: 2, location: 'Power House Yard', condition: 'excellent', cost: 2200000 }
  ],

  // 18. Super Admin Console
  auditLogs: [
    { id: 'aud-1', time: '2026-11-27 12:15', user: 'Devendra Patel', action: 'Update Banquet Base Session Rate', module: 'Banquet Management', ip: '192.168.1.10' },
    { id: 'aud-2', time: '2026-11-27 11:30', user: 'Rajesh Shah', action: 'Create Booking PP-BNQ-2601', module: 'Banquet Bookings', ip: '192.168.1.25' }
  ],

  // 14. Menu Items
  menuItems: [
    { id: 'soup-01', name: 'Manchow Soup with Crispy Noodles', category: 'Soups & Shurba', price: 170, weight: '300 ml', prepTime: 10, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: false, description: 'Spicy Indo-Chinese dark soup packed with finely chopped veggies, garlic, and served with fried noodles.', isAvailable: true },
    { id: 'soup-02', name: 'Sweet Corn Veg Soup', category: 'Soups & Shurba', price: 150, weight: '300 ml', prepTime: 10, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: true, description: 'Velvety comforting soup loaded with sweet American corn kernels and finely diced seasonal vegetables.', isAvailable: true },
    { id: 'soup-03', name: 'Hot & Sour Vegetable Soup', category: 'Soups & Shurba', price: 160, weight: '300 ml', prepTime: 10, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: true, description: 'Tangy and peppery soup loaded with mushrooms, bamboo shoots, shredded cabbage and tofu.', isAvailable: true },
    { id: 'soup-04', name: 'Cream of Tomato Soup with Herb Croutons', category: 'Soups & Shurba', price: 160, weight: '300 ml', prepTime: 10, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: true, description: 'Rich roasted ripe tomato soup finished with fresh cream and golden toasted bread croutons.', isAvailable: true },
    { id: 'menu-01', name: 'Surati Sev Khaman Platter', category: 'Surati Starters & Farsan', price: 220, weight: '250 g', prepTime: 12, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: true, description: 'Velvety tempered gram flour savoury steamed cake topped with fresh coriander and nylon sev.', isAvailable: true },
    { id: 'menu-02', name: 'Surati Locho with Butter & Chutney', category: 'Surati Starters & Farsan', price: 180, weight: '250 g', prepTime: 10, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: false, description: 'Steaming hot Surat street delicacy served with special locho masala, melted Amul butter and spicy green chutney.', isAvailable: true },
    { id: 'menu-03', name: 'Amiri Khaman Special', category: 'Surati Starters & Farsan', price: 200, weight: '250 g', prepTime: 12, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: true, description: 'Crumbled khaman tossed with garlic, mustard seeds, pomegranate seeds and grated coconut.', isAvailable: true },
    { id: 'menu-04', name: 'Paneer Angara Tikka', category: 'Tandoor & Starters', price: 360, weight: '280 g (8 Pcs)', prepTime: 18, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: true, description: 'Charcoal-smoked cottage cheese cubes marinated in spicy Mathania chili marinade and roasted bell peppers.', isAvailable: true },
    { id: 'menu-05', name: 'Malai Paneer Tikka (Mughlai)', category: 'Tandoor & Starters', price: 380, weight: '280 g (8 Pcs)', prepTime: 18, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: true, description: 'Delicate cream and cashew-crusted soft paneer skewers cooked in charcoal tandoor.', isAvailable: true },
    { id: 'menu-06', name: 'Tandoori Stuffed Mushroom', category: 'Tandoor & Starters', price: 340, weight: '240 g (8 Pcs)', prepTime: 16, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: false, description: 'Plump button mushrooms stuffed with spiced cheese and spinach, chargrilled to perfection.', isAvailable: true },
    { id: 'menu-07', name: 'Prayosha Special Kaju Curry', category: 'Paneer Specialties', price: 420, weight: '350 g', prepTime: 18, kitchenStation: 'Main Curry', dietary: 'veg', isJain: true, description: 'Whole roasted cashews cooked in a luscious rich brown gravy enriched with mawa and spices.', isAvailable: true },
    { id: 'menu-08', name: 'Paneer Butter Masala', category: 'Paneer Specialties', price: 380, weight: '350 g', prepTime: 15, kitchenStation: 'Main Curry', dietary: 'veg', isJain: true, description: 'Velvety tomato and cashew makhani gravy enriched with fresh butter and paneer.', isAvailable: true },
    { id: 'menu-09', name: 'Paneer Toofani Handi', category: 'Paneer Specialties', price: 390, weight: '350 g', prepTime: 16, kitchenStation: 'Main Curry', dietary: 'veg', isJain: false, description: 'Fiery cottage cheese preparation with cracked coriander, bell peppers and onion tomato gravy.', isAvailable: true },
    { id: 'menu-10', name: 'Surati Undhiyu & Puri (Heritage)', category: 'Gujarati Kathiyawadi Heritage', price: 340, weight: '400 g + 5 Puris', prepTime: 15, kitchenStation: 'Main Curry', dietary: 'veg', isJain: false, description: 'Traditional slow-cooked Surati winter delicacy with purple yam, muthia, and surti papdi.', isAvailable: true },
    { id: 'menu-11', name: 'Ringan no Oro with Bajra Rotla & Desi Ghee', category: 'Gujarati Kathiyawadi Heritage', price: 320, weight: '350 g + 2 Rotlas', prepTime: 16, kitchenStation: 'Main Curry', dietary: 'veg', isJain: false, description: 'Smoky fire-roasted eggplant mash served with hot clay-baked pearl millet flatbread and pure cow ghee.', isAvailable: true },
    { id: 'menu-12', name: 'Butter Garlic Naan', category: 'Breads & Rice', price: 85, weight: '1 Pc (130 g)', prepTime: 8, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: false, description: 'Clay oven leavened flatbread brushed with crushed garlic butter and coriander.', isAvailable: true },
    { id: 'menu-13', name: 'Tandoori Butter Roti (3 Pcs)', category: 'Breads & Rice', price: 75, weight: '3 Pcs (180 g)', prepTime: 8, kitchenStation: 'Tandoor & Starters', dietary: 'veg', isJain: true, description: 'Whole wheat tandoori rotis brushed with fresh butter.', isAvailable: true },
    { id: 'menu-14', name: 'Surati Ghari with Kesar Rabdi', category: 'Desserts & Mithai', price: 240, weight: '220 g', prepTime: 8, kitchenStation: 'Desserts & Mithai', dietary: 'veg', isJain: true, description: 'World-famous Surat sweet made with rich mawa and pure desi ghee served with thick rabdi.', isAvailable: true },
    { id: 'menu-15', name: 'Angoor Basundi Bowl', category: 'Desserts & Mithai', price: 210, dietary: 'veg', isJain: true, description: 'Slow-condensed whole milk flavored with green cardamom, saffron threads and mini chenna dumplings.', isAvailable: true },
    { id: 'menu-16', name: 'Surati Masala Rajwadi Chaas', category: 'Beverages & Mocktails', price: 60, dietary: 'veg', isJain: true, description: 'Chilled Surat churned buttermilk infused with roasted cumin, rock salt, mint and ginger.', isAvailable: true }
  ],

  // Catering Packages (Per Plate)
  cateringPackages: [
    { id: 'pkg-01', name: 'Silver Surati Celebration', packageName: 'Silver Surati Celebration', tier: 'Silver', pricePerPlate: 550, perPlatePrice: 550, minPax: 100, highlights: 'Welcome Drink, 2 Starters, 2 Sabzi, Dal Tadka, Jeera Rice, Assorted Roti/Naan, 1 Sweet' },
    { id: 'pkg-02', name: 'Gold Royal Gujarati & Punjabi', packageName: 'Gold Royal Gujarati & Punjabi', tier: 'Gold', pricePerPlate: 750, perPlatePrice: 750, minPax: 150, highlights: '2 Mocktails, 3 Live Starters, 3 Main Course (incl. Paneer & Kaju), Surati Farsan, 2 Desserts' },
    { id: 'pkg-03', name: 'Diamond Destination Wedding Feast', packageName: 'Diamond Destination Wedding Feast', tier: 'Diamond', pricePerPlate: 1050, perPlatePrice: 1050, minPax: 250, highlights: 'Live Chaat Street, 4 Starters, 4 Gourmet Mains, Live Jalebi-Rabdi & Ghari Counter, Ice Cream Bar' }
  ],

  // Bookings
  bookings: [
    {
      id: 'bk-2026-001',
      bookingCode: 'PP-BNQ-2601',
      venueType: 'Banquet Hall (1,200 Pax) + 2 Rooms',
      hallName: 'The Grand Imperial Ballroom (1,200 Pax)',
      eventType: 'Grand Wedding Reception',
      eventDate: '2026-12-05',
      slot: 'evening_dinner',
      slotDisplay: 'Evening (06:30 PM - 11:30 PM)',
      customerName: 'Harshil & Drashti Shah',
      customerPhone: '+91 98251 44520',
      expectedPax: 650,
      perPlateRate: 850,
      grandTotal: 725000,
      advanceReceived: 300000,
      balanceDue: 425000,
      status: 'confirmed'
    }
  ],

  // ==========================================
  // MODULE 19: CASUAL LABOR & EVENT STAFF
  // ==========================================
  casualLaborRoster: [
    {
      id: 'clr-1',
      eventDate: '2026-12-05',
      bookingRef: 'PP-BNQ-2601 (Harshil Shah Reception - 650 Pax)',
      agencyName: 'Surat Royal Event Manpower Agency',
      venueZone: 'The Grand Imperial Ballroom (1,200 Pax)',
      roleType: 'Banquet Service Stewards & Waiters',
      headcount: 55,
      ratePerHead: 750,
      shiftTiming: '04:00 PM - 12:30 AM',
      totalWage: 41250,
      paymentStatus: 'approved',
      supervisor: 'Chetan Parmar (Agency Lead)'
    },
    {
      id: 'clr-2',
      eventDate: '2026-12-05',
      bookingRef: 'PP-BNQ-2601',
      agencyName: 'Surat Apex Security & Valet Force',
      venueZone: 'Valet Grounds & Entrance Gate 1',
      roleType: 'Valet Drivers & Traffic Guides',
      headcount: 14,
      ratePerHead: 850,
      shiftTiming: '05:30 PM - 01:00 AM',
      totalWage: 11900,
      paymentStatus: 'pending',
      supervisor: 'Vikram Singh'
    },
    {
      id: 'clr-3',
      eventDate: '2026-12-04',
      bookingRef: 'PP-LWN-2602 (Party Plot Lawn Sangeet - 1,100 Pax)',
      agencyName: 'Surat Royal Event Manpower Agency',
      venueZone: 'Prayosha Royal Green Lawn',
      roleType: 'Live Counter Helpers & Dish Stewards',
      headcount: 70,
      ratePerHead: 750,
      shiftTiming: '03:30 PM - 01:00 AM',
      totalWage: 52500,
      paymentStatus: 'pending',
      supervisor: 'Chetan Parmar'
    }
  ],

  // ==========================================
  // MODULE 20: EXTERNAL VENDORS & CONTRACTORS
  // ==========================================
  externalEventVendors: [
    {
      id: 'ext-ven-1',
      vendorCode: 'VND-DCR-01',
      name: 'Utsav Mandap & Royal Decorators Surat',
      category: 'Mandap, Stage & Floral Decor',
      contactPerson: 'Manoj Decorator',
      phone: '+91 98251 77119',
      clearanceStatus: 'approved',
      activePasses: 1
    },
    {
      id: 'ext-ven-2',
      vendorCode: 'VND-SND-02',
      name: 'Surat Pro Audio, Trussing & LED Wall',
      category: 'JBL Sound, Moving Heads & Video Wall',
      contactPerson: 'Sanjay Sound',
      phone: '+91 98980 66221',
      clearanceStatus: 'approved',
      activePasses: 1
    },
    {
      id: 'ext-ven-3',
      vendorCode: 'VND-PYR-03',
      name: 'Sparkle Safe Cold Fireworks & SFX',
      category: 'Pyrotechnics & Low Smoke Clouds',
      contactPerson: 'Dinesh Pyro',
      phone: '+91 94268 44332',
      clearanceStatus: 'approved',
      activePasses: 0
    }
  ],

  vendorEntryPasses: [
    {
      id: 'vps-1',
      passCode: 'GATE-PASS-2601',
      vendorName: 'Utsav Mandap & Royal Decorators Surat',
      eventDate: '2026-12-05',
      eventRef: 'PP-BNQ-2601',
      vehicleNumber: 'GJ-05-BX-4420 (Tata Eicher)',
      crewCount: 16,
      entryTime: '08:00 AM (Setup Day)',
      safetyClearance: 'Pass Approved (Fire Extinguisher & Truss Load Checked)',
      status: 'gate_cleared'
    },
    {
      id: 'vps-2',
      passCode: 'GATE-PASS-2602',
      vendorName: 'Surat Pro Audio, Trussing & LED Wall',
      eventDate: '2026-12-05',
      eventRef: 'PP-BNQ-2601',
      vehicleNumber: 'GJ-05-CC-9912 (Canter)',
      crewCount: 6,
      entryTime: '11:30 AM',
      safetyClearance: '10:30 PM Sound Curfew Undertaking Signed',
      status: 'gate_cleared'
    }
  ],

  // ==========================================
  // MODULE 21: HOUSEKEEPING & LINEN LAUNDRY
  // ==========================================
  housekeepingLogs: [
    {
      id: 'hk-1',
      roomNumber: 'Room 101',
      type: 'Bridal Royal Suite',
      attendant: 'Sunita Sharma',
      cleaningType: 'Deep Clean & VIP Bridal Setup',
      status: 'completed',
      inspectedBy: 'Housekeeping Lead Rita',
      lastCleaned: 'Today 11:30 AM'
    },
    {
      id: 'hk-2',
      roomNumber: 'Room 202',
      type: 'Deluxe Guest Room',
      attendant: 'Kavita Solanki',
      cleaningType: 'Post-Checkout Sanitization',
      status: 'in_progress',
      inspectedBy: 'Pending Inspection',
      lastCleaned: 'In Progress'
    }
  ],

  linenLaundryTracker: [
    {
      id: 'lin-1',
      linenName: 'Golden Chiavari Chair Covers & Ties',
      totalStock: 1400,
      cleanInHouse: 1150,
      sentToLaundry: 250,
      damagedDiscarded: 12,
      laundryVendor: 'Surat Steam Laundry Vesu',
      lastSentDate: '2026-11-26'
    },
    {
      id: 'lin-2',
      linenName: 'Round Banquet Table Damask Covers (White)',
      totalStock: 160,
      cleanInHouse: 135,
      sentToLaundry: 25,
      damagedDiscarded: 2,
      laundryVendor: 'Surat Steam Laundry Vesu',
      lastSentDate: '2026-11-26'
    },
    {
      id: 'lin-3',
      linenName: 'Satin Cloth Napkins (Gold & Maroon)',
      totalStock: 1500,
      cleanInHouse: 1200,
      sentToLaundry: 300,
      damagedDiscarded: 18,
      laundryVendor: 'Surat Steam Laundry Vesu',
      lastSentDate: '2026-11-26'
    }
  ],

  // ==========================================
  // MODULE 22: KITCHEN DISPLAY SYSTEM (KDS)
  // ==========================================
  kdsTickets: [
    {
      id: 'kds-101',
      kotNumber: 'KOT-8491',
      tableNumber: 'Table T-01',
      station: 'Tandoor & Starters',
      urgency: 'normal',
      elapsedMinutes: 6,
      status: 'cooking',
      items: [
        { name: 'Paneer Angara Tikka', qty: 2, preference: 'Jain Spicy', status: 'cooking' },
        { name: 'Surati Sev Khaman Platter', qty: 1, preference: 'Regular', status: 'ready' }
      ]
    },
    {
      id: 'kds-102',
      kotNumber: 'KOT-8492',
      tableNumber: 'Table T-07 (Family Lounge)',
      station: 'Main Curry & Kadhi Handi',
      urgency: 'priority',
      elapsedMinutes: 14,
      status: 'cooking',
      items: [
        { name: 'Prayosha Special Kaju Curry', qty: 2, preference: 'Jain Sweet-Medium', status: 'cooking' },
        { name: 'Paneer Butter Masala', qty: 1, preference: 'Regular', status: 'cooking' },
        { name: 'Dal Makhani Slow Simmered', qty: 1, preference: 'Regular', status: 'ready' }
      ]
    },
    {
      id: 'kds-103',
      kotNumber: 'KOT-8493',
      tableNumber: 'Room 101 (Bridal Suite)',
      station: 'Beverages & Mocktail Bar',
      urgency: 'normal',
      elapsedMinutes: 3,
      status: 'ready',
      items: [
        { name: 'Blue Lagoon & Fresh Mint Cooler', qty: 3, preference: 'Chilled', status: 'ready' },
        { name: 'Dry Fruit Mastani Mocktail', qty: 2, preference: 'Extra Dryfruit', status: 'ready' }
      ]
    }
  ],

  // ==========================================
  // MODULE 23: WHATSAPP & SMS GATEWAY
  // ==========================================
  communicationLogs: [
    {
      id: 'msg-1',
      channel: 'WhatsApp',
      recipientName: 'Harshil Shah',
      recipientPhone: '+91 98251 44520',
      templateName: 'Banquet Booking Advance Receipt',
      previewText: 'Namaste Harshilbhai! Thank you for choosing Prayosha Privilege Surat for your Grand Wedding Reception on 05-Dec-2026. Advance received: ₹3,00,000. View contract: https://media.prayoshaprivilege.com/contracts/PP-BNQ-2601.pdf',
      status: 'delivered',
      time: '2026-11-27 11:45 AM'
    },
    {
      id: 'msg-2',
      channel: 'WhatsApp',
      recipientName: 'Bhaveshbhai Jariwala',
      recipientPhone: '+91 98251 77889',
      templateName: 'Restaurant Table Ready Alert',
      previewText: 'Hello Bhaveshbhai! Your table (Token #101, 6 Pax) is now READY at Prayosha Privilege AC Dining Hall. Please proceed to the host desk within 5 minutes.',
      status: 'delivered',
      time: '2026-11-27 12:28 PM'
    },
    {
      id: 'msg-3',
      channel: 'SMS',
      recipientName: 'Jignesh Patel',
      recipientPhone: '+91 98795 62100',
      templateName: 'Digital GST Bill Receipt',
      previewText: 'Prayosha Privilege Surat: Thank you for dining with us! Your Bill #INV/2026/0143 for ₹3,420 is generated. View & download PDF: https://media.prayoshaprivilege.com/bills/INV-0143.pdf',
      status: 'delivered',
      time: '2026-11-27 12:10 PM'
    }
  ],

  // Media Assets Catalog
  media: [
    {
      id: 'med-01',
      fileName: 'crystal-ballroom-stage.jpg',
      key: 'halls/crystal-ballroom-stage.jpg',
      category: 'hall_showcase',
      fileSize: '2.4 MB',
      publicUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
      uploadedAt: '2026-11-10T09:00:00Z',
      description: 'The Grand Imperial Ballroom stage setup'
    },
    {
      id: 'med-02',
      fileName: 'royal-green-lawn-night.jpg',
      key: 'lawns/royal-green-lawn-night.jpg',
      category: 'hall_showcase',
      fileSize: '3.1 MB',
      publicUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      uploadedAt: '2026-11-14T20:10:00Z',
      description: 'Party Plot Lawn evening lighting'
    },
    {
      id: 'med-03',
      fileName: 'paneer-angara-special.jpg',
      key: 'menu/paneer-angara-special.jpg',
      category: 'dish_photo',
      fileSize: '1.1 MB',
      publicUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80',
      uploadedAt: '2026-11-18T11:20:00Z',
      description: 'Paneer Angara Tikka signature sizzler presentation'
    }
  ]
}
