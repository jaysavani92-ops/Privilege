<template>
  <div class="space-y-6">
    <!-- Steel-Navy Hero Command Header -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-start sm:items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center shrink-0">
          <Tv class="w-5 h-5" />
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Kitchen Display System (KDS)</h1>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
              Module 22 • Live Chef Screen
            </span>
          </div>
          <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
            Real-time order line screen for Executive Chef Arvind Maharaj &amp; station line cooks — bumping Ready pings the Captain POS
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <div class="flex items-center bg-white/10 border border-white/15 p-1 rounded-xl">
          <button
            v-for="st in ['All Stations', 'Tandoor & Starters', 'Main Curry', 'Beverages']"
            :key="st"
            @click="activeStation = st"
            class="px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer"
            :class="activeStation === st ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-200 hover:text-white'"
          >
            {{ st }}
          </button>
        </div>
        <button
          @click="loadTickets"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white keep-white text-xs font-semibold transition cursor-pointer"
        >
          <RefreshCw class="w-3.5 h-3.5" />
          <span>Sync</span>
        </button>
      </div>
    </div>

    <!-- KDS Live Tickets Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="ticket in filteredTickets"
        :key="ticket.id"
        class="bg-white border rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm"
        :class="ticket.urgency === 'priority' ? 'border-amber-400 ring-2 ring-amber-500/15' : 'border-slate-200'"
      >
        <!-- Ticket Header -->
        <div class="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2">
              <span class="font-mono font-extrabold text-slate-900 text-sm">{{ ticket.kotNumber }}</span>
              <span
                v-if="ticket.urgency === 'priority'"
                class="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200"
              >
                Rush
              </span>
            </div>
            <p class="text-xs text-amber-700 font-bold mt-0.5">{{ ticket.tableNumber }}</p>
          </div>

          <div class="text-right">
            <span
              class="font-mono font-bold text-xs px-2.5 py-1 rounded-lg border"
              :class="ticket.elapsedMinutes > 10
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200'"
            >
              ⏱️ {{ ticket.elapsedMinutes || 0 }}m
            </span>
            <p class="text-[10px] text-slate-500 mt-1 font-medium">{{ ticket.station || 'Kitchen Line' }}</p>
          </div>
        </div>

        <!-- Ticket Items -->
        <div class="p-4 space-y-2.5 flex-1">
          <div
            v-for="(dish, i) in ticket.items"
            :key="i"
            class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start justify-between gap-2 text-xs"
          >
            <div class="space-y-0.5 min-w-0">
              <div>
                <span class="font-extrabold text-slate-900">{{ dish.qty || dish.quantity }}x</span>
                <span class="text-slate-900 font-semibold ml-1.5">{{ dish.name }}</span>
              </div>
              <p v-if="dish.preference" class="text-[11px] text-amber-700 font-semibold">
                Pref: {{ dish.preference }}
              </p>
              <p v-if="dish.notes" class="text-[10px] text-slate-500 italic">
                Note: {{ dish.notes }}
              </p>
            </div>
            <span
              class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border shrink-0"
              :class="dish.status === 'ready'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'"
            >
              {{ dish.status || 'cooking' }}
            </span>
          </div>
        </div>

        <!-- Action / Bump Ticket -->
        <div class="p-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span class="text-xs text-slate-500">
            Status: <strong class="capitalize text-slate-900">{{ ticket.status }}</strong>
          </span>
          <button
            v-if="ticket.status === 'cooking' || ticket.status === 'pending'"
            @click="markReady(ticket)"
            class="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm transition cursor-pointer"
          >
            Mark Ready &amp; Ping Captain
          </button>
          <span v-else class="text-xs font-bold text-emerald-700 flex items-center gap-1">
            ✓ Ready at Dispatch Pass
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Tv, RefreshCw } from 'lucide-vue-next'
import { extendedApi } from '@/api/extendedApi'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const tickets = ref([])
const activeStation = ref('All Stations')

const loadTickets = async () => {
  try {
    const res = await extendedApi.getKdsTickets()
    if (res.success) tickets.value = res.data
  } catch (err) {
    console.error('Failed to load KDS:', err)
  }
}

const filteredTickets = computed(() => {
  if (activeStation.value === 'All Stations') return tickets.value
  return tickets.value.filter(t => (t.station || '').toLowerCase().includes(activeStation.value.toLowerCase()))
})

const markReady = async (ticket) => {
  await extendedApi.updateKdsStatus(ticket.id, 'ready')
  ticket.status = 'ready'
  ticket.items.forEach(i => { i.status = 'ready' })
  authStore.notify(`KOT ${ticket.kotNumber} (${ticket.tableNumber}) marked READY — Captain notified!`, 'success')
}

onMounted(() => {
  loadTickets()
})
</script>
