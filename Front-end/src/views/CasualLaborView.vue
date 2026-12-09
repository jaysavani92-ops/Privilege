<template>
  <div class="space-y-6">
    <!-- Dark Navy Hero Header (Matches Reference Workforce Screen 00:11) -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-start sm:items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-400 flex items-center justify-center shrink-0">
          <UserCheck class="w-5 h-5" />
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Workforce &amp; Event Staff</h1>
            <span class="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
              Module 19 • Muster Roll
            </span>
          </div>
          <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
            Event stewards, valet drivers, kitchen helpers &amp; daily wage rosters for 1,200-Pax banquets &amp; lawn events
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2.5">
        <button
          @click="loadRoster"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white keep-white text-xs font-semibold transition cursor-pointer"
        >
          <RefreshCw class="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
        <router-link
          to="/admin-console"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md transition"
        >
          <Zap class="w-3.5 h-3.5" />
          <span>Super Core Engine</span>
        </router-link>
      </div>
    </div>

    <!-- 4 Crisp White KPI Summary Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Crew Headcount</span>
          <span class="p-2 rounded-xl bg-sky-50 text-sky-600"><Users class="w-4 h-4" /></span>
        </div>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">{{ totalHeadcount }}</div>
        <p class="text-[11px] text-slate-500 mt-1">Across {{ roster.length }} scheduled shifts</p>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Agencies</span>
          <span class="p-2 rounded-xl bg-indigo-50 text-indigo-600"><Building2 class="w-4 h-4" /></span>
        </div>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">{{ uniqueAgencies }}</div>
        <p class="text-[11px] text-slate-500 mt-1">Contracted Surat manpower</p>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Approved Shifts</span>
          <span class="p-2 rounded-xl bg-emerald-50 text-emerald-600"><CheckCircle2 class="w-4 h-4" /></span>
        </div>
        <div class="text-2xl font-extrabold text-emerald-700 mt-2">{{ approvedCount }}</div>
        <p class="text-[11px] text-slate-500 mt-1">Verified for payout</p>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Estimated Wage Bill</span>
          <span class="p-2 rounded-xl bg-amber-50 text-amber-600"><IndianRupee class="w-4 h-4" /></span>
        </div>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">₹{{ totalPayout.toLocaleString('en-IN') }}</div>
        <p class="text-[11px] text-slate-500 mt-1">Daily event muster total</p>
      </div>
    </div>

    <!-- Clean White Roster Table Card -->
    <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">Casual Labor &amp; Event Crew Roster</h3>
          <p class="text-[11px] text-slate-500">Attendance logs by agency, zone &amp; shift timing</p>
        </div>
        <span class="text-xs font-bold text-slate-700 bg-white border border-slate-200 px-3 py-1 rounded-xl">
          {{ roster.length }} Entries
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
            <tr>
              <th class="py-3.5 px-5">Event Date</th>
              <th class="py-3.5 px-5">Agency / Contractor</th>
              <th class="py-3.5 px-5">Allocated Venue Zone</th>
              <th class="py-3.5 px-5">Role &amp; Crew Size</th>
              <th class="py-3.5 px-5">Shift Timings</th>
              <th class="py-3.5 px-5">Total Wage (₹)</th>
              <th class="py-3.5 px-5">Payment</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr
              v-for="r in roster"
              :key="r.id"
              class="hover:bg-slate-50/80 transition"
            >
              <td class="py-3.5 px-5 font-semibold text-slate-900">
                {{ r.eventDate }}
              </td>
              <td class="py-3.5 px-5">
                <div class="font-bold text-slate-900">{{ r.agencyName }}</div>
                <div class="text-[11px] text-slate-500">Lead: {{ r.supervisor }}</div>
              </td>
              <td class="py-3.5 px-5 text-amber-700 font-semibold">
                {{ r.venueZone }}
              </td>
              <td class="py-3.5 px-5">
                <span class="font-bold text-slate-900">{{ r.headcount }} Crew Members</span>
                <div class="text-[11px] text-slate-500">{{ r.roleType }} (₹{{ r.ratePerHead }}/head)</div>
              </td>
              <td class="py-3.5 px-5 text-slate-500 font-mono">
                {{ r.shiftTiming }}
              </td>
              <td class="py-3.5 px-5 font-mono font-bold text-emerald-700 text-sm">
                ₹{{ r.totalWage.toLocaleString('en-IN') }}
              </td>
              <td class="py-3.5 px-5">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border"
                  :class="r.paymentStatus === 'approved'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'"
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
import { UserCheck, RefreshCw, Zap, Users, Building2, CheckCircle2, IndianRupee } from 'lucide-vue-next'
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

const totalPayout = computed(() => roster.value.reduce((sum, r) => sum + (r.totalWage || 0), 0))
const totalHeadcount = computed(() => roster.value.reduce((sum, r) => sum + (r.headcount || 0), 0))
const uniqueAgencies = computed(() => new Set(roster.value.map(r => r.agencyName).filter(Boolean)).size)
const approvedCount = computed(() => roster.value.filter(r => r.paymentStatus === 'approved').length)

onMounted(() => {
  loadRoster()
})
</script>
