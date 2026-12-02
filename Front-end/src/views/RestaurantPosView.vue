<template>
  <div class="space-y-6">
    <!-- Header with Filters & Quick Actions -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Restaurant Dine-In & POS Operations</h2>
        <p class="text-xs text-slate-400">Live floor map, captain order management, KOT generation & billing</p>
      </div>

      <!-- Section Filter Pills & Tablet POS Link -->
      <div class="flex items-center space-x-2">
        <router-link
          to="/pos"
          class="px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow transition hover:scale-105"
          :style="{
            background: 'var(--accent-gradient)',
            color: 'var(--accent-text)'
          }"
        >
          <span>📱 Open Captain Tablet POS &rarr;</span>
        </router-link>

        <div class="flex items-center space-x-1 bg-slate-900 border border-slate-800 p-1 rounded-lg">
          <button
            v-for="sec in sections"
            :key="sec"
            @click="activeSection = sec"
            class="px-3 py-1.5 rounded-md text-xs font-semibold transition"
            :class="activeSection === sec ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'"
          >
            {{ sec }}
          </button>
        </div>
      </div>
    </div>

    <!-- Layout: Table Grid + Order / POS Drawer -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Tables Floor Grid (2 Cols) -->
      <div class="lg:col-span-2 space-y-4">
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <div
            v-for="table in filteredTables"
            :key="table.id"
            @click="selectTable(table)"
            class="relative rounded-xl p-4 border cursor-pointer transition-all hover:scale-[1.02] shadow-sm flex flex-col justify-between"
            :class="[
              erpStore.selectedTable?.id === table.id ? 'ring-2 ring-brand-400' : '',
              table.status === 'available' ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500/50' : '',
              table.status === 'occupied' ? 'bg-amber-950/20 border-amber-800/60 hover:border-amber-500' : '',
              table.status === 'reserved' ? 'bg-sky-950/20 border-sky-800/60 hover:border-sky-500' : '',
              table.status === 'billed' ? 'bg-purple-950/20 border-purple-800/60 hover:border-purple-500' : ''
            ]"
          >
            <!-- Status Badge & Capacity -->
            <div class="flex items-center justify-between">
              <span class="text-sm font-bold text-white">{{ table.tableNumber }}</span>
              <span
                class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
                :class="{
                  'bg-emerald-500/20 text-emerald-400': table.status === 'available',
                  'bg-amber-500/20 text-amber-300': table.status === 'occupied',
                  'bg-sky-500/20 text-sky-400': table.status === 'reserved',
                  'bg-purple-500/20 text-purple-400': table.status === 'billed'
                }"
              >
                {{ table.status }}
              </span>
            </div>

            <!-- Details -->
            <div class="my-3 space-y-1">
              <p class="text-xs text-slate-400">{{ table.section }}</p>
              <div v-if="table.status === 'occupied'" class="text-xs font-semibold text-amber-300">
                ₹{{ table.orderAmount }} • {{ table.pax }} Pax
              </div>
              <div v-else-if="table.status === 'reserved'" class="text-[11px] text-sky-300 truncate">
                {{ table.reservedFor || 'Reserved' }}
              </div>
              <div v-else class="text-xs text-slate-400">
                Capacity: {{ table.capacity }} guests
              </div>
            </div>

            <!-- Captain info -->
            <div class="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
              <span>{{ table.captain || 'Unassigned' }}</span>
              <span class="font-medium text-brand-400">Select &rarr;</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Order & POS Terminal Drawer (1 Col) -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col h-[700px]">
        <div v-if="erpStore.selectedTable" class="flex flex-col h-full">
          <!-- Drawer Header -->
          <div class="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 class="font-bold text-white text-base">
                {{ erpStore.selectedTable.tableNumber }} ({{ erpStore.selectedTable.section }})
              </h3>
              <p class="text-xs text-slate-400">
                Status: <span class="capitalize text-brand-400 font-semibold">{{ erpStore.selectedTable.status }}</span>
              </p>
            </div>
            <div class="flex items-center space-x-2">
              <button
                v-if="erpStore.selectedTable.status === 'occupied'"
                @click="billSelectedTable"
                class="px-2.5 py-1 text-xs font-semibold rounded bg-purple-600 hover:bg-purple-500 text-white"
              >
                Bill Table
              </button>
              <button
                v-if="erpStore.selectedTable.status === 'billed' || erpStore.selectedTable.status === 'occupied'"
                @click="settleSelectedTable"
                class="px-2.5 py-1 text-xs font-semibold rounded bg-emerald-600 hover:bg-emerald-500 text-white"
              >
                Settle & Clear
              </button>
            </div>
          </div>

          <!-- Add Dishes Quick Menu -->
          <div class="py-3 border-b border-slate-800 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Surat Special Items</span>
              <span class="text-[11px] text-brand-400">Click to add to KOT</span>
            </div>
            <div class="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1">
              <button
                v-for="dish in erpStore.menuItems.slice(0, 6)"
                :key="dish.id"
                @click="erpStore.addToCart(dish)"
                class="p-2 rounded bg-slate-950/80 hover:bg-slate-800 border border-slate-800 text-left transition"
              >
                <div class="text-xs font-medium text-white truncate">{{ dish.name }}</div>
                <div class="text-[11px] text-brand-400 font-semibold">₹{{ dish.price }}</div>
              </button>
            </div>
          </div>

          <!-- Current Cart / Order Items -->
          <div class="flex-1 overflow-y-auto py-3 space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
              <span>Current KOT Order</span>
              <span>{{ erpStore.cart.length }} items</span>
            </div>

            <div v-if="erpStore.cart.length === 0" class="text-center py-10 text-xs text-slate-400">
              No items in current order ticket.<br />Click items above to add to table.
            </div>

            <div
              v-for="(item, idx) in erpStore.cart"
              :key="idx"
              class="flex items-center justify-between p-2 rounded-lg bg-slate-950/70 border border-slate-800 text-xs"
            >
              <div class="truncate pr-2">
                <p class="font-medium text-white truncate">{{ item.name }}</p>
                <p class="text-[10px] text-slate-400">₹{{ item.price }} each</p>
              </div>
              <div class="flex items-center space-x-2 shrink-0">
                <button
                  @click="erpStore.updateCartItemQty(idx, -1)"
                  class="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center"
                >
                  -
                </button>
                <span class="font-bold text-white px-1">{{ item.quantity }}</span>
                <button
                  @click="erpStore.updateCartItemQty(idx, 1)"
                  class="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center"
                >
                  +
                </button>
                <button
                  @click="erpStore.removeFromCart(idx)"
                  class="text-rose-400 hover:text-rose-300 ml-1 text-xs"
                >
                  &times;
                </button>
              </div>
            </div>
          </div>

          <!-- Drawer Billing Summary & KOT Submit -->
          <div class="pt-3 border-t border-slate-800 space-y-2 text-xs">
            <div class="flex justify-between text-slate-400">
              <span>Subtotal:</span>
              <span class="text-white font-medium">₹{{ erpStore.cartSubtotal }}</span>
            </div>
            <div class="flex justify-between text-slate-400">
              <span>GST (CGST 2.5% + SGST 2.5%):</span>
              <span class="text-white font-medium">₹{{ erpStore.cartTaxes.totalTax }}</span>
            </div>
            <div class="flex justify-between text-sm font-bold text-white pt-1 border-t border-slate-800">
              <span>Grand Total:</span>
              <span class="text-brand-400">₹{{ erpStore.cartGrandTotal }}</span>
            </div>

            <button
              :disabled="erpStore.cart.length === 0"
              @click="submitOrder"
              class="w-full py-2.5 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-slate-950 font-bold shadow transition disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              Send KOT to Kitchen & Save
            </button>
          </div>
        </div>

        <div v-else class="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
          <Utensils class="w-12 h-12 text-slate-700 mb-3" />
          <p class="text-sm font-semibold text-slate-300">No Table Selected</p>
          <p class="text-xs text-slate-400 mt-1">
            Click any table from the floor layout to manage orders, print KOT, or process billing.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Utensils } from 'lucide-vue-next'
import { useErpStore } from '@/stores/erpStore'

const erpStore = useErpStore()

const sections = ['All Sections', 'AC Dining Hall', 'Family Lounge', 'Terrace Garden']
const activeSection = ref('All Sections')

const filteredTables = computed(() => {
  if (activeSection.value === 'All Sections') return erpStore.tables
  return erpStore.tables.filter(t => t.section.toLowerCase().includes(activeSection.value.toLowerCase()))
})

const selectTable = (table) => {
  erpStore.selectTable(table)
}

const submitOrder = async () => {
  const result = await erpStore.placeTableOrder(4, 'Ramesh Patel')
  if (result) {
    alert(`✅ KOT Order #${result.orderId} sent to Kitchen successfully!`)
  }
}

const billSelectedTable = async () => {
  if (!erpStore.selectedTable) return
  await erpStore.markTableBilled(erpStore.selectedTable.id)
  alert(`Table ${erpStore.selectedTable.tableNumber} status set to Billed.`)
}

const settleSelectedTable = async () => {
  if (!erpStore.selectedTable) return
  await erpStore.settleAndClearTable(erpStore.selectedTable.id)
  alert(`Table ${erpStore.selectedTable.tableNumber} is now vacant and ready for new guests.`)
}
</script>
