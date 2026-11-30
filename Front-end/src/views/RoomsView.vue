<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl font-bold text-white tracking-tight">Destination Wedding Guest Rooms</h2>
          <span class="text-xs bg-sky-950 text-sky-300 border border-sky-800 px-2 py-0.5 rounded font-mono">
            Phase 2 Accommodation
          </span>
        </div>
        <p class="text-xs text-slate-400 mt-1">
          Manage room inventory for bridal couples, families, and destination wedding attendees.
        </p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-lg">
          {{ availableRoomsCount }} Rooms Vacant & Ready
        </span>
      </div>
    </div>

    <!-- Rooms Floor Layout Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div
        v-for="room in rooms"
        :key="room.id"
        class="bg-slate-900 border rounded-xl p-4 flex flex-col justify-between transition hover:border-slate-700"
        :class="{
          'border-emerald-800/80 bg-emerald-950/20': room.status === 'available',
          'border-amber-800/80 bg-amber-950/20': room.status === 'occupied',
          'border-sky-800/80 bg-sky-950/20': room.status === 'cleaning',
          'border-rose-800/80 bg-rose-950/20': room.status === 'maintenance'
        }"
      >
        <div>
          <div class="flex items-center justify-between">
            <span class="text-sm font-bold text-white">{{ room.roomNumber }}</span>
            <span
              class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
              :class="{
                'bg-emerald-500/20 text-emerald-300': room.status === 'available',
                'bg-amber-500/20 text-amber-300': room.status === 'occupied',
                'bg-sky-500/20 text-sky-300': room.status === 'cleaning',
                'bg-rose-500/20 text-rose-300': room.status === 'maintenance'
              }"
            >
              {{ room.status }}
            </span>
          </div>

          <p class="text-xs text-slate-300 font-semibold mt-2">{{ room.type }}</p>
          <p class="text-[11px] text-slate-400">Floor {{ room.floor }} • ₹{{ room.ratePerNight.toLocaleString('en-IN') }}/night</p>

          <div v-if="room.guestName" class="mt-3 p-2 rounded bg-slate-950/80 border border-slate-800 text-xs">
            <p class="text-[10px] text-slate-400 uppercase font-semibold">Allocated Guest:</p>
            <p class="text-white font-medium truncate">{{ room.guestName }}</p>
            <p class="text-[10px] text-brand-400 font-mono">{{ room.bookingRef }}</p>
          </div>
        </div>

        <!-- Quick Status Change Buttons -->
        <div class="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
          <span class="text-[11px] text-slate-400">Change Status:</span>
          <select
            :value="room.status"
            @change="changeStatus(room.id, $event.target.value)"
            class="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded px-2 py-1"
          >
            <option value="available">Available</option>
            <option value="occupied">Occupied</option>
            <option value="cleaning">Cleaning</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { extendedApi } from '@/api/extendedApi'

const rooms = ref([])

const loadRooms = async () => {
  try {
    const res = await extendedApi.getRooms()
    if (res.success) rooms.value = res.data
  } catch (err) {
    console.error('Failed to load rooms:', err)
  }
}

const availableRoomsCount = computed(() => {
  return rooms.value.filter(r => r.status === 'available').length
})

const changeStatus = async (id, newStatus) => {
  await extendedApi.updateRoomStatus(id, { status: newStatus })
  const r = rooms.value.find(room => room.id === id)
  if (r) r.status = newStatus
}

onMounted(() => {
  loadRooms()
})
</script>
