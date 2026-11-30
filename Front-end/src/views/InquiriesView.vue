<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Banquet & Lawn Inquiries CRM</h2>
        <p class="text-xs text-slate-400">Track client inquiries for grand weddings, receptions, lawn sangeet, and destination packages</p>
      </div>

      <button
        @click="showInquiryModal = true"
        class="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 text-slate-950 font-bold text-xs shadow transition"
      >
        <span>+ Record New Inquiry</span>
      </button>
    </div>

    <!-- Inquiries Cards / Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Inquiry Code</th>
              <th class="py-3 px-4">Client / Organization</th>
              <th class="py-3 px-4">Target Venue</th>
              <th class="py-3 px-4">Proposed Date</th>
              <th class="py-3 px-4">Pax & Budget</th>
              <th class="py-3 px-4">Follow-up</th>
              <th class="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="inq in inquiries"
              :key="inq.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-mono font-bold text-brand-400">
                {{ inq.inquiryCode }}
              </td>
              <td class="py-3.5 px-4">
                <div class="font-semibold text-white">{{ inq.customerName }}</div>
                <div class="text-[11px] text-slate-400">{{ inq.phone }} • {{ inq.eventType }}</div>
              </td>
              <td class="py-3.5 px-4 text-slate-300 font-medium">
                {{ inq.targetVenue }}
              </td>
              <td class="py-3.5 px-4 text-white font-medium">
                {{ inq.proposedDate }}
              </td>
              <td class="py-3.5 px-4">
                <div class="font-bold text-white">{{ inq.expectedPax }} Pax</div>
                <div class="text-[11px] text-brand-400 font-mono">₹{{ inq.budgetEstimate?.toLocaleString('en-IN') }}</div>
              </td>
              <td class="py-3.5 px-4 text-amber-400">
                {{ inq.nextFollowUp }}
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full"
                  :class="{
                    'bg-sky-500/20 text-sky-300 border border-sky-500/40': inq.status === 'site_visit_scheduled',
                    'bg-amber-500/20 text-amber-300 border border-amber-500/40': inq.status === 'quoted',
                    'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40': inq.status === 'converted'
                  }"
                >
                  {{ inq.status.replace(/_/g, ' ') }}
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

const inquiries = ref([])
const showInquiryModal = ref(false)

const loadInquiries = async () => {
  try {
    const res = await extendedApi.getInquiries()
    if (res.success) inquiries.value = res.data
  } catch (err) {
    console.error('Failed to load inquiries:', err)
  }
}

onMounted(() => {
  loadInquiries()
})
</script>
