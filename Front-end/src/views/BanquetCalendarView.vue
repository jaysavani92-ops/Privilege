<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Banquet Event Slots & Timeline</h2>
        <p class="text-xs text-slate-400">Calendar schedule by Morning / Lunch vs Evening / Dinner sessions</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="inline-flex items-center gap-1.5 text-xs text-slate-300">
          <span class="w-3 h-3 rounded bg-emerald-500/30 border border-emerald-500"></span> Confirmed
        </span>
        <span class="inline-flex items-center gap-1.5 text-xs text-slate-300">
          <span class="w-3 h-3 rounded bg-amber-500/30 border border-amber-500"></span> Tentative
        </span>
        <span class="inline-flex items-center gap-1.5 text-xs text-slate-300">
          <span class="w-3 h-3 rounded bg-slate-800 border border-slate-700"></span> Available Slot
        </span>
      </div>
    </div>

    <!-- Calendar Timeline Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="day in upcomingDates"
        :key="day.dateString"
        class="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
      >
        <div class="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 class="font-bold text-white text-sm">{{ day.displayDay }}</h3>
            <p class="text-xs text-slate-400">{{ day.displayDate }}</p>
          </div>
          <span class="text-xs font-mono font-medium text-brand-400">
            {{ day.eventsCount }} booked
          </span>
        </div>

        <!-- Morning Slot -->
        <div
          class="p-3 rounded-lg border text-xs space-y-1 transition"
          :class="day.morningEvent ? 'bg-slate-950/80 border-brand-500/40' : 'bg-slate-950/40 border-slate-800/80 text-slate-400'"
        >
          <div class="flex items-center justify-between font-semibold">
            <span class="text-brand-300">☀️ Morning Session (10:00 AM - 03:30 PM)</span>
            <span v-if="day.morningEvent" class="text-[10px] uppercase font-bold text-emerald-400">Booked</span>
            <span v-else class="text-[10px] text-slate-400">Vacant</span>
          </div>

          <div v-if="day.morningEvent" class="pt-1 text-slate-200">
            <p class="font-medium text-white">{{ day.morningEvent.customerName }}</p>
            <p class="text-[11px] text-slate-400">{{ day.morningEvent.eventType }} • {{ day.morningEvent.hallName }}</p>
          </div>
          <div v-else class="text-[11px] text-slate-400 pt-1">
            Available for lunch events, ring ceremonies, or corporate meets.
          </div>
        </div>

        <!-- Evening Slot -->
        <div
          class="p-3 rounded-lg border text-xs space-y-1 transition"
          :class="day.eveningEvent ? 'bg-slate-950/80 border-brand-500/40' : 'bg-slate-950/40 border-slate-800/80 text-slate-400'"
        >
          <div class="flex items-center justify-between font-semibold">
            <span class="text-brand-300">🌙 Evening Session (06:30 PM - 11:30 PM)</span>
            <span v-if="day.eveningEvent" class="text-[10px] uppercase font-bold text-emerald-400">Booked</span>
            <span v-else class="text-[10px] text-slate-400">Vacant</span>
          </div>

          <div v-if="day.eveningEvent" class="pt-1 text-slate-200">
            <p class="font-medium text-white">{{ day.eveningEvent.customerName }}</p>
            <p class="text-[11px] text-slate-400">{{ day.eveningEvent.eventType }} • {{ day.eveningEvent.hallName }}</p>
          </div>
          <div v-else class="text-[11px] text-slate-400 pt-1">
            Available for wedding receptions, sangeet, or dinner parties.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useErpStore } from '@/stores/erpStore'

const erpStore = useErpStore()

const upcomingDates = computed(() => {
  const dates = []
  const today = new Date()

  for (let i = 0; i < 9; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    const dateString = d.toISOString().split('T')[0]

    const dayBookings = erpStore.bookings.filter(b => b.eventDate === dateString)
    const morningEvent = dayBookings.find(b => b.slot === 'morning_lunch' || b.slot === 'full_day')
    const eveningEvent = dayBookings.find(b => b.slot === 'evening_dinner' || b.slot === 'full_day')

    dates.push({
      dateString,
      displayDay: d.toLocaleDateString('en-IN', { weekday: 'long' }),
      displayDate: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      morningEvent,
      eveningEvent,
      eventsCount: dayBookings.length
    })
  }
  return dates
})
</script>
