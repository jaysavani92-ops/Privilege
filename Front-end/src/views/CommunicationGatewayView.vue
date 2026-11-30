<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl font-bold text-white tracking-tight">WhatsApp & SMS Communication Gateway</h2>
          <span class="text-xs bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-mono">
            Module 23 • Automated Messaging
          </span>
        </div>
        <p class="text-xs text-slate-400 mt-1">
          Automated customer messaging for banquet receipts, waiting list alerts, room Wi-Fi welcomes, and GST bills.
        </p>
      </div>

      <div class="flex items-center space-x-2">
        <button
          @click="showSendModal = true"
          class="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 text-slate-950 font-bold text-xs shadow transition flex items-center gap-1.5"
        >
          <span>💬 Send WhatsApp / SMS</span>
        </button>
      </div>
    </div>

    <!-- Communication History Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <h3 class="text-sm font-bold text-white">Recent Customer Dispatch History</h3>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Channel</th>
              <th class="py-3 px-4">Recipient</th>
              <th class="py-3 px-4">Message Template</th>
              <th class="py-3 px-4">Message Preview</th>
              <th class="py-3 px-4">Timestamp</th>
              <th class="py-3 px-4">Delivery</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="msg in logs"
              :key="msg.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-bold" :class="msg.channel === 'WhatsApp' ? 'text-emerald-400' : 'text-sky-400'">
                {{ msg.channel === 'WhatsApp' ? '🟢 WhatsApp' : '📱 SMS' }}
              </td>
              <td class="py-3.5 px-4">
                <div class="font-semibold text-white">{{ msg.recipientName }}</div>
                <div class="text-[11px] text-slate-400 font-mono">{{ msg.recipientPhone }}</div>
              </td>
              <td class="py-3.5 px-4 text-brand-300 font-medium">
                {{ msg.templateName }}
              </td>
              <td class="py-3.5 px-4 text-slate-300 max-w-xs truncate">
                {{ msg.previewText }}
              </td>
              <td class="py-3.5 px-4 text-slate-400 font-mono">
                {{ msg.time }}
              </td>
              <td class="py-3.5 px-4">
                <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  {{ msg.status }}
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

const logs = ref([])
const showSendModal = ref(false)

const loadLogs = async () => {
  try {
    const res = await extendedApi.getCommunicationLogs()
    if (res.success) logs.value = res.data
  } catch (err) {
    console.error('Failed to load logs:', err)
  }
}

onMounted(() => {
  loadLogs()
})
</script>
