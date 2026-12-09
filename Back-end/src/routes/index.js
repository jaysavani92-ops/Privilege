import { Router } from 'express'
import multer from 'multer'

import * as restaurant from '../controllers/restaurantController.js'
import * as banquet from '../controllers/banquetController.js'
import * as menu from '../controllers/menuController.js'
import * as inventory from '../controllers/inventoryController.js'
import * as billing from '../controllers/billingController.js'
import * as media from '../controllers/mediaController.js'
import * as userController from '../controllers/userController.js'
import * as extended from '../controllers/extendedModulesController.js'
import { isSupabaseConfigured } from '../config/supabase.js'
import { isR2Configured } from '../config/r2.js'

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 }
})

const router = Router()

// Health check
router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    appName: 'Prayosha Privilege ERP & POS Suite',
    location: 'Surat, Gujarat',
    campusScale: 'Restaurant + 1,200 Pax Banquet + Party Plot Lawn + Destination Rooms',
    activeModules: 23,
    services: {
      supabase: isSupabaseConfigured() ? 'Connected' : 'Pending Configuration (Simulated In-Memory)',
      cloudflareR2: isR2Configured() ? 'Connected' : 'Pending Configuration (Simulated In-Memory)'
    },
    timestamp: new Date().toISOString()
  })
})

// Module 1: User Management (Staff & RBAC)
router.get('/users/roles', userController.getRoles)
router.post('/users/verify-pin', userController.verifyPin)
router.get('/users', userController.getUsers)
router.get('/users/:id', userController.getUserById)
router.post('/users', userController.createUser)
router.put('/users/:id', userController.updateUser)
router.delete('/users/:id', userController.deleteUser)

// Module 2: Inventory Management
router.get('/inventory/items', inventory.getInventoryItems)
router.post('/inventory/items/:id/adjust', inventory.adjustStock)

// Module 3: Recipe Management (BOM)
router.get('/recipes', extended.getRecipes)

// Module 4: Purchase Management & Vendors
router.get('/vendors', extended.getVendors)
router.get('/purchases', extended.getPurchaseOrders)
router.post('/purchases', extended.createPurchaseOrder)

// Module 5: Banquet Management (1,200 Pax Grand Hall)
router.get('/banquet/halls', banquet.getHalls)
router.get('/banquet/packages', banquet.getCateringPackages)
router.get('/banquet/bookings', banquet.getBookings)
router.get('/banquet/bookings/:id', banquet.getBookingById)
router.post('/banquet/bookings', banquet.createBooking)
router.patch('/banquet/bookings/:id/status', banquet.updateBookingStatus)

// Module 6: Banquet Room Management (Destination Wedding Hotel Rooms)
router.get('/rooms', extended.getRooms)
router.patch('/rooms/:id/status', extended.updateRoomStatus)

// Module 7: Customers Waiting Management (Live Queue)
router.get('/waiting-queue', extended.getWaitingList)
router.post('/waiting-queue', extended.addWaitingCustomer)
router.patch('/waiting-queue/:id/status', extended.updateWaitStatus)

// Module 8: Royalty Program Management
router.get('/loyalty', extended.getLoyaltyMembers)
router.post('/loyalty/:id/points', extended.addLoyaltyPoints)

// Module 9: Campus Management (Zones & Map)
router.get('/campus', extended.getCampusZones)

// Module 10: Inquiry Management (Leads & CRM)
router.get('/inquiries', extended.getInquiries)
router.post('/inquiries', extended.createInquiry)

// Module 11: Accounts Management
router.get('/accounts/ledger', extended.getAccountsLedger)

// Module 12: Maintenance Management
router.get('/maintenance', extended.getMaintenanceTickets)
router.post('/maintenance', extended.createMaintenanceTicket)

// Module 13: Open Party Plot Lawn Management
router.get('/lawns', extended.getLawns)

// Module 14: Menu Management
router.get('/menu/items', menu.getMenuItems)
router.post('/menu/items', menu.createMenuItem)
router.patch('/menu/items/:id/toggle-availability', menu.toggleItemAvailability)

// Module 15: Waste Management
router.get('/waste', extended.getWasteLogs)
router.post('/waste', extended.addWasteLog)

// Module 16: Asset Management
router.get('/assets', extended.getAssets)

// Module 17: POS / Restaurant Order Taking Management
router.get('/restaurant/tables', restaurant.getTables)
router.patch('/restaurant/tables/:id/status', restaurant.updateTableStatus)
router.patch('/restaurant/tables/:id/guest', restaurant.attachGuestToTable)
router.post('/restaurant/tables/:id/seat-waiting', restaurant.seatFromWaiting)
router.post('/restaurant/tables/:id/fire-held', restaurant.fireHeldItems)
router.post('/restaurant/tables/:id/void-item', restaurant.voidOrderItem)
router.post('/restaurant/orders', restaurant.createOrUpdateOrder)
router.post('/restaurant/tables/transfer', restaurant.transferTable)
router.post('/restaurant/tables/merge', restaurant.mergeTables)
router.post('/restaurant/tables/:id/bill', restaurant.billTable)
router.post('/restaurant/tables/:id/settle', restaurant.settleTable)

// Module 18: Super Admin Engine Console
router.get('/admin/console', extended.getSuperAdminStats)

// Module 19: Casual Labor & Event Staff Management
router.get('/casual-labor', extended.getCasualLaborRoster)
router.post('/casual-labor', extended.addCasualLabor)

// Module 20: External Vendors & Contractor Passes
router.get('/external-vendors', extended.getExternalVendors)
router.get('/vendor-passes', extended.getVendorEntryPasses)
router.post('/vendor-passes', extended.createVendorEntryPass)

// Module 21: Housekeeping & Linen Laundry
router.get('/housekeeping', extended.getHousekeepingLogs)
router.get('/linen', extended.getLinenTracker)
router.patch('/linen/:id', extended.updateLinenCount)

// Module 22: Kitchen Display System (KDS)
router.get('/kds/tickets', extended.getKdsTickets)
router.patch('/kds/tickets/:id/status', extended.updateKdsTicketStatus)

// Module 23: WhatsApp & SMS Communication Gateway
router.get('/communication/logs', extended.getCommunicationLogs)
router.post('/communication/send', extended.sendCommunicationMessage)

// Billing & GST Invoices
router.get('/billing/invoices', billing.getInvoices)
router.post('/billing/invoices', billing.createInvoice)

// Cloudflare R2 Media Storage
router.get('/media', media.getMediaList)
router.post('/media/presigned-url', media.getUploadPresignedUrl)
router.post('/media/upload', upload.single('file'), media.directUpload)
router.delete('/media/:id', media.deleteMedia)

export default router
