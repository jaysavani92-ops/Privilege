<template>
  <div class="space-y-6">
    <!-- Dark Navy Hero Command Header (Matches Reference Project Directory & Operational Banner) -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-start sm:items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-400 flex items-center justify-center shrink-0">
          <Building2 class="w-5 h-5" />
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Executive Campus Overview</h1>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
              Surat • Live
            </span>
          </div>
          <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
            Fine-Dine POS ({{ totalDiningSeats }} Seats), {{ mainBanquetCapacity.toLocaleString('en-IN') }}-Pax Grand Ballroom, {{ mainLawnSqft.toLocaleString('en-IN') }} Sq.Ft Royal Lawn &amp; Destination Wedding Suites
          </p>
        </div>
      </div>

      <!-- Inline Search, Refresh & Primary Gold CTA -->
      <div class="flex flex-wrap items-center gap-2.5">
        <div class="relative flex-1 sm:w-60">
          <Search class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            v-model="facilityFilter"
            type="text"
            placeholder="Filter zones or bookings..."
            class="w-full pl-8 pr-3 py-2 rounded-xl text-xs"
          />
        </div>
        <button
          @click="refreshAll"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white keep-white text-xs font-semibold transition cursor-pointer"
        >
          <RefreshCw class="w-3.5 h-3.5" :class="{ 'animate-spin': erpStore.loading }" />
          <span>Refresh</span>
        </button>
        <router-link
          to="/banquet"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md transition"
        >
          <Plus class="w-3.5 h-3.5" />
          <span>Book Banquet</span>
        </router-link>
      </div>
    </div>

    <!-- 4 Crisp White KPI Summary Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-slate-300 transition">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Active Dine-In Sales</span>
          <span class="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <IndianRupee class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-3 flex items-baseline gap-2">
          <span class="text-2xl font-extrabold text-slate-900">₹{{ erpStore.todayDineInRevenue.toLocaleString('en-IN') }}</span>
          <span class="text-xs text-emerald-600 font-bold">Running POS</span>
        </div>
        <div class="mt-2 pt-2 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
          <span>Tables in service</span>
          <span class="text-slate-900 font-bold">{{ erpStore.occupiedTablesCount }} / {{ erpStore.tables.length }}</span>
        </div>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-slate-300 transition">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Banquet Bookings</span>
          <span class="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
            <CalendarDays class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-3 flex items-baseline gap-2">
          <span class="text-2xl font-extrabold text-slate-900">{{ erpStore.upcomingBookings.length }}</span>
          <span class="text-xs text-amber-600 font-bold">Upcoming Events</span>
        </div>
        <div class="mt-2 pt-2 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
          <span>Luxury halls</span>
          <span class="text-slate-900 font-bold">{{ erpStore.halls.length }} Active Halls</span>
        </div>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-slate-300 transition">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Table Availability</span>
          <span class="p-2 rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
            <Utensils class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-3 flex items-baseline gap-2">
          <span class="text-2xl font-extrabold text-slate-900">{{ erpStore.availableTablesCount }}</span>
          <span class="text-xs text-sky-600 font-bold">Vacant Ready</span>
        </div>
        <div class="mt-2 pt-2 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
          <span>Reserved / Billed</span>
          <span class="text-slate-900 font-bold">{{ erpStore.reservedTablesCount + erpStore.billedTablesCount }}</span>
        </div>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-slate-300 transition">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Inventory Health</span>
          <span class="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-100">
            <Boxes class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-3 flex items-baseline gap-2">
          <span class="text-2xl font-extrabold text-slate-900">{{ erpStore.lowStockItems.length }}</span>
          <span class="text-xs text-rose-600 font-bold">Reorder Alerts</span>
        </div>
        <div class="mt-2 pt-2 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
          <span>Tracked ingredients</span>
          <span class="text-slate-900 font-bold">{{ erpStore.inventory.length }} items</span>
        </div>
      </div>
    </div>

    <!-- Campus Facility Directory (Inspired by Reference Project Directory Cards) -->
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-base font-extrabold text-slate-900 tracking-tight">Campus Facility Directory</h2>
          <p class="text-xs text-slate-500">Select an active venue or operational zone to jump right in</p>
        </div>
        <router-link to="/campus" class="text-xs font-bold text-amber-600 hover:text-amber-700">
          All Campus Zones &rarr;
        </router-link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div
          v-for="fac in filteredFacilities"
          :key="fac.id"
          @click="authStore.setCampus(fac.id)"
          class="bg-white rounded-2xl p-5 transition cursor-pointer flex flex-col justify-between gap-4"
          :class="authStore.activeCampusId === fac.id
            ? 'border-2 border-amber-400 shadow-md ring-4 ring-amber-500/10'
            : 'border border-slate-200 shadow-sm hover:border-slate-300'"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider">
                {{ fac.code }}
              </span>
              <span
                class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase"
                :class="fac.status === 'ACTIVE'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border border-amber-200'"
              >
                {{ fac.status }}
              </span>
            </div>

            <div>
              <h3 class="text-base font-extrabold text-slate-900">{{ fac.title }}</h3>
              <p class="text-[11px] text-slate-500 mt-0.5">{{ fac.location }}</p>
            </div>

            <div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
              <div>
                <p class="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Capacity</p>
                <p class="font-bold text-slate-900 mt-0.5">{{ fac.capacity }}</p>
              </div>
              <div>
                <p class="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Area / Unit</p>
                <p class="font-bold text-slate-900 mt-0.5">{{ fac.area }}</p>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <router-link
              :to="fac.route"
              @click.stop
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
            >
              <span>Inspect</span>
            </router-link>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition"
              :class="authStore.activeCampusId === fac.id
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-[#243859] text-white hover:bg-[#334d7a]'"
            >
              <CheckCircle2 v-if="authStore.activeCampusId === fac.id" class="w-3.5 h-3.5" />
              <span>{{ authStore.activeCampusId === fac.id ? 'Active' : 'Select' }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Operational Split: Upcoming Banquet Events & Live Floor Tables -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Upcoming Banquet Events (2 cols) -->
      <div class="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-extrabold text-slate-900 text-base">Upcoming Banquet Events &amp; Receptions</h3>
            <p class="text-xs text-slate-500">Scheduled ceremonies, weddings, and corporate galas</p>
          </div>
          <router-link to="/banquet" class="text-xs font-bold text-amber-600 hover:text-amber-700">
            View All Events &rarr;
          </router-link>
        </div>

        <div class="space-y-3">
          <div
            v-for="booking in filteredBookings"
            :key="booking.id"
            class="bg-slate-50/80 border border-slate-200 rounded-xl p-4 hover:border-amber-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-mono font-bold text-amber-700">{{ booking.bookingCode }}</span>
                <span
                  class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border"
                  :class="{
                    'bg-emerald-50 text-emerald-700 border-emerald-200': booking.status === 'confirmed',
                    'bg-amber-50 text-amber-700 border-amber-200': booking.status === 'tentative',
                    'bg-sky-50 text-sky-700 border-sky-200': booking.status === 'inquiry'
                  }"
                >
                  {{ booking.status }}
                </span>
                <span class="text-xs text-slate-500">{{ booking.slotDisplay }}</span>
              </div>
              <h4 class="font-bold text-slate-900 text-sm">{{ booking.customerName }} • {{ booking.eventType }}</h4>
              <p class="text-xs text-slate-500">
                <span class="text-slate-700 font-semibold">{{ booking.hallName }}</span> • {{ booking.expectedPax }} Pax Guarantee • {{ booking.cateringPackageName }}
              </p>
            </div>

            <div class="sm:text-right shrink-0">
              <p class="text-[11px] text-slate-400 font-semibold uppercase">Event Date</p>
              <p class="text-sm font-extrabold text-slate-900">{{ booking.eventDate }}</p>
              <p class="text-xs font-bold text-amber-700 mt-0.5">₹{{ booking.grandTotal.toLocaleString('en-IN') }} Total</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Live Floor Status (1 col) -->
      <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-extrabold text-slate-900 text-base">Live Restaurant Tables</h3>
            <p class="text-xs text-slate-500">Current floor distribution</p>
          </div>
          <router-link to="/pos" class="text-xs font-bold text-amber-600 hover:text-amber-700">
            Open POS &rarr;
          </router-link>
        </div>

        <div class="grid grid-cols-3 gap-2.5">
          <div
            v-for="table in erpStore.tables.slice(0, 9)"
            :key="table.id"
            class="p-2.5 rounded-xl border text-center transition"
            :class="{
              'bg-emerald-50 border-emerald-200 text-emerald-800': table.status === 'available',
              'bg-amber-50 border-amber-200 text-amber-800': table.status === 'occupied',
              'bg-sky-50 border-sky-200 text-sky-800': table.status === 'reserved',
              'bg-purple-50 border-purple-200 text-purple-800': table.status === 'billed'
            }"
          >
            <div class="text-xs font-extrabold">{{ table.tableNumber }}</div>
            <div class="text-[10px] font-semibold capitalize mt-0.5">{{ table.status }}</div>
            <div v-if="table.orderAmount > 0" class="text-[10px] font-bold mt-1 text-slate-900">
              ₹{{ table.orderAmount }}
            </div>
            <div v-else class="text-[10px] opacity-75 mt-1">
              {{ table.capacity }} seats
            </div>
          </div>
        </div>

        <!-- Legend -->
        <div class="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-[11px] text-slate-500 font-medium">
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Available
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Occupied
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-sky-500"></span> Reserved
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Billed
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  Building2, Search, RefreshCw, Plus, IndianRupee,
  CalendarDays, Utensils, Boxes, CheckCircle2
} from 'lucide-vue-next'
import { useErpStore } from '@/stores/erpStore'
import { useAuthStore } from '@/stores/authStore'
import { superCoreApi } from '@/api/superCoreApi'

const erpStore = useErpStore()
const authStore = useAuthStore()
const facilityFilter = ref('')
const liveVenues = ref({ halls: [], lawns: [], rooms: [] })

onMounted(async () => {
  try {
    const res = await superCoreApi.getVenues()
    if (res.success && res.data) liveVenues.value = res.data
  } catch {
    // Fallback to store data
  }
})

const totalDiningSeats = computed(() =>
  erpStore.tables.reduce((sum, t) => sum + (Number(t.capacity) || 0), 0) || 140
)

const primaryHall = computed(() => liveVenues.value.halls?.[0] || erpStore.halls?.[0] || {})
const primaryLawn = computed(() => liveVenues.value.lawns?.[0] || {})

const mainBanquetCapacity = computed(() => Number(primaryHall.value.capacityMax) || 1200)
const mainLawnCapacity = computed(() => Number(primaryLawn.value.capacityMax) || 2500)
const mainLawnSqft = computed(() => Number(primaryLawn.value.lawnAreaSqft) || 45000)

const facilities = computed(() => [
  {
    id: 'restaurant',
    code: 'DINING • M17',
    title: 'Fine-Dine Restaurant',
    location: `${erpStore.tables.length} Active Tables Across Zones`,
    capacity: `${totalDiningSeats.value.toLocaleString('en-IN')} Seats`,
    area: '4,500 Sq. Ft',
    status: 'ACTIVE',
    route: '/pos'
  },
  {
    id: 'banquet',
    code: 'BANQUET • M5',
    title: primaryHall.value.name || 'Grand Crystal Ballroom',
    location: 'Dumas Road Campus • Pillar-less AC',
    capacity: `${mainBanquetCapacity.value.toLocaleString('en-IN')} Pax`,
    area: `${(Number(primaryHall.value.floorAreaSqft) || 14000).toLocaleString('en-IN')} Sq. Ft`,
    status: 'ACTIVE',
    route: '/banquet'
  },
  {
    id: 'lawn',
    code: 'PARTY PLOT • M13',
    title: primaryLawn.value.name || 'Prayosha Royal Lawn',
    location: 'Open Mandap & Buffet Grounds',
    capacity: `${mainLawnCapacity.value.toLocaleString('en-IN')} Pax`,
    area: `${mainLawnSqft.value.toLocaleString('en-IN')} Sq. Ft`,
    status: 'ACTIVE',
    route: '/lawn'
  },
  {
    id: 'rooms',
    code: 'SUITES • M6',
    title: 'Destination Suites',
    location: 'Bridal, Groom & Family Rooms',
    capacity: `${liveVenues.value.rooms?.length || 48} Units`,
    area: 'Phase 2',
    status: 'ACTIVE',
    route: '/rooms'
  }
])

const filteredFacilities = computed(() => {
  const q = facilityFilter.value.trim().toLowerCase()
  if (!q) return facilities.value
  return facilities.value.filter(f =>
    f.title.toLowerCase().includes(q) ||
    f.location.toLowerCase().includes(q) ||
    f.code.toLowerCase().includes(q)
  )
})

const filteredBookings = computed(() => {
  const q = facilityFilter.value.trim().toLowerCase()
  const list = erpStore.bookings
  if (!q) return list.slice(0, 3)
  return list.filter(b =>
    b.customerName?.toLowerCase().includes(q) ||
    b.hallName?.toLowerCase().includes(q) ||
    b.bookingCode?.toLowerCase().includes(q)
  ).slice(0, 5)
})

const refreshAll = async () => {
  await erpStore.fetchInitialData()
  authStore.notify('Campus telemetry refreshed.', 'info', 2000)
}
</script>
