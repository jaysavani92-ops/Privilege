<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Customer Waiting & Queue Management</h2>
        <p class="text-xs text-slate-400">Live walk-in guest waiting list, token numbers, and table seating dispatch</p>
      </div>

      <button
        @click="showAddModal = true"
        class="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 text-slate-950 font-bold text-xs shadow transition"
      >
        <span>+ Issue Waiting Token</span>
      </button>
    </div>

    <!-- Active Waiting Queue Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Token #</th>
              <th class="py-3 px-4">Customer Name</th>
              <th class="py-3 px-4">Phone Number</th>
              <th class="py-3 px-4">Party Size</th>
              <th class="py-3 px-4">Preferred Section</th>
              <th class="py-3 px-4">Wait Time</th>
              <th class="py-3 px-4">Status</th>
              <th class="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="item in waitingList"
              :key="item.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-mono font-bold text-brand-400 text-sm">
                #{{ item.tokenNumber }}
              </td>
              <td class="py-3.5 px-4 font-semibold text-white">
                {{ item.customerName }}
              </td>
              <td class="py-3.5 px-4 text-slate-400">
                {{ item.phone }}
              </td>
              <td class="py-3.5 px-4 font-semibold text-slate-200">
                {{ item.pax }} Guests
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                {{ item.preferredSection }}
              </td>
              <td class="py-3.5 px-4 font-mono text-amber-400">
                ~{{ item.waitTimeMinutes }} mins
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full"
                  :class="{
                    'bg-amber-500/20 text-amber-300 border border-amber-500/40': item.status === 'waiting',
                    'bg-sky-500/20 text-sky-300 border border-sky-500/40': item.status === 'notified',
                    'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40': item.status === 'seated'
                  }"
                >
                  {{ item.status }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-right space-x-1.5">
                <button
                  v-if="item.status === 'waiting'"
                  @click="notifyCustomer(item)"
                  class="px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-semibold"
                >
                  Notify Table Ready
                </button>
                <button
                  v-if="item.status !== 'seated'"
                  @click="markSeated(item)"
                  class="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold"
                >
                  Seat Guest
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal to issue new waiting token -->
    <div
      v-if="showAddModal"
      class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div class="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 class="text-sm font-bold text-white">Issue New Waiting Token</h3>
          <button @click="showAddModal = false" class="text-slate-400 hover:text-white">&times;</button>
        </div>

        <form @submit.prevent="submitToken" class="space-y-3 text-xs">
          <div>
            <label class="block text-slate-400 mb-1">Customer Name</label>
            <input type="text" v-model="tokenForm.customerName" required placeholder="Guest full name" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white" />
          </div>

          <div>
            <label class="block text-slate-400 mb-1">Phone Number (for SMS/WhatsApp)</label>
            <input type="text" v-model="tokenForm.phone" required placeholder="+91 98250 12345" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white" />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-slate-400 mb-1">Party Size (Pax)</label>
              <input type="number" v-model.number="tokenForm.pax" min="1" max="25" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white" />
            </div>

            <div>
              <label class="block text-slate-400 mb-1">Preferred Section</label>
              <select v-model="tokenForm.preferredSection" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white">
                <option>Any Available</option>
                <option>AC Dining Hall</option>
                <option>Family Lounge</option>
                <option>Terrace Garden</option>
              </select>
            </div>
          </div>

          <div class="flex justify-end space-x-2 pt-2">
            <button type="button" @click="showAddModal = false" class="px-4 py-2 rounded-lg bg-slate-800 text-slate-300">Cancel</button>
            <button type="submit" class="px-5 py-2 rounded-lg bg-brand-500 text-slate-950 font-bold">Issue Token</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { extendedApi } from '@/api/extendedApi'

const waitingList = ref([])
const showAddModal = ref(false)

const tokenForm = reactive({
  customerName: '',
  phone: '',
  pax: 4,
  preferredSection: 'AC Dining Hall'
})

const loadWaiting = async () => {
  try {
    const res = await extendedApi.getWaitingList()
    if (res.success) waitingList.value = res.data
  } catch (err) {
    console.error('Failed to load queue:', err)
  }
}

const submitToken = async () => {
  const res = await extendedApi.addWaitingCustomer(tokenForm)
  if (res.success) {
    waitingList.value.push(res.data)
    showAddModal.value = false
    alert(`🎫 Token #${res.data.tokenNumber} issued to ${tokenForm.customerName}!`)
    tokenForm.customerName = ''
    tokenForm.phone = ''
  }
}

const notifyCustomer = async (item) => {
  await extendedApi.updateWaitStatus(item.id, 'notified')
  item.status = 'notified'
  alert(`📲 SMS / WhatsApp alert sent to ${item.phone}: Table is ready!`)
}

const markSeated = async (item) => {
  await extendedApi.updateWaitStatus(item.id, 'seated')
  item.status = 'seated'
}

onMounted(() => {
  loadWaiting()
})
</script>
