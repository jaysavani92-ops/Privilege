<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl font-bold text-white tracking-tight">Super Admin Engine Console</h2>
          <span class="text-xs bg-purple-950 text-purple-300 border border-purple-800 px-2 py-0.5 rounded font-mono">
            Module 18 • Master Controller
          </span>
        </div>
        <p class="text-xs text-slate-400 mt-1">
          Global command console managing entire ERP parameters, audit logs, module toggles, and campus health.
        </p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-lg font-mono flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Engine Online • All 18 Modules Active
        </span>
      </div>
    </div>

    <!-- Master Metric Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <span class="text-xs text-slate-400 font-medium">Grand Banquet Capacity</span>
        <div class="text-xl font-bold text-white mt-1">1,200 Guests</div>
        <span class="text-[11px] text-brand-400">Indoor Central AC</span>
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <span class="text-xs text-slate-400 font-medium">Party Plot Lawn Capacity</span>
        <div class="text-xl font-bold text-white mt-1">2,500 Guests</div>
        <span class="text-[11px] text-emerald-400">45,000 Sq. Ft. Grass</span>
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <span class="text-xs text-slate-400 font-medium">Destination Hotel Rooms</span>
        <div class="text-xl font-bold text-white mt-1">48 Guest Units</div>
        <span class="text-[11px] text-sky-400">Phase 2 Construction</span>
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <span class="text-xs text-slate-400 font-medium">Cloud Integrations</span>
        <div class="text-xl font-bold text-white mt-1">Supabase + R2</div>
        <span class="text-[11px] text-purple-400">Ready for Keys</span>
      </div>
    </div>

    <!-- System Audit Logs -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold text-white">Real-Time System Audit Trail</h3>
        <span class="text-xs text-slate-400">Immutable Security Logs</span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Timestamp</th>
              <th class="py-3 px-4">Operator</th>
              <th class="py-3 px-4">Security Action</th>
              <th class="py-3 px-4">Affected Module</th>
              <th class="py-3 px-4">Station IP</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="log in adminStats.recentAuditLogs || []"
              :key="log.id"
              class="hover:bg-slate-950/40 transition font-mono"
            >
              <td class="py-3.5 px-4 text-slate-400">{{ log.time }}</td>
              <td class="py-3.5 px-4 font-bold text-white">{{ log.user }}</td>
              <td class="py-3.5 px-4 text-brand-300 font-sans">{{ log.action }}</td>
              <td class="py-3.5 px-4 text-purple-400">{{ log.module }}</td>
              <td class="py-3.5 px-4 text-slate-400">{{ log.ip }}</td>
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

const adminStats = ref({})

const loadAdminStats = async () => {
  try {
    const res = await extendedApi.getSuperAdminStats()
    if (res.success) adminStats.value = res.data
  } catch (err) {
    console.error('Failed to load super admin stats:', err)
  }
}

onMounted(() => {
  loadAdminStats()
})
</script>
