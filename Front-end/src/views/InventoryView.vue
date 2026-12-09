<template>
  <div class="space-y-6">
    <!-- Dark Navy Hero Banner (Matches Reference Inventory & Materials 00:09) -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-start sm:items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-400 flex items-center justify-center shrink-0">
          <Boxes class="w-5 h-5" />
        </div>
        <div>
          <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Inventory &amp; Raw Materials</h1>
          <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
            Track dairy, spices, grains, and banquet packaging with live reorder alerts
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <div class="relative flex-1 sm:w-56">
          <Search class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            v-model="search"
            type="text"
            placeholder="Search ingredient or supplier..."
            class="w-full pl-8 pr-3 py-2 rounded-xl text-xs"
          />
        </div>
        <select v-model="categoryFilter" class="px-3 py-2 rounded-xl text-xs">
          <option value="all">All Categories</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
        <button
          @click="erpStore.fetchInitialData()"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white keep-white text-xs font-semibold transition cursor-pointer"
        >
          <RefreshCw class="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>
    </div>

    <!-- 4 Crisp White KPI Summary Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Tracked Items</span>
          <span class="p-2 rounded-xl bg-slate-100 text-slate-700"><Package class="w-4 h-4" /></span>
        </div>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">{{ erpStore.inventory.length }}</div>
        <p class="text-[11px] text-slate-500 mt-1">Across {{ categories.length }} kitchen categories</p>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Sufficient Stock</span>
          <span class="p-2 rounded-xl bg-emerald-50 text-emerald-600"><CheckCircle2 class="w-4 h-4" /></span>
        </div>
        <div class="text-2xl font-extrabold text-emerald-700 mt-2">{{ erpStore.inventory.length - erpStore.lowStockItems.length }}</div>
        <p class="text-[11px] text-slate-500 mt-1">Ready for kitchen &amp; banquet line</p>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Low Stock Warning</span>
          <span class="p-2 rounded-xl bg-rose-50 text-rose-600"><AlertTriangle class="w-4 h-4" /></span>
        </div>
        <div class="text-2xl font-extrabold text-rose-600 mt-2">{{ erpStore.lowStockItems.length }}</div>
        <p class="text-[11px] text-rose-600 font-semibold mt-1">Urgent restock required</p>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Suppliers</span>
          <span class="p-2 rounded-xl bg-amber-50 text-amber-600"><Truck class="w-4 h-4" /></span>
        </div>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">{{ supplierCount }}</div>
        <p class="text-[11px] text-slate-500 mt-1">Verified Surat vendors</p>
      </div>
    </div>

    <!-- Clean White Inventory Table Card -->
    <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
            <tr>
              <th class="py-3.5 px-5">Ingredient / Material</th>
              <th class="py-3.5 px-5">Category</th>
              <th class="py-3.5 px-5">Current Stock</th>
              <th class="py-3.5 px-5">Reorder Level</th>
              <th class="py-3.5 px-5">Supplier</th>
              <th class="py-3.5 px-5">Status</th>
              <th class="py-3.5 px-5 text-right">Quick Stock Adjustment</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr
              v-for="item in filteredInventory"
              :key="item.id"
              class="hover:bg-slate-50/80 transition"
            >
              <td class="py-3.5 px-5 font-bold text-slate-900">
                {{ item.itemName }}
              </td>
              <td class="py-3.5 px-5 text-slate-600">
                {{ item.category }}
              </td>
              <td class="py-3.5 px-5 font-mono font-bold" :class="item.currentStock <= item.minReorder ? 'text-rose-600' : 'text-emerald-700'">
                {{ item.currentStock }} {{ item.unit }}
              </td>
              <td class="py-3.5 px-5 text-slate-500 font-mono">
                {{ item.minReorder }} {{ item.unit }}
              </td>
              <td class="py-3.5 px-5 text-slate-600">
                {{ item.supplier }}
              </td>
              <td class="py-3.5 px-5">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border"
                  :class="item.currentStock <= item.minReorder
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'"
                >
                  {{ item.currentStock <= item.minReorder ? 'Low Stock' : 'Sufficient' }}
                </span>
              </td>
              <td class="py-3.5 px-5 text-right">
                <div class="inline-flex items-center gap-1.5">
                  <button
                    @click="adjustStock(item, 5, 'add')"
                    class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-bold text-[11px] transition cursor-pointer"
                  >
                    +5 {{ item.unit }}
                  </button>
                  <button
                    @click="adjustStock(item, 2, 'consume')"
                    class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-bold text-[11px] transition cursor-pointer"
                  >
                    -2 {{ item.unit }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Boxes, Search, RefreshCw, Package, CheckCircle2, AlertTriangle, Truck } from 'lucide-vue-next'
import { useErpStore } from '@/stores/erpStore'
import { useAuthStore } from '@/stores/authStore'
import { inventoryApi } from '@/api/inventoryApi'

const erpStore = useErpStore()
const authStore = useAuthStore()
const search = ref('')
const categoryFilter = ref('all')

const categories = computed(() => [...new Set(erpStore.inventory.map(i => i.category).filter(Boolean))])
const supplierCount = computed(() => new Set(erpStore.inventory.map(i => i.supplier).filter(Boolean)).size)

const filteredInventory = computed(() => {
  const q = search.value.trim().toLowerCase()
  return erpStore.inventory.filter(item => {
    const matchCat = categoryFilter.value === 'all' || item.category === categoryFilter.value
    const matchQ = !q ||
      item.itemName?.toLowerCase().includes(q) ||
      item.supplier?.toLowerCase().includes(q)
    return matchCat && matchQ
  })
})

const adjustStock = async (item, qty, type) => {
  const res = await inventoryApi.adjustStock(item.id, {
    adjustmentQuantity: qty,
    type,
    reason: type === 'add' ? 'Supplier Restock' : 'Kitchen Consumption'
  })

  if (res.success) {
    const idx = erpStore.inventory.findIndex(i => i.id === item.id)
    if (idx !== -1) {
      erpStore.inventory[idx] = res.data
    }
    authStore.notify(`${item.itemName} stock updated (${type === 'add' ? '+' : '-'}${qty} ${item.unit}).`, 'success', 2000)
  }
}
</script>
