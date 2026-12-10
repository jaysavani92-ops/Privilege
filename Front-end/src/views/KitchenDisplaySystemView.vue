<template>
  <div class="space-y-6">
    <!-- Steel-Navy Hero Command Header -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 space-y-4">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="flex items-start sm:items-center gap-4">
          <div class="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center shrink-0">
            <Tv class="w-5 h-5" />
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Kitchen Display System (KDS)</h1>
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                Live Auto-Sync (5s)
              </span>
            </div>
            <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
              Tap individual dishes to mark Ready, or bump full KOT tickets • Portion splits &amp; exclusions highlighted
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            @click="soundEnabled = !soundEnabled"
            class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer"
            :class="soundEnabled
              ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
              : 'bg-white/10 border-white/15 text-slate-300'"
          >
            <Volume2 v-if="soundEnabled" class="w-3.5 h-3.5" />
            <VolumeX v-else class="w-3.5 h-3.5" />
            <span>{{ soundEnabled ? 'Chime ON' : 'Muted' }}</span>
          </button>

          <button
            @click="loadTickets(false)"
            class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white keep-white text-xs font-semibold transition cursor-pointer"
          >
            <RefreshCw class="w-3.5 h-3.5" :class="{ 'animate-spin': syncing }" />
            <span>Sync</span>
          </button>
        </div>
      </div>

      <!-- Station & Queue Filter Bar -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div class="flex flex-wrap items-center gap-1.5 bg-white/10 border border-white/15 p-1 rounded-xl">
          <button
            v-for="st in stations"
            :key="st"
            @click="activeStation = st"
            class="px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer"
            :class="activeStation === st ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-200 hover:text-white'"
          >
            {{ st }}
          </button>
        </div>

        <div class="flex items-center gap-1.5 bg-white/10 border border-white/15 p-1 rounded-xl text-xs font-bold">
          <button
            v-for="tab in statusTabs"
            :key="tab.id"
            @click="statusFilter = tab.id"
            class="px-3 py-1.5 rounded-lg transition cursor-pointer"
            :class="statusFilter === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-200 hover:text-white'"
          >
            {{ tab.label }} ({{ tab.count }})
          </button>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredTickets.length === 0" class="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
      <ChefHat class="w-10 h-10 text-slate-300 mx-auto mb-2" />
      <p class="text-sm font-extrabold text-slate-700">No {{ statusFilter }} KOT tickets in {{ activeStation }}</p>
      <p class="text-xs text-slate-500 mt-1">New KOTs fired from Captain Tablet POS will appear automatically with an audio chime.</p>
    </div>

    <!-- KDS Live Tickets Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="ticket in filteredTickets"
        :key="ticket.id"
        class="bg-white border rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm transition"
        :class="ticket.urgency === 'priority' ? 'border-amber-400 ring-2 ring-amber-500/20' : 'border-slate-200'"
      >
        <!-- Ticket Header -->
        <div class="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2">
              <span class="font-mono font-extrabold text-slate-900 text-sm">{{ ticket.kotNumber }}</span>
              <span
                v-if="ticket.urgency === 'priority'"
                class="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 animate-pulse"
              >
                🔥 Rush
              </span>
            </div>
            <p class="text-xs text-amber-700 font-bold mt-0.5">
              {{ ticket.tableNumber }} <span v-if="ticket.captain" class="text-slate-400 font-normal">• {{ ticket.captain }}</span>
            </p>
          </div>

          <div class="text-right">
            <span
              class="font-mono font-bold text-xs px-2.5 py-1 rounded-lg border inline-block"
              :class="getElapsedMins(ticket) >= 18
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : getElapsedMins(ticket) >= 10
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'"
            >
              ⏱️ {{ formatTimer(ticket) }}
            </span>
            <p class="text-[10px] text-slate-500 mt-1 font-medium">{{ ticket.station || 'Kitchen Line' }}</p>
          </div>
        </div>

        <!-- Ticket Items (Tap individual dish to toggle ready!) -->
        <div class="p-4 space-y-2.5 flex-1">
          <div
            v-for="(dish, i) in ticket.items"
            :key="i"
            @click="toggleDishReady(ticket, i)"
            class="p-3 rounded-xl border flex items-start justify-between gap-2 text-xs transition cursor-pointer select-none"
            :class="dish.status === 'ready' || dish.status === 'served'
              ? 'bg-emerald-50/70 border-emerald-200 opacity-75'
              : 'bg-slate-50 border-slate-200/80 hover:border-amber-400'"
          >
            <div class="space-y-1 min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="font-extrabold text-slate-900 text-sm">{{ dish.qty || dish.quantity }}×</span>
                <span
                  class="text-slate-900 font-bold"
                  :class="{ 'line-through text-slate-500': dish.status === 'ready' || dish.status === 'served' }"
                >
                  {{ dish.name }}
                </span>
              </div>

              <!-- Highlighted Portion Split & Modifiers -->
              <div class="flex flex-wrap gap-1">
                <span
                  v-if="dish.portionSplit"
                  class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-extrabold text-[10px] border border-amber-300"
                >
                  🥣 {{ dish.portionSplit }}
                </span>
                <span
                  v-if="dish.preference && dish.preference !== 'Regular'"
                  class="px-2 py-0.5 rounded-md bg-rose-50 text-rose-800 font-bold text-[10px] border border-rose-200"
                >
                  {{ dish.preference }}
                </span>
              </div>

              <p v-if="dish.notes" class="text-[11px] text-slate-600 italic">
                Note: {{ dish.notes }}
              </p>
            </div>

            <span
              class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border shrink-0"
              :class="dish.status === 'ready' || dish.status === 'served'
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                : 'bg-amber-50 text-amber-700 border-amber-200'"
            >
              {{ dish.status || 'cooking' }}
            </span>
          </div>
        </div>

        <!-- Action / Bump Ticket -->
        <div class="p-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2">
          <span class="text-xs text-slate-500">
            Status: <strong class="capitalize text-slate-900">{{ ticket.status }}</strong>
          </span>

          <div class="flex items-center gap-2">
            <button
              v-if="ticket.status === 'cooking' || ticket.status === 'pending'"
              @click="bumpTicket(ticket, 'ready')"
              class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm transition cursor-pointer"
            >
              Mark Ready &amp; Ping Captain
            </button>
            <button
              v-else-if="ticket.status === 'ready'"
              @click="bumpTicket(ticket, 'served')"
              class="px-4 py-2 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white font-bold text-xs shadow-sm transition cursor-pointer"
            >
              ✓ Bump Served
            </button>
            <span v-else class="text-xs font-bold text-emerald-700">
              ✓ Served
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Tv, RefreshCw, Volume2, VolumeX, ChefHat } from 'lucide-vue-next'
import { extendedApi } from '@/api/extendedApi'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const tickets = ref([])
const activeStation = ref('All Stations')
const statusFilter = ref('active')
const soundEnabled = ref(true)
const syncing = ref(false)
const nowTs = ref(Date.now())

const stations = ['All Stations', 'Tandoor & Starters', 'Main Curry', 'Beverages', 'Desserts & Mithai']

const knownTicketIds = new Set()
let pollTimer = null
let clockTimer = null

const playKitchenChime = () => {
  if (!soundEnabled.value) return
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(880, ctx.currentTime)
    osc.frequency.setValueAtTime(1174.66, ctx.currentTime + 0.12)
    gain.gain.setValueAtTime(0.12, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.4)
  } catch {
    // Ignore autoplay restriction before user gesture
  }
}

const loadTickets = async (silent = false) => {
  if (!silent) syncing.value = true
  try {
    const res = await extendedApi.getKdsTickets()
    if (res.success) {
      const incoming = res.data || []
      const hasNew = knownTicketIds.size > 0 && incoming.some(t => !knownTicketIds.has(t.id) && t.status !== 'served')
      incoming.forEach(t => knownTicketIds.add(t.id))
      tickets.value = incoming
      if (hasNew) {
        playKitchenChime()
        authStore.notify('New KOT arrived in Kitchen Display!', 'info')
      }
    }
  } catch (err) {
    console.error('Failed to load KDS:', err)
  } finally {
    syncing.value = false
  }
}

const getElapsedMins = (ticket) => {
  if (ticket.createdAt) {
    return Math.max(0, Math.floor((nowTs.value - new Date(ticket.createdAt).getTime()) / 60000))
  }
  return ticket.elapsedMinutes || 0
}

const formatTimer = (ticket) => {
  if (ticket.createdAt) {
    const totalSec = Math.max(0, Math.floor((nowTs.value - new Date(ticket.createdAt).getTime()) / 1000))
    const m = Math.floor(totalSec / 60)
    const s = totalSec % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }
  return `${ticket.elapsedMinutes || 0}m`
}

const stationFiltered = computed(() => {
  if (activeStation.value === 'All Stations') return tickets.value
  return tickets.value.filter(t => (t.station || '').toLowerCase().includes(activeStation.value.toLowerCase()))
})

const statusTabs = computed(() => [
  {
    id: 'active',
    label: 'Cooking',
    count: stationFiltered.value.filter(t => t.status === 'cooking' || t.status === 'pending').length
  },
  {
    id: 'ready',
    label: 'Ready',
    count: stationFiltered.value.filter(t => t.status === 'ready').length
  },
  {
    id: 'served',
    label: 'Served',
    count: stationFiltered.value.filter(t => t.status === 'served').length
  }
])

const filteredTickets = computed(() => {
  return stationFiltered.value.filter(t => {
    if (statusFilter.value === 'active') return t.status === 'cooking' || t.status === 'pending'
    return t.status === statusFilter.value
  })
})

const toggleDishReady = async (ticket, itemIndex) => {
  const dish = ticket.items[itemIndex]
  if (!dish || ticket.status === 'served') return
  const nextStatus = dish.status === 'ready' ? 'cooking' : 'ready'
  dish.status = nextStatus
  const res = await extendedApi.updateKdsStatus(ticket.id, { itemIndex, itemStatus: nextStatus })
  if (res.success && res.data) {
    ticket.status = res.data.status
  }
}

const bumpTicket = async (ticket, status) => {
  const res = await extendedApi.updateKdsStatus(ticket.id, { status })
  if (res.success) {
    ticket.status = status
    ticket.items.forEach(i => { i.status = status === 'served' ? 'served' : 'ready' })
    authStore.notify(
      status === 'ready'
        ? `KOT ${ticket.kotNumber} (${ticket.tableNumber}) marked READY — Captain notified!`
        : `KOT ${ticket.kotNumber} bumped to Served.`,
      'success'
    )
  }
}

onMounted(() => {
  loadTickets(false)
  pollTimer = setInterval(() => loadTickets(true), 5000)
  clockTimer = setInterval(() => { nowTs.value = Date.now() }, 1000)
})

onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer)
  if (clockTimer) clearInterval(clockTimer)
})
</script>
