<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">GST Invoices & Financial Receipts</h2>
        <p class="text-xs text-slate-400">GST-compliant tax invoices for Restaurant Dine-In and Banquet Events</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs text-slate-400 font-mono">
          GSTIN: <span class="text-brand-300 font-semibold">24AAECP1234F1Z8</span> (Gujarat)
        </span>
      </div>
    </div>

    <!-- Invoices Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Invoice #</th>
              <th class="py-3 px-4">Type</th>
              <th class="py-3 px-4">Customer / Guest</th>
              <th class="py-3 px-4">Reference Title</th>
              <th class="py-3 px-4">Tax (CGST+SGST 5%)</th>
              <th class="py-3 px-4">Total Amount</th>
              <th class="py-3 px-4">Payment Mode</th>
              <th class="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="inv in invoices"
              :key="inv.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-mono font-bold text-brand-400">
                {{ inv.invoiceNumber }}
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2 py-0.5 rounded"
                  :class="inv.type === 'banquet' ? 'bg-brand-500/15 text-brand-300 border border-brand-500/30' : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'"
                >
                  {{ inv.type }}
                </span>
              </td>
              <td class="py-3.5 px-4">
                <div class="font-semibold text-white">{{ inv.customerName }}</div>
                <div class="text-[11px] text-slate-400">{{ inv.customerPhone }}</div>
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                {{ inv.referenceTitle }}
              </td>
              <td class="py-3.5 px-4 font-mono text-slate-300">
                ₹{{ (inv.cgst + inv.sgst).toFixed(2) }}
              </td>
              <td class="py-3.5 px-4 font-bold text-white text-sm">
                ₹{{ inv.total.toLocaleString('en-IN') }}
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                {{ inv.paymentMode }}
              </td>
              <td class="py-3.5 px-4 text-right">
                <button
                  @click="openInvoiceModal(inv)"
                  class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-brand-300 text-xs font-semibold"
                >
                  View Bill
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Invoice Print Modal -->
    <div
      v-if="activeInvoice"
      class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div class="bg-white text-slate-900 rounded-2xl w-full max-w-xl p-8 space-y-6 shadow-2xl">
        <!-- Invoice Header -->
        <div class="flex items-start justify-between border-b pb-4">
          <div>
            <h2 class="text-2xl font-bold tracking-tight text-slate-950">PRAYOSHA PRIVILEGE</h2>
            <p class="text-xs text-slate-600">Restaurant & Luxury Banquet Halls</p>
            <p class="text-xs text-slate-500 mt-1">Dumas Road, Piplod, Surat, Gujarat - 395007</p>
            <p class="text-xs text-slate-500 font-mono">GSTIN: 24AAECP1234F1Z8 • Food SAC: 996331</p>
          </div>
          <div class="text-right">
            <span class="text-xs font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
              Tax Invoice
            </span>
            <p class="text-sm font-mono font-bold text-slate-900 mt-2">{{ activeInvoice.invoiceNumber }}</p>
            <p class="text-xs text-slate-500">{{ activeInvoice.date }}</p>
          </div>
        </div>

        <!-- Bill To -->
        <div class="bg-slate-50 p-3 rounded-lg text-xs space-y-1">
          <p class="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">Billed To:</p>
          <p class="font-bold text-slate-900 text-sm">{{ activeInvoice.customerName }}</p>
          <p class="text-slate-600">{{ activeInvoice.customerPhone }}</p>
        </div>

        <!-- Description Table -->
        <div class="border rounded-lg overflow-hidden text-xs">
          <table class="w-full text-left">
            <thead class="bg-slate-100 text-slate-700 font-semibold border-b">
              <tr>
                <th class="p-3">Description</th>
                <th class="p-3 text-right">Taxable Value</th>
              </tr>
            </thead>
            <tbody class="divide-y">
              <tr>
                <td class="p-3">
                  <p class="font-medium text-slate-900">{{ activeInvoice.referenceTitle }}</p>
                  <p class="text-[11px] text-slate-500 capitalize">{{ activeInvoice.type }} Services</p>
                </td>
                <td class="p-3 text-right font-mono font-semibold">
                  ₹{{ activeInvoice.subtotal.toFixed(2) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Taxes & Totals -->
        <div class="space-y-1.5 text-xs text-slate-700 border-t pt-3">
          <div class="flex justify-between">
            <span>CGST (2.5%):</span>
            <span class="font-mono">₹{{ activeInvoice.cgst.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between">
            <span>SGST (2.5%):</span>
            <span class="font-mono">₹{{ activeInvoice.sgst.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-base font-bold text-slate-950 pt-2 border-t">
            <span>Total Payable Amount:</span>
            <span class="text-brand-700">₹{{ activeInvoice.total.toLocaleString('en-IN') }}</span>
          </div>
          <div class="text-[11px] text-slate-500 pt-1">
            Payment Mode: <span class="font-semibold text-slate-800">{{ activeInvoice.paymentMode }}</span>
          </div>
        </div>

        <!-- Modal Actions -->
        <div class="flex justify-end space-x-3 pt-3 border-t">
          <button
            @click="activeInvoice = null"
            class="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs"
          >
            Close
          </button>
          <button
            @click="printInvoice"
            class="px-5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs"
          >
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { billingApi } from '@/api/billingApi'

const invoices = ref([])
const activeInvoice = ref(null)

const loadInvoices = async () => {
  try {
    const res = await billingApi.getInvoices()
    if (res.success) {
      invoices.value = res.data
    }
  } catch (err) {
    console.error('Failed to load invoices:', err)
  }
}

const openInvoiceModal = (inv) => {
  activeInvoice.value = inv
}

const printInvoice = () => {
  window.print()
}

onMounted(() => {
  loadInvoices()
})
</script>
