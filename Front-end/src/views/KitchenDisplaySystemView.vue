<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl font-bold text-white tracking-tight">Kitchen Display System (KDS)</h2>
          <span class="text-xs bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-mono">
            Module 22 • Live Chef Screen
          </span>
        </div>
        <p class="text-xs text-slate-400 mt-1">
          Real-time order line screen for Executive Chef Arvind Maharaj and station line cooks.
        </p>
      </div>

      <!-- Station Filter Pills -->
      <div class="flex items-center space-x-1.5 bg-slate-900 border border-slate-800 p-1 rounded-lg">
        <button
          v-for="st in ['All Stations', 'Tandoor & Starters', 'Main Curry', 'Beverages']"
          :key="st"
          @click="activeStation = st"
          class="px-3 py-1 rounded text-xs font-semibold transition"
          :class="activeStation === st ? 'bg-brand-500 text-slate-950' : 'text-slate-400 hover:text-white'"
        >
          {{ st }}
        </button>
      </div>
    </div>

    <!-- KDS Live Tickets Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="ticket in filteredTickets"
        :key="ticket.id"
        class="bg-slate-900 border rounded-xl overflow-hidden flex flex-col justify-between"
        :class="{
          'border-amber-500/80 ring-1 ring-amber-500/50': ticket.urgency === 'priority',
          'border-slate-800': ticket.urgency === 'normal'
        }"
      >
        <!-- Ticket Header -->
        <div class="p-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div>
            <div class="flex items-center space-x-2">
              <span class="font-mono font-bold text-white text-sm">{{ ticket.kotNumber }}</span>
              <span
                v-if="ticket.urgency === 'priority'"
                class="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40"
              >
                Rush
              </span>
            </div>
            <p class="text-xs text-brand-300 font-semibold mt-0.5">{{ ticket.tableNumber }}</p>
          </div>

          <!-- Timer Badge -->
          <div class="text-right">
            <span
              class="font-mono font-bold text-xs px-2 py-1 rounded border"
              :class="ticket.elapsedMinutes > 10 ? 'bg-rose-950 text-rose-400 border-rose-800' : 'bg-emerald-950 text-emerald-400 border-emerald-800'"
            >
              ⏱️ {{ ticket.elapsedMinutes }}m elapsed
            </span>
            <p class="text-[10px] text-slate-400 mt-1">{{ ticket.station }}</p>
          </div>
        </div>

        <!-- Ticket Items -->
        <div class="p-4 space-y-2 flex-1">
          <div
            v-for="(dish, i) in ticket.items"
            :key="i"
            class="p-2 rounded bg-slate-950/70 border border-slate-800/80 flex items-center justify-between text-xs"
          >
            <div>
              <span class="font-bold text-white">{{ dish.qty }}x</span>
              <span class="text-slate-200 font-medium ml-2">{{ dish.name }}</span>
              <p class="text-[11px] text-amber-400 font-medium ml-6">Pref: {{ dish.preference }}</p>
            </div>
            <span
              class="text-[10px] font-bold uppercase px-2 py-0.5 rounded"
              :class="dish.status === 'ready' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'"
            >
              {{ dish.status }}
            </span>
          </div>
        </div>

        <!-- Action / Bump Ticket -->
        <div class="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <span class="text-xs text-slate-400">Current Status: <strong class="capitalize text-white">{{ ticket.status }}</strong></span>
          <button
            v-if="ticket.status === 'cooking'"
            @click="markReady(ticket)"
            class="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs shadow transition"
          >
            Mark Ready for Server
          </button>
          <span v-else class="text-xs font-bold text-emerald-400">
            ✓ Ready at Dispatch Counter
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { extendedApi } from '@/api/extendedApi'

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
  return tickets.value.filter(t => t.station.toLowerCase().includes(activeStation.value.toLowerCase()))
})

const markReady = async (ticket) => {
  await extendedApi.updateKdsStatus(ticket.id, 'ready')
  ticket.status = 'ready'
  ticket.items.forEach(i => i.status = 'ready')
}

onMounted(() => {
  loadTickets()
})
</script>
