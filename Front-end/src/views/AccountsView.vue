<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Accounts & Financial Ledger</h2>
        <p class="text-xs text-slate-400">Track restaurant cash drawers, banquet advance receipts, vendor payouts, and expenses</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-lg font-mono">
          Net Cashflow Positive
        </span>
      </div>
    </div>

    <!-- Ledger Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Voucher #</th>
              <th class="py-3 px-4">Type</th>
              <th class="py-3 px-4">Category</th>
              <th class="py-3 px-4">Particulars / Ref</th>
              <th class="py-3 px-4">Payment Mode</th>
              <th class="py-3 px-4">Date</th>
              <th class="py-3 px-4 text-right">Amount (₹)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="entry in ledger"
              :key="entry.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-mono font-bold text-brand-400">
                {{ entry.voucherNumber }}
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2 py-0.5 rounded"
                  :class="entry.type === 'income' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'"
                >
                  {{ entry.type }}
                </span>
              </td>
              <td class="py-3.5 px-4 font-semibold text-white">
                {{ entry.category }}
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                {{ entry.ref }}
              </td>
              <td class="py-3.5 px-4 text-slate-400">
                {{ entry.mode }}
              </td>
              <td class="py-3.5 px-4 text-slate-400">
                {{ entry.date }}
              </td>
              <td class="py-3.5 px-4 text-right font-mono font-bold text-sm" :class="entry.type === 'income' ? 'text-emerald-400' : 'text-rose-400'">
                {{ entry.type === 'income' ? '+' : '-' }}₹{{ entry.amount.toLocaleString('en-IN') }}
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

const ledger = ref([])

const loadLedger = async () => {
  try {
    const res = await extendedApi.getAccountsLedger()
    if (res.success) ledger.value = res.data
  } catch (err) {
    console.error('Failed to load accounts ledger:', err)
  }
}

onMounted(() => {
  loadLedger()
})
</script>
