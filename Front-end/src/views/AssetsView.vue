<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Fixed & Event Asset Management</h2>
        <p class="text-xs text-slate-400">Track 1,200+ banquet chairs, silver chafing sets, JBL sound systems, and DG sets</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-slate-900 border border-slate-800 text-brand-300 px-3 py-1.5 rounded-lg font-mono">
          Barcode / Tagged Assets
        </span>
      </div>
    </div>

    <!-- Assets Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Asset Tag</th>
              <th class="py-3 px-4">Item Name</th>
              <th class="py-3 px-4">Category</th>
              <th class="py-3 px-4">Quantity</th>
              <th class="py-3 px-4">Stored Location</th>
              <th class="py-3 px-4">Condition</th>
              <th class="py-3 px-4 text-right">Valuation (₹)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="ast in assets"
              :key="ast.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-mono font-bold text-brand-400">
                {{ ast.assetTag }}
              </td>
              <td class="py-3.5 px-4 font-semibold text-white">
                {{ ast.name }}
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                {{ ast.category }}
              </td>
              <td class="py-3.5 px-4 font-bold text-slate-200">
                {{ ast.quantity.toLocaleString('en-IN') }}
              </td>
              <td class="py-3.5 px-4 text-slate-400">
                {{ ast.location }}
              </td>
              <td class="py-3.5 px-4">
                <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  {{ ast.condition }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-right font-mono font-bold text-slate-200">
                ₹{{ ast.cost.toLocaleString('en-IN') }}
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

const assets = ref([])

const loadAssets = async () => {
  try {
    const res = await extendedApi.getAssets()
    if (res.success) assets.value = res.data
  } catch (err) {
    console.error('Failed to load assets:', err)
  }
}

onMounted(() => {
  loadAssets()
})
</script>
