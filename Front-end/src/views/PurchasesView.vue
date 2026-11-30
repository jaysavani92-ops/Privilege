<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Purchase Management & Approved Vendors</h2>
        <p class="text-xs text-slate-400">Manage raw material procurement, purchase orders (PO), and Surat vendor partners</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-lg">
          {{ vendors.length }} Active Approved Vendors
        </span>
      </div>
    </div>

    <!-- PO List Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold text-white">Recent Purchase Orders (PO)</h3>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">PO Number</th>
              <th class="py-3 px-4">Vendor Partner</th>
              <th class="py-3 px-4">Items Summary</th>
              <th class="py-3 px-4">Total Amount</th>
              <th class="py-3 px-4">Expected Date</th>
              <th class="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="po in purchaseOrders"
              :key="po.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-mono font-bold text-brand-400">
                {{ po.poNumber }}
              </td>
              <td class="py-3.5 px-4 font-semibold text-white">
                {{ po.vendorName }}
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                <span v-for="(it, i) in po.items" :key="i" class="inline-block mr-2">
                  {{ it.itemName }} ({{ it.qty }} {{ it.unit }})
                </span>
              </td>
              <td class="py-3.5 px-4 font-bold text-white font-mono">
                ₹{{ po.totalAmount.toLocaleString('en-IN') }}
              </td>
              <td class="py-3.5 px-4 text-slate-400">
                {{ po.expectedDate }}
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full"
                  :class="po.status === 'received' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'"
                >
                  {{ po.status }}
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

const vendors = ref([])
const purchaseOrders = ref([])

const loadPurchases = async () => {
  try {
    const [venRes, poRes] = await Promise.all([
      extendedApi.getVendors(),
      extendedApi.getPurchases()
    ])
    if (venRes.success) vendors.value = venRes.data
    if (poRes.success) purchaseOrders.value = poRes.data
  } catch (err) {
    console.error('Failed to load purchases:', err)
  }
}

onMounted(() => {
  loadPurchases()
})
</script>
