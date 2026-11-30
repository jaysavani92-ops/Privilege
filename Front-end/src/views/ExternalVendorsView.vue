<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl font-bold text-white tracking-tight">External Vendors & Gate Passes</h2>
          <span class="text-xs bg-brand-500/20 text-brand-300 border border-brand-500/40 px-2 py-0.5 rounded font-mono">
            Module 20 • Event Contractors
          </span>
        </div>
        <p class="text-xs text-slate-400 mt-1">
          Manage third-party Mandap decorators, line-array DJ sound setups, florist crews, and security gate passes.
        </p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-slate-900 border border-slate-800 text-emerald-300 px-3 py-1.5 rounded-lg font-mono">
          Safety & Curfew Verified
        </span>
      </div>
    </div>

    <!-- Active Gate Passes Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold text-white">Event Staging & Vehicle Gate Passes</h3>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Pass Code</th>
              <th class="py-3 px-4">Vendor Company</th>
              <th class="py-3 px-4">Vehicle & Crew</th>
              <th class="py-3 px-4">Event Date & Entry</th>
              <th class="py-3 px-4">Safety Clearance</th>
              <th class="py-3 px-4">Gate Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="pass in passes"
              :key="pass.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-mono font-bold text-brand-400">
                {{ pass.passCode }}
              </td>
              <td class="py-3.5 px-4 font-semibold text-white">
                {{ pass.vendorName }}
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                <div>{{ pass.vehicleNumber }}</div>
                <div class="text-[11px] text-slate-400">{{ pass.crewCount }} Crew Technicians</div>
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                <div>{{ pass.eventDate }}</div>
                <div class="text-[11px] text-slate-400">{{ pass.entryTime }}</div>
              </td>
              <td class="py-3.5 px-4 text-emerald-400 font-medium text-[11px]">
                🛡️ {{ pass.safetyClearance }}
              </td>
              <td class="py-3.5 px-4">
                <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  {{ pass.status.replace('_', ' ') }}
                </span>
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

const passes = ref([])

const loadPasses = async () => {
  try {
    const res = await extendedApi.getVendorPasses()
    if (res.success) passes.value = res.data
  } catch (err) {
    console.error('Failed to load vendor passes:', err)
  }
}

onMounted(() => {
  loadPasses()
})
</script>
