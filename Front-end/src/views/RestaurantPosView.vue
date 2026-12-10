<template>
  <div class="space-y-6">
    <!-- Steel-Navy Hero Command Header -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-start sm:items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-400 flex items-center justify-center shrink-0">
          <Utensils class="w-5 h-5" />
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Floor Layout &amp; Live Tables</h1>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
              {{ erpStore.occupiedTablesCount }} Active • {{ erpStore.availableTablesCount }} Vacant
            </span>
          </div>
          <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
            Live seating timers, KDS ready-pickup alerts, waiting queue dispatch &amp; 1-tap Captain POS launch
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <div class="flex items-center bg-white/10 border border-white/15 p-1 rounded-xl">
          <button
            v-for="sec in sections"
            :key="sec"
            @click="activeSection = sec"
            class="px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer"
            :class="activeSection === sec ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-200 hover:text-white'"
          >
            {{ sec }}
          </button>
        </div>

        <router-link
          to="/pos"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md transition"
        >
          <Smartphone class="w-3.5 h-3.5" />
          <span>Captain Tablet POS &rarr;</span>
        </router-link>
      </div>
    </div>

    <!-- Layout: Table Grid (2 Cols) + Quick Table Inspector (1 Col) -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Tables Floor Grid -->
      <div class="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4 content-start">
        <div
          v-for="table in filteredTables"
          :key="table.id"
          @click="selectTable(table)"
          class="relative rounded-2xl p-4 border bg-white cursor-pointer transition-all hover:shadow-md flex flex-col justify-between gap-3"
          :class="[
            erpStore.selectedTable?.id === table.id ? 'ring-2 ring-amber-500 border-amber-400' : 'border-slate-200',
            table.readyKotsCount > 0 ? 'border-emerald-400 ring-2 ring-emerald-500/20' : ''
          ]"
        >
          <!-- Top Row: Table # + Status -->
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="text-sm font-extrabold text-slate-900">{{ table.tableNumber }}</span>
              <span
                v-if="table.readyKotsCount > 0"
                class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-extrabold uppercase animate-pulse"
              >
                <Bell class="w-2.5 h-2.5" />
                {{ table.readyKotsCount }} Ready
              </span>
            </div>
            <span
              class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border"
              :class="statusBadge(table.status)"
            >
              {{ table.status }}
            </span>
          </div>

          <!-- Middle: Section, Guest, Timer & Amount -->
          <div class="space-y-1">
            <p class="text-[11px] font-medium text-slate-500">{{ table.section }}</p>
            <div v-if="table.status === 'occupied' || table.status === 'billed'" class="space-y-0.5">
              <p class="text-sm font-extrabold text-slate-900 font-mono">
                ₹{{ (table.orderAmount || 0).toLocaleString('en-IN') }}
                <span class="text-[11px] font-sans font-semibold text-slate-500">• {{ table.pax }} Pax</span>
              </p>
              <p v-if="table.guestName" class="text-[11px] font-semibold text-amber-700 truncate">
                {{ table.guestName }}
              </p>
              <p v-if="table.seatedAt" class="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <Clock class="w-3 h-3" /> {{ elapsedLabel(table.seatedAt) }} seated
              </p>
            </div>
            <div v-else-if="table.status === 'reserved'" class="text-[11px] font-semibold text-sky-700 truncate">
              {{ table.reservedFor || 'Reserved' }}
            </div>
            <div v-else class="text-xs text-slate-500">
              Capacity: {{ table.capacity }} guests
            </div>
          </div>

          <!-- Footer: Captain + Open POS button -->
          <div class="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span class="text-slate-500 truncate">{{ table.captain || 'Vacant' }}</span>
            <router-link
              :to="`/pos?table=${table.tableNumber}`"
              @click.stop
              class="font-extrabold text-amber-700 hover:text-amber-800 shrink-0"
            >
              Open POS &rarr;
            </router-link>
          </div>
        </div>
      </div>

      <!-- Quick Table Summary & Actions Drawer -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[480px]">
        <div v-if="erpStore.selectedTable" class="space-y-4 flex-1 flex flex-col">
          <div class="flex items-start justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 class="font-extrabold text-slate-900 text-base">
                {{ erpStore.selectedTable.tableNumber }} • {{ erpStore.selectedTable.section }}
              </h3>
              <p class="text-xs text-slate-500 mt-0.5">
                Status: <span class="capitalize font-bold text-amber-700">{{ erpStore.selectedTable.status }}</span>
                <span v-if="erpStore.selectedTable.guestName"> • {{ erpStore.selectedTable.guestName }}</span>
              </p>
            </div>
            <router-link
              :to="`/pos?table=${erpStore.selectedTable.tableNumber}`"
              class="px-3 py-1.5 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold shadow-sm transition"
            >
              Take Order
            </router-link>
          </div>

          <!-- Running Items List -->
          <div class="flex-1 overflow-y-auto space-y-2">
            <div class="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              <span>Running Table Items</span>
              <span>{{ (erpStore.selectedTable.activeItems || []).length }} lines</span>
            </div>

            <div
              v-if="!(erpStore.selectedTable.activeItems && erpStore.selectedTable.activeItems.length)"
              class="py-10 text-center text-xs text-slate-400"
            >
              No active items on this table yet. Click <strong>Take Order</strong> to launch Captain POS.
            </div>

            <div
              v-for="(item, idx) in erpStore.selectedTable.activeItems || []"
              :key="idx"
              class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
            >
              <div class="min-w-0 pr-2">
                <p class="font-bold text-slate-900 truncate">{{ item.quantity }}x {{ item.name }}</p>
                <p class="text-[10px] text-slate-500">
                  <span class="font-mono font-semibold">{{ item.kotNumber || 'KOT' }}</span>
                  <span v-if="item.preference && item.preference !== 'regular'"> • {{ item.preference }}</span>
                  <span v-if="item.status === 'held'" class="text-amber-700 font-bold"> • HELD</span>
                </p>
              </div>
              <span class="font-mono font-bold text-slate-900 shrink-0">₹{{ item.price * item.quantity }}</span>
            </div>
          </div>

          <!-- Quick Bill / Settle Footer -->
          <div class="pt-4 border-t border-slate-100 space-y-3">
            <div class="flex items-center justify-between text-sm font-extrabold">
              <span class="text-slate-600">Table Total (incl. GST)</span>
              <span class="text-amber-700 font-mono">₹{{ (erpStore.selectedTable.orderAmount || 0).toLocaleString('en-IN') }}</span>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <button
                v-if="erpStore.selectedTable.status === 'occupied'"
                @click="billSelectedTable"
                class="py-2 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 text-xs font-bold transition cursor-pointer"
              >
                Mark Billed
              </button>
              <button
                v-if="erpStore.selectedTable.status === 'billed' || erpStore.selectedTable.status === 'occupied'"
                @click="settleSelectedTable"
                class="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition cursor-pointer"
              >
                Quick Settle &amp; Clear
              </button>
              <router-link
                :to="`/pos?table=${erpStore.selectedTable.tableNumber}`"
                class="col-span-2 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold text-center shadow-sm transition"
              >
                Open Full Captain Terminal &rarr;
              </router-link>
            </div>
          </div>
        </div>

        <div v-else class="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-400">
          <Utensils class="w-10 h-10 text-slate-300 mb-2" />
          <p class="text-sm font-bold text-slate-700">Select a Table</p>
          <p class="text-xs text-slate-500 mt-1">
            Tap any table card to inspect running KOTs, timers, or open it directly in the Captain Tablet POS.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Utensils, Smartphone, Bell, Clock } from 'lucide-vue-next'
import { useErpStore } from '@/stores/erpStore'
import { useAuthStore } from '@/stores/authStore'

const erpStore = useErpStore()
const authStore = useAuthStore()

const sections = computed(() => {
  const unique = [...new Set(erpStore.tables.map(t => t.section).filter(Boolean))]
  return ['All Sections', ...unique]
})
const activeSection = ref('All Sections')

const filteredTables = computed(() => {
  if (activeSection.value === 'All Sections') return erpStore.tables
  return erpStore.tables.filter(t => t.section.toLowerCase().includes(activeSection.value.toLowerCase()))
})

const statusBadge = (status) => {
  if (status === 'occupied') return 'bg-amber-50 text-amber-700 border-amber-200'
  if (status === 'reserved') return 'bg-sky-50 text-sky-700 border-sky-200'
  if (status === 'billed') return 'bg-purple-50 text-purple-700 border-purple-200'
  return 'bg-emerald-50 text-emerald-700 border-emerald-200'
}

const elapsedLabel = (iso) => {
  const mins = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000))
  if (mins < 60) return `${mins}m`
  return `${Math.floor(mins / 60)}h ${mins % 60}m`
}

const selectTable = (table) => {
  erpStore.selectTable(table)
}

const billSelectedTable = async () => {
  if (!erpStore.selectedTable) return
  await erpStore.markTableBilled(erpStore.selectedTable.id)
  authStore.notify(`Table ${erpStore.selectedTable.tableNumber} marked as Billed.`, 'info')
}

const settleSelectedTable = async () => {
  if (!erpStore.selectedTable) return
  const num = erpStore.selectedTable.tableNumber
  await erpStore.settleAndClearTable(erpStore.selectedTable.id, { paymentMode: 'UPI / QR' })
  authStore.notify(`Table ${num} settled and cleared.`, 'success')
}

onMounted(() => {
  erpStore.refreshPosLive()
})
</script>
