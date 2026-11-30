<template>
  <div class="space-y-6">
    <!-- Welcome Banner with Surat Context -->
    <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-royal-900/40 to-slate-900 border border-slate-800 p-6 sm:p-8">
      <div class="relative z-10 max-w-3xl space-y-2">
        <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold">
          <span>📍 Prayosha Privilege • Surat, Gujarat</span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Restaurant Operations & Banquet ERP Suite
        </h2>
        <p class="text-sm text-slate-400">
          Integrated cloud platform managing dine-in table layouts, KOT ticketing, luxury banquet hall bookings, Surat specialty catering packages, inventory stocks, and GST billing.
        </p>
      </div>
      <div class="absolute -right-10 -bottom-10 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
    </div>

    <!-- Quick Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition">
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-slate-400 uppercase tracking-wider">Active Dine-In Sales</span>
          <span class="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <IndianRupee class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-3 flex items-baseline space-x-2">
          <span class="text-2xl font-bold text-white">₹{{ erpStore.todayDineInRevenue.toLocaleString('en-IN') }}</span>
          <span class="text-xs text-emerald-400 font-medium">Running POS</span>
        </div>
        <div class="mt-2 text-xs text-slate-400 flex items-center justify-between">
          <span>Tables in service:</span>
          <span class="text-slate-200 font-semibold">{{ erpStore.occupiedTablesCount }} / {{ erpStore.tables.length }}</span>
        </div>
      </div>

      <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition">
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-slate-400 uppercase tracking-wider">Banquet Bookings</span>
          <span class="p-2 rounded-lg bg-brand-500/10 text-brand-400">
            <CalendarDays class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-3 flex items-baseline space-x-2">
          <span class="text-2xl font-bold text-white">{{ erpStore.upcomingBookings.length }}</span>
          <span class="text-xs text-brand-400 font-medium">Upcoming Events</span>
        </div>
        <div class="mt-2 text-xs text-slate-400 flex items-center justify-between">
          <span>Halls available:</span>
          <span class="text-slate-200 font-semibold">{{ erpStore.halls.length }} Luxury Halls</span>
        </div>
      </div>

      <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition">
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-slate-400 uppercase tracking-wider">Table Availability</span>
          <span class="p-2 rounded-lg bg-sky-500/10 text-sky-400">
            <Utensils class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-3 flex items-baseline space-x-2">
          <span class="text-2xl font-bold text-white">{{ erpStore.availableTablesCount }}</span>
          <span class="text-xs text-sky-400 font-medium">Vacant Ready</span>
        </div>
        <div class="mt-2 text-xs text-slate-400 flex items-center justify-between">
          <span>Reserved / Billed:</span>
          <span class="text-slate-200 font-semibold">{{ erpStore.reservedTablesCount + erpStore.billedTablesCount }}</span>
        </div>
      </div>

      <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition">
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium text-slate-400 uppercase tracking-wider">Inventory Health</span>
          <span class="p-2 rounded-lg bg-rose-500/10 text-rose-400">
            <Boxes class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-3 flex items-baseline space-x-2">
          <span class="text-2xl font-bold text-white">{{ erpStore.lowStockItems.length }}</span>
          <span class="text-xs text-rose-400 font-medium">Reorder Alerts</span>
        </div>
        <div class="mt-2 text-xs text-slate-400 flex items-center justify-between">
          <span>Tracked ingredients:</span>
          <span class="text-slate-200 font-semibold">{{ erpStore.inventory.length }} items</span>
        </div>
      </div>
    </div>

    <!-- Main Grid: Upcoming Banquet Schedule & Live Tables -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Upcoming Banquet Events (2 cols) -->
      <div class="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-bold text-white text-base">Upcoming Banquet Events & Receptions</h3>
            <p class="text-xs text-slate-400">Scheduled ceremonies, weddings, and corporate galas</p>
          </div>
          <router-link to="/banquet" class="text-xs font-semibold text-brand-400 hover:text-brand-300">
            View All Events &rarr;
          </router-link>
        </div>

        <div class="space-y-3">
          <div
            v-for="booking in erpStore.bookings.slice(0, 3)"
            :key="booking.id"
            class="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4 hover:border-slate-700 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div class="space-y-1">
              <div class="flex items-center space-x-2">
                <span class="text-xs font-mono font-bold text-brand-400">{{ booking.bookingCode }}</span>
                <span
                  class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
                  :class="{
                    'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30': booking.status === 'confirmed',
                    'bg-amber-500/15 text-amber-400 border border-amber-500/30': booking.status === 'tentative',
                    'bg-sky-500/15 text-sky-400 border border-sky-500/30': booking.status === 'inquiry'
                  }"
                >
                  {{ booking.status }}
                </span>
                <span class="text-xs text-slate-400">{{ booking.slotDisplay }}</span>
              </div>
              <h4 class="font-semibold text-white text-sm">{{ booking.customerName }} • {{ booking.eventType }}</h4>
              <p class="text-xs text-slate-400">
                <span class="text-slate-300 font-medium">{{ booking.hallName }}</span> • {{ booking.expectedPax }} Pax Guarantee • {{ booking.cateringPackageName }}
              </p>
            </div>

            <div class="sm:text-right shrink-0">
              <p class="text-xs text-slate-400">Event Date</p>
              <p class="text-sm font-bold text-white">{{ booking.eventDate }}</p>
              <p class="text-xs font-medium text-brand-400 mt-1">₹{{ booking.grandTotal.toLocaleString('en-IN') }} Total</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Live Floor Status (1 col) -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-bold text-white text-base">Live Restaurant Tables</h3>
            <p class="text-xs text-slate-400">Current floor distribution</p>
          </div>
          <router-link to="/restaurant" class="text-xs font-semibold text-brand-400 hover:text-brand-300">
            Open POS &rarr;
          </router-link>
        </div>

        <div class="grid grid-cols-3 gap-2.5">
          <div
            v-for="table in erpStore.tables.slice(0, 9)"
            :key="table.id"
            class="p-2.5 rounded-lg border text-center transition"
            :class="{
              'bg-emerald-950/30 border-emerald-800/60 text-emerald-300': table.status === 'available',
              'bg-amber-950/40 border-amber-800/80 text-amber-300': table.status === 'occupied',
              'bg-sky-950/40 border-sky-800/80 text-sky-300': table.status === 'reserved',
              'bg-purple-950/40 border-purple-800/80 text-purple-300': table.status === 'billed'
            }"
          >
            <div class="text-xs font-bold">{{ table.tableNumber }}</div>
            <div class="text-[10px] font-medium capitalize mt-0.5">{{ table.status }}</div>
            <div v-if="table.orderAmount > 0" class="text-[10px] font-semibold mt-1 text-slate-200">
              ₹{{ table.orderAmount }}
            </div>
            <div v-else class="text-[10px] text-slate-400 mt-1">
              {{ table.capacity }} seats
            </div>
          </div>
        </div>

        <!-- Legend -->
        <div class="pt-2 border-t border-slate-800 flex flex-wrap gap-3 text-[11px] text-slate-400">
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
import { IndianRupee, CalendarDays, Utensils, Boxes } from 'lucide-vue-next'
import { useErpStore } from '@/stores/erpStore'

const erpStore = useErpStore()
</script>
