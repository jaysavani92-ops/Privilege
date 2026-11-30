<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Kitchen & Banquet Waste Audits</h2>
        <p class="text-xs text-slate-400">Monitor food production trim, event leftovers, cost leakages, and organic composting</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-lg">
          🌱 Surat Green Campus Composting
        </span>
      </div>
    </div>

    <!-- Waste Logs Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Date</th>
              <th class="py-3 px-4">Source Center</th>
              <th class="py-3 px-4">Item Audited</th>
              <th class="py-3 px-4">Quantity</th>
              <th class="py-3 px-4">Loss Value (₹)</th>
              <th class="py-3 px-4">Disposal Method</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="log in logs"
              :key="log.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-medium text-white">
                {{ log.date }}
              </td>
              <td class="py-3.5 px-4 font-semibold text-brand-400">
                {{ log.source }}
              </td>
              <td class="py-3.5 px-4 text-slate-200">
                {{ log.itemName }}
              </td>
              <td class="py-3.5 px-4 font-mono font-bold text-rose-400">
                {{ log.quantity }} {{ log.unit }}
              </td>
              <td class="py-3.5 px-4 font-mono text-slate-300">
                ₹{{ log.estimatedCost }}
              </td>
              <td class="py-3.5 px-4 text-emerald-400">
                {{ log.method }}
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

const logs = ref([])

const loadWaste = async () => {
  try {
    const res = await extendedApi.getWasteLogs()
    if (res.success) logs.value = res.data
  } catch (err) {
    console.error('Failed to load waste logs:', err)
  }
}

onMounted(() => {
  loadWaste()
})
</script>
