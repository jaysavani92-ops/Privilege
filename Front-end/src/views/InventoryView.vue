<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Raw Materials & Kitchen Inventory</h2>
        <p class="text-xs text-slate-400">Track dairy, spices, grains, and banquet packaging with low-stock alerts</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs text-rose-400 font-semibold bg-rose-500/10 border border-rose-500/30 px-3 py-1.5 rounded-lg">
          ⚠️ {{ erpStore.lowStockItems.length }} Items Need Restocking
        </span>
      </div>
    </div>

    <!-- Inventory Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Ingredient / Material</th>
              <th class="py-3 px-4">Category</th>
              <th class="py-3 px-4">Current Stock</th>
              <th class="py-3 px-4">Reorder Level</th>
              <th class="py-3 px-4">Supplier</th>
              <th class="py-3 px-4">Status</th>
              <th class="py-3 px-4 text-right">Quick Stock Adjustment</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="item in erpStore.inventory"
              :key="item.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-semibold text-white">
                {{ item.itemName }}
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                {{ item.category }}
              </td>
              <td class="py-3.5 px-4 font-mono font-bold" :class="item.currentStock <= item.minReorder ? 'text-rose-400' : 'text-emerald-400'">
                {{ item.currentStock }} {{ item.unit }}
              </td>
              <td class="py-3.5 px-4 text-slate-400">
                {{ item.minReorder }} {{ item.unit }}
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                {{ item.supplier }}
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
                  :class="item.currentStock <= item.minReorder ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'"
                >
                  {{ item.currentStock <= item.minReorder ? 'Low Stock' : 'Sufficient' }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-right">
                <div class="inline-flex items-center space-x-1">
                  <button
                    @click="adjustStock(item, 5, 'add')"
                    class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-semibold text-[11px]"
                  >
                    +5 {{ item.unit }}
                  </button>
                  <button
                    @click="adjustStock(item, 2, 'consume')"
                    class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-rose-400 font-semibold text-[11px]"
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
import { useErpStore } from '@/stores/erpStore'
import { inventoryApi } from '@/api/inventoryApi'

const erpStore = useErpStore()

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
  }
}
</script>
