<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl font-bold text-white tracking-tight">Temporary & Casual Labor Management</h2>
          <span class="text-xs bg-brand-500/20 text-brand-300 border border-brand-500/40 px-2 py-0.5 rounded font-mono">
            Module 19 • Event Manpower
          </span>
        </div>
        <p class="text-xs text-slate-400 mt-1">
          Manage event-based stewards, valet drivers, kitchen helpers, and daily muster rolls for 1,200 Pax banquet & lawn weddings.
        </p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-slate-900 border border-slate-800 text-brand-300 px-3 py-1.5 rounded-lg font-mono">
          Total Shift Payout: ₹{{ totalPayout.toLocaleString('en-IN') }}
        </span>
      </div>
    </div>

    <!-- Casual Labor Roster Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Event Date</th>
              <th class="py-3 px-4">Agency / Contractor</th>
              <th class="py-3 px-4">Allocated Venue Zone</th>
              <th class="py-3 px-4">Role & Crew Size</th>
              <th class="py-3 px-4">Shift Timings</th>
              <th class="py-3 px-4">Total Wage (₹)</th>
              <th class="py-3 px-4">Payment</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="r in roster"
              :key="r.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-medium text-white">
                {{ r.eventDate }}
              </td>
              <td class="py-3.5 px-4">
                <div class="font-semibold text-white">{{ r.agencyName }}</div>
                <div class="text-[11px] text-slate-400">Lead: {{ r.supervisor }}</div>
              </td>
              <td class="py-3.5 px-4 text-brand-300 font-medium">
                {{ r.venueZone }}
              </td>
              <td class="py-3.5 px-4">
                <span class="font-bold text-white">{{ r.headcount }} Crew Members</span>
                <div class="text-[11px] text-slate-400">{{ r.roleType }} (₹{{ r.ratePerHead }}/head)</div>
              </td>
              <td class="py-3.5 px-4 text-slate-400 font-mono">
                {{ r.shiftTiming }}
              </td>
              <td class="py-3.5 px-4 font-mono font-bold text-emerald-400 text-sm">
                ₹{{ r.totalWage.toLocaleString('en-IN') }}
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full"
                  :class="r.paymentStatus === 'approved' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'"
                >
                  {{ r.paymentStatus }}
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
import { ref, computed, onMounted } from 'vue'
import { extendedApi } from '@/api/extendedApi'

const roster = ref([])

const loadRoster = async () => {
  try {
    const res = await extendedApi.getCasualLabor()
    if (res.success) roster.value = res.data
  } catch (err) {
    console.error('Failed to load casual labor:', err)
  }
}

const totalPayout = computed(() => {
  return roster.value.reduce((sum, r) => sum + (r.totalWage || 0), 0)
})

onMounted(() => {
  loadRoster()
})
</script>
