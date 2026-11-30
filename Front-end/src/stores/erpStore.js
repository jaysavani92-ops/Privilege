import { defineStore } from 'pinia'
import { restaurantApi } from '../api/restaurantApi'
import { banquetApi } from '../api/banquetApi'
import { menuApi } from '../api/menuApi'
import { inventoryApi } from '../api/inventoryApi'

export const useErpStore = defineStore('erp', {
  state: () => ({
    tables: [],
    halls: [],
    cateringPackages: [],
    bookings: [],
    menuItems: [],
    inventory: [],
    loading: false,
    selectedTable: null,
    cart: [],
    systemStatus: {
      supabase: 'Pending Configuration',
      cloudflareR2: 'Pending Configuration'
    }
  }),

  getters: {
    occupiedTablesCount: (state) => state.tables.filter(t => t.status === 'occupied').length,
    availableTablesCount: (state) => state.tables.filter(t => t.status === 'available').length,
    reservedTablesCount: (state) => state.tables.filter(t => t.status === 'reserved').length,
    billedTablesCount: (state) => state.tables.filter(t => t.status === 'billed').length,
    
    todayDineInRevenue: (state) => {
      return state.tables.reduce((acc, t) => acc + (t.orderAmount || 0), 0)
    },

    upcomingBookings: (state) => {
      return state.bookings.filter(b => b.status === 'confirmed' || b.status === 'tentative')
    },

    lowStockItems: (state) => {
      return state.inventory.filter(i => i.currentStock <= i.minReorder)
    },

    cartSubtotal: (state) => {
      return state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    },
    
    cartTaxes: (state) => {
      const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      const cgst = +(subtotal * 0.025).toFixed(2)
      const sgst = +(subtotal * 0.025).toFixed(2)
      return { cgst, sgst, totalTax: cgst + sgst }
    },

    cartGrandTotal: (state) => {
      const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      const tax = subtotal * 0.05
      return Math.round(subtotal + tax)
    }
  },

  actions: {
    async fetchInitialData() {
      this.loading = true
      try {
        const [tablesRes, hallsRes, pkgsRes, bookingsRes, menuRes, invRes] = await Promise.all([
          restaurantApi.getTables(),
          banquetApi.getHalls(),
          banquetApi.getCateringPackages(),
          banquetApi.getBookings(),
          menuApi.getItems(),
          inventoryApi.getItems()
        ])

        if (tablesRes.success) this.tables = tablesRes.data
        if (hallsRes.success) this.halls = hallsRes.data
        if (pkgsRes.success) this.cateringPackages = pkgsRes.data
        if (bookingsRes.success) this.bookings = bookingsRes.data
        if (menuRes.success) this.menuItems = menuRes.data
        if (invRes.success) this.inventory = invRes.data
      } catch (err) {
        console.error('Failed to load initial ERP data:', err)
      } finally {
        this.loading = false
      }
    },

    selectTable(table) {
      this.selectedTable = table
      this.cart = []
    },

    addToCart(item, preference = 'regular') {
      const existing = this.cart.find(i => i.id === item.id && i.preference === preference)
      if (existing) {
        existing.quantity += 1
      } else {
        this.cart.push({
          ...item,
          quantity: 1,
          preference,
          notes: ''
        })
      }
    },

    removeFromCart(index) {
      this.cart.splice(index, 1)
    },

    updateCartItemQty(index, delta) {
      const item = this.cart[index]
      if (!item) return
      item.quantity += delta
      if (item.quantity <= 0) {
        this.cart.splice(index, 1)
      }
    },

    async placeTableOrder(pax = 2, captain = 'Captain') {
      if (!this.selectedTable || this.cart.length === 0) return null
      
      const payload = {
        tableId: this.selectedTable.id,
        items: this.cart,
        pax,
        captain,
        notes: ''
      }

      const res = await restaurantApi.placeOrder(payload)
      if (res.success) {
        const idx = this.tables.findIndex(t => t.id === this.selectedTable.id)
        if (idx !== -1) {
          this.tables[idx] = res.table
          this.selectedTable = res.table
        }
        this.cart = []
        return res.data
      }
      return null
    },

    async markTableBilled(tableId) {
      const res = await restaurantApi.billTable(tableId)
      if (res.success) {
        const idx = this.tables.findIndex(t => t.id === tableId)
        if (idx !== -1) this.tables[idx] = res.table
      }
    },

    async settleAndClearTable(tableId) {
      const res = await restaurantApi.settleTable(tableId)
      if (res.success) {
        const idx = this.tables.findIndex(t => t.id === tableId)
        if (idx !== -1) {
          this.tables[idx] = res.table
          if (this.selectedTable?.id === tableId) {
            this.selectedTable = res.table
          }
        }
      }
    }
  }
})
