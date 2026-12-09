import { createRouter, createWebHistory } from 'vue-router'

import DashboardView from '../views/DashboardView.vue'
import LoginView from '../views/LoginView.vue'
import RestaurantPosView from '../views/RestaurantPosView.vue'
import PosOrderTerminalView from '../views/PosOrderTerminalView.vue'
import BanquetBookingView from '../views/BanquetBookingView.vue'
import BanquetCalendarView from '../views/BanquetCalendarView.vue'
import MenuManagementView from '../views/MenuManagementView.vue'
import InventoryView from '../views/InventoryView.vue'
import InvoicesView from '../views/InvoicesView.vue'
import MediaGalleryView from '../views/MediaGalleryView.vue'
import SettingsView from '../views/SettingsView.vue'

// Modules 1-18 Views
import UsersView from '../views/UsersView.vue'
import RecipesView from '../views/RecipesView.vue'
import PurchasesView from '../views/PurchasesView.vue'
import RoomsView from '../views/RoomsView.vue'
import WaitingQueueView from '../views/WaitingQueueView.vue'
import LoyaltyView from '../views/LoyaltyView.vue'
import CampusView from '../views/CampusView.vue'
import InquiriesView from '../views/InquiriesView.vue'
import AccountsView from '../views/AccountsView.vue'
import MaintenanceView from '../views/MaintenanceView.vue'
import PartyPlotLawnView from '../views/PartyPlotLawnView.vue'
import WasteView from '../views/WasteView.vue'
import AssetsView from '../views/AssetsView.vue'
import SuperAdminConsoleView from '../views/SuperAdminConsoleView.vue'

// Recommended Modules 19, 20, 21, 22, 23 Views
import CasualLaborView from '../views/CasualLaborView.vue'
import ExternalVendorsView from '../views/ExternalVendorsView.vue'
import HousekeepingLinenView from '../views/HousekeepingLinenView.vue'
import KitchenDisplaySystemView from '../views/KitchenDisplaySystemView.vue'
import CommunicationGatewayView from '../views/CommunicationGatewayView.vue'

const routes = [
  { path: '/login', name: 'login', component: LoginView, meta: { title: 'Staff Sign In' } },
  { path: '/', name: 'dashboard', component: DashboardView, meta: { title: 'Executive Overview' } },
  
  // Module 17: POS / Order Taking Management
  { path: '/pos', name: 'pos-terminal', component: PosOrderTerminalView, meta: { title: 'POS Food Order Terminal' } },
  { path: '/restaurant', name: 'restaurant-pos', component: RestaurantPosView, meta: { title: 'Floor Layout & Tables' } },

  // Module 22: Kitchen Display System (KDS)
  { path: '/kds', name: 'kds', component: KitchenDisplaySystemView, meta: { title: 'Kitchen Display System (KDS)' } },

  // Module 7: Customers Waiting Management
  { path: '/waiting-queue', name: 'waiting-queue', component: WaitingQueueView, meta: { title: 'Customers Waiting Queue' } },

  // Module 5: Banquet Management
  { path: '/banquet', name: 'banquet-bookings', component: BanquetBookingView, meta: { title: 'Banquet Hall (1,200 Pax)' } },
  { path: '/banquet-calendar', name: 'banquet-calendar', component: BanquetCalendarView, meta: { title: 'Event Slot Calendar' } },

  // Module 13: Open Party Plot Lawn Management
  { path: '/lawn', name: 'party-lawn', component: PartyPlotLawnView, meta: { title: 'Open Party Plot Lawn' } },

  // Module 6: Banquet Room Management (Destination Weddings)
  { path: '/rooms', name: 'banquet-rooms', component: RoomsView, meta: { title: 'Destination Wedding Rooms' } },

  // Module 21: Housekeeping & Linen Laundry Management
  { path: '/housekeeping-linen', name: 'housekeeping-linen', component: HousekeepingLinenView, meta: { title: 'Housekeeping & Linen Laundry' } },

  // Module 19: Casual Labor & Event Staff Management
  { path: '/casual-labor', name: 'casual-labor', component: CasualLaborView, meta: { title: 'Casual Labor & Event Staff' } },

  // Module 20: External Vendor & Contractor Management
  { path: '/external-vendors', name: 'external-vendors', component: ExternalVendorsView, meta: { title: 'External Vendors & Gate Passes' } },

  // Module 9: Campus Management
  { path: '/campus', name: 'campus-management', component: CampusView, meta: { title: 'Campus Zones & Facilities' } },

  // Module 10: Inquiry Management
  { path: '/inquiries', name: 'inquiries-crm', component: InquiriesView, meta: { title: 'Inquiries & Leads CRM' } },

  // Module 14: Menu Management & Module 3: Recipe Management
  { path: '/menu', name: 'menu-management', component: MenuManagementView, meta: { title: 'Menu & Food Catalog' } },
  { path: '/recipes', name: 'recipe-management', component: RecipesView, meta: { title: 'Recipe Management & BOM' } },

  // Module 2: Inventory & Module 4: Purchases
  { path: '/inventory', name: 'inventory', component: InventoryView, meta: { title: 'Raw Material Inventory' } },
  { path: '/purchases', name: 'purchase-management', component: PurchasesView, meta: { title: 'Purchases & Vendors' } },

  // Module 15: Waste Management
  { path: '/waste', name: 'waste-management', component: WasteView, meta: { title: 'Kitchen & Event Waste Logs' } },

  // Module 16: Asset Management
  { path: '/assets', name: 'asset-management', component: AssetsView, meta: { title: 'Fixed & Event Assets' } },

  // Module 12: Maintenance Management
  { path: '/maintenance', name: 'maintenance-management', component: MaintenanceView, meta: { title: 'Maintenance Tickets' } },

  // Module 11: Accounts Management & Billing
  { path: '/accounts', name: 'accounts-ledger', component: AccountsView, meta: { title: 'Accounts & Expense Ledger' } },
  { path: '/invoices', name: 'invoices', component: InvoicesView, meta: { title: 'GST Billing & Invoices' } },

  // Module 8: Royalty Program Management
  { path: '/loyalty', name: 'loyalty-program', component: LoyaltyView, meta: { title: 'Privilege Royalty Program' } },

  // Module 23: WhatsApp & SMS Communication Gateway
  { path: '/communication-gateway', name: 'communication-gateway', component: CommunicationGatewayView, meta: { title: 'WhatsApp & SMS Gateway' } },

  // Module 1: User Management
  { path: '/users', name: 'user-management', component: UsersView, meta: { title: 'User Management & Roles' } },

  // Module 18: Super Admin Engine Console
  { path: '/admin-console', name: 'super-admin-console', component: SuperAdminConsoleView, meta: { title: 'Super Admin Engine Console' } },

  // Cloud Infrastructure
  { path: '/media', name: 'media-gallery', component: MediaGalleryView, meta: { title: 'Cloudflare R2 Media Vault' } },
  { path: '/settings', name: 'settings', component: SettingsView, meta: { title: 'Cloud & Database Settings' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title || 'ERP'} | Prayosha Privilege Surat`
  next()
})

export default router
