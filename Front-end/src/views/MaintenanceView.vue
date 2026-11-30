<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Campus & Equipment Maintenance</h2>
        <p class="text-xs text-slate-400">Preventive maintenance, AC chiller servicing, DG generator logs, and facility tickets</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-slate-900 border border-slate-800 text-amber-300 px-3 py-1.5 rounded-lg font-mono">
          Facility Check Cycle: Weekly
        </span>
      </div>
    </div>

    <!-- Tickets Grid / Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Ticket #</th>
              <th class="py-3 px-4">Campus Zone</th>
              <th class="py-3 px-4">Issue / Task</th>
              <th class="py-3 px-4">Priority</th>
              <th class="py-3 px-4">Technician</th>
              <th class="py-3 px-4">Cost (₹)</th>
              <th class="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="tkt in tickets"
              :key="tkt.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-mono font-bold text-brand-400">
                {{ tkt.ticketNumber }}
              </td>
              <td class="py-3.5 px-4 font-semibold text-white">
                {{ tkt.zone }}
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                {{ tkt.issue }}
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2 py-0.5 rounded"
                  :class="{
                    'bg-rose-500/20 text-rose-300': tkt.priority === 'high',
                    'bg-amber-500/20 text-amber-300': tkt.priority === 'medium',
                    'bg-slate-700 text-slate-300': tkt.priority === 'low'
                  }"
                >
                  {{ tkt.priority }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-slate-400">
                {{ tkt.technician }}
              </td>
              <td class="py-3.5 px-4 font-mono text-slate-200">
                ₹{{ tkt.cost.toLocaleString('en-IN') }}
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full"
                  :class="tkt.status === 'resolved' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-sky-500/20 text-sky-300'"
                >
                  {{ tkt.status.replace('_', ' ') }}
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
import { ref, onMounted } from 'vue'
import { extendedApi } from '@/api/extendedApi'

const tickets = ref([])

const loadTickets = async () => {
  try {
    const res = await extendedApi.getMaintenanceTickets()
    if (res.success) tickets.value = res.data
  } catch (err) {
    console.error('Failed to load tickets:', err)
  }
}

onMounted(() => {
  loadTickets()
})
</script>
