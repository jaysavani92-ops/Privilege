<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl font-bold text-white tracking-tight">Housekeeping & Linen Laundry Management</h2>
          <span class="text-xs bg-brand-500/20 text-brand-300 border border-brand-500/40 px-2 py-0.5 rounded font-mono">
            Module 21 • Hygiene & Fabrics
          </span>
        </div>
        <p class="text-xs text-slate-400 mt-1">
          Maintain destination room cleanliness and track 1,200+ chair covers, table skirts, damask napkins, and uniforms.
        </p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-slate-900 border border-slate-800 text-sky-300 px-3 py-1.5 rounded-lg font-mono">
          Partner: Surat Steam Laundry Vesu
        </span>
      </div>
    </div>

    <!-- Linen Stock Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <h3 class="text-sm font-bold text-white">Banquet & Restaurant Linen Tracker</h3>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Linen Item</th>
              <th class="py-3 px-4">Total Inventory</th>
              <th class="py-3 px-4">Clean In House</th>
              <th class="py-3 px-4">At Laundry</th>
              <th class="py-3 px-4">Damaged / Discarded</th>
              <th class="py-3 px-4 text-right">Quick Dispatch</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="lin in linen"
              :key="lin.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-semibold text-white">
                {{ lin.linenName }}
              </td>
              <td class="py-3.5 px-4 font-bold text-slate-200">
                {{ lin.totalStock.toLocaleString('en-IN') }} Pcs
              </td>
              <td class="py-3.5 px-4 font-mono font-bold text-emerald-400">
                {{ lin.cleanInHouse }} Ready
              </td>
              <td class="py-3.5 px-4 font-mono font-bold text-amber-400">
                {{ lin.sentToLaundry }} In Wash
              </td>
              <td class="py-3.5 px-4 font-mono text-rose-400">
                {{ lin.damagedDiscarded }}
              </td>
              <td class="py-3.5 px-4 text-right space-x-1.5">
                <button
                  @click="sendLaundry(lin, 50)"
                  class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 text-[11px] font-semibold"
                >
                  Send 50 to Wash
                </button>
                <button
                  @click="receiveClean(lin, 50)"
                  class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[11px] font-semibold"
                >
                  Receive 50 Clean
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { extendedApi } from '@/api/extendedApi'

const linen = ref([])

const loadLinen = async () => {
  try {
    const res = await extendedApi.getLinen()
    if (res.success) linen.value = res.data
  } catch (err) {
    console.error('Failed to load linen:', err)
  }
}

const sendLaundry = async (item, qty) => {
  await extendedApi.updateLinen(item.id, { sentToLaundry: qty })
  item.cleanInHouse = Math.max(0, item.cleanInHouse - qty)
  item.sentToLaundry += qty
}

const receiveClean = async (item, qty) => {
  await extendedApi.updateLinen(item.id, { receivedClean: qty })
  item.cleanInHouse += qty
  item.sentToLaundry = Math.max(0, item.sentToLaundry - qty)
}

onMounted(() => {
  loadLinen()
})
</script>
