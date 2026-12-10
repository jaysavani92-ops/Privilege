<template>
  <div class="space-y-6">
    <!-- Hero Command Banner -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-start sm:items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-md">
          <Boxes class="w-5 h-5" />
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Fixed &amp; Event Asset Management</h1>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
              Module 16 • Supabase Synced
            </span>
          </div>
          <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
            Track 1,200+ banquet chairs, silver chafing sets, JBL sound systems, kitchen equipment &amp; DG sets
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <span class="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-mono text-amber-300">
          Total Value: ₹{{ totalValuation.toLocaleString('en-IN') }}
        </span>
        <router-link
          to="/admin-console"
          class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md transition"
        >
          + Manage Assets in Super Core
        </router-link>
      </div>
    </div>

    <!-- Assets Table -->
    <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden p-5 sm:p-6 space-y-4 shadow-sm">
      <div class="overflow-x-auto border border-slate-200 rounded-xl">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
            <tr>
              <th class="py-3 px-4">Asset Tag &amp; Photo</th>
              <th class="py-3 px-4">Item, Model &amp; Serial</th>
              <th class="py-3 px-4">Category &amp; Vendor</th>
              <th class="py-3 px-4">Quantity</th>
              <th class="py-3 px-4">Location &amp; Service</th>
              <th class="py-3 px-4">Condition</th>
              <th class="py-3 px-4 text-right">Valuation (₹)</th>
              <th class="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr
              v-for="ast in assets"
              :key="ast.id"
              class="hover:bg-slate-50/70 transition"
            >
              <td class="py-3.5 px-4">
                <div class="flex items-center gap-2.5">
                  <a v-if="ast.photoUrl" :href="ast.photoUrl" target="_blank" class="w-9 h-9 rounded-lg border border-slate-200 overflow-hidden shrink-0">
                    <img :src="ast.photoUrl" :alt="ast.name" class="w-full h-full object-cover" />
                  </a>
                  <span class="font-mono font-extrabold text-amber-700">{{ ast.assetTag }}</span>
                </div>
              </td>
              <td class="py-3.5 px-4">
                <div class="font-bold text-slate-900">{{ ast.name }}</div>
                <div v-if="ast.modelNumber || ast.serialNumber" class="text-[10px] font-mono text-slate-500">
                  {{ [ast.modelNumber ? `Model: ${ast.modelNumber}` : '', ast.serialNumber ? `SN: ${ast.serialNumber}` : ''].filter(Boolean).join(' • ') }}
                </div>
              </td>
              <td class="py-3.5 px-4">
                <div class="text-slate-700 font-semibold">{{ ast.category }}</div>
                <div v-if="ast.vendor" class="text-[10px] text-sky-700 font-bold">{{ ast.vendor }}</div>
              </td>
              <td class="py-3.5 px-4 font-mono font-bold text-slate-900">
                {{ (ast.quantity || 0).toLocaleString('en-IN') }}
              </td>
              <td class="py-3.5 px-4">
                <div class="text-slate-600">{{ ast.location }}</div>
                <div v-if="ast.nextServiceDue" class="text-[10px] font-mono text-amber-700">Service: {{ ast.nextServiceDue }}</div>
                <div v-if="ast.amcAmount > 0 && ast.amcCycle !== 'none'" class="text-[10px] font-mono text-purple-700 font-bold">
                  AMC: ₹{{ ast.amcAmount.toLocaleString('en-IN') }}/{{ ast.amcCycle.replace('_', '-') }}
                </div>
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border"
                  :class="ast.condition === 'needs_repair' || ast.condition === 'condemned'
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'"
                >
                  {{ (ast.condition || 'good').replace('_', ' ') }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-right font-mono font-extrabold text-slate-900">
                ₹{{ (ast.cost || 0).toLocaleString('en-IN') }}
              </td>
              <td class="py-3.5 px-4 text-right">
                <button
                  @click="openAssetWhatsApp(ast)"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[11px] font-bold cursor-pointer"
                  title="WhatsApp Vendor"
                >
                  <MessageCircle class="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Situation Picker & Live WhatsApp Preview Modal -->
    <div
      v-if="waModalAsset"
      class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      @click.self="waModalAsset = null"
    >
      <div class="bg-white border border-slate-200 rounded-3xl w-full max-w-xl p-6 space-y-4 shadow-2xl my-8">
        <div class="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 class="text-base font-extrabold text-slate-900">
              WhatsApp Vendor — {{ waModalAsset.assetTag }} ({{ waModalAsset.name }})
            </h3>
            <p class="text-xs text-slate-500">
              Vendor: <strong>{{ waModalAsset.vendor || 'Select contact manually in WhatsApp' }}</strong>
            </p>
          </div>
          <button @click="waModalAsset = null" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer">
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="space-y-1.5">
          <label class="block text-[11px] font-bold text-slate-600 uppercase">1. Choose Situation</label>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              v-for="tpl in waTemplates"
              :key="'m16-pick-' + tpl.id"
              @click="selectModalWaSituation(tpl.id)"
              class="p-2.5 rounded-xl border text-left text-xs font-bold transition cursor-pointer"
              :class="waModalSituationId === tpl.id
                ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'"
            >
              {{ tpl.label }}
            </button>
          </div>
        </div>

        <div class="space-y-1.5">
          <label class="block text-[11px] font-bold text-slate-600 uppercase">2. Pre-Drafted Message (Editable)</label>
          <textarea
            v-model="waModalDraftText"
            rows="8"
            class="w-full p-3 rounded-xl bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
          ></textarea>
        </div>

        <div class="flex justify-end gap-2 pt-1">
          <button @click="waModalAsset = null" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold cursor-pointer">
            Cancel
          </button>
          <button
            @click="launchAssetWhatsApp"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-sm cursor-pointer"
          >
            <MessageCircle class="w-4 h-4" />
            <span>Open WhatsApp &amp; Send</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Boxes, MessageCircle, X } from 'lucide-vue-next'
import { extendedApi } from '@/api/extendedApi'
import { superCoreApi } from '@/api/superCoreApi'

const assets = ref([])
const waTemplates = ref([])
const waModalAsset = ref(null)
const waModalSituationId = ref('stopped_functioning')
const waModalDraftText = ref('')

const totalValuation = computed(() =>
  assets.value.reduce((sum, a) => sum + (Number(a.cost) || 0), 0)
)

const renderAssetTemplate = (tplText, ast) => {
  const amcPlan = ast.amcAmount > 0 && ast.amcCycle !== 'none'
    ? `₹${Number(ast.amcAmount).toLocaleString('en-IN')} (${(ast.amcCycle || '').replace('_', '-')})`
    : 'N/A'
  const map = {
    businessName: 'Prayosha Privilege (Surat)',
    assetTag: ast.assetTag || '',
    name: ast.name || '',
    quantity: String(ast.quantity || 1),
    modelNumber: ast.modelNumber || 'N/A',
    serialNumber: ast.serialNumber || 'N/A',
    location: ast.location || 'Campus Store',
    condition: (ast.condition || 'good').replace('_', ' ').toUpperCase(),
    vendor: ast.vendor || 'Vendor',
    amcPlan,
    nextServiceDue: ast.nextServiceDue || 'As soon as possible',
    warrantyExpiry: ast.warrantyExpiry || 'N/A',
    invoiceNumber: ast.invoiceNumber || 'N/A',
    notes: ast.notes || 'None',
    photoUrl: ast.photoUrl || 'Not attached'
  }
  return (tplText || '').replace(/\{\{(\w+)\}\}/g, (_, key) => map[key] ?? '')
}

const selectModalWaSituation = (sitId) => {
  waModalSituationId.value = sitId
  const tpl = waTemplates.value.find(t => t.id === sitId)
  if (tpl && waModalAsset.value) {
    waModalDraftText.value = renderAssetTemplate(tpl.template, waModalAsset.value)
  }
}

const openAssetWhatsApp = (ast) => {
  waModalAsset.value = ast
  const defaultSit = (ast.condition === 'needs_repair' || ast.condition === 'condemned')
    ? 'stopped_functioning'
    : 'amc_checkup'
  selectModalWaSituation(defaultSit)
}

const launchAssetWhatsApp = () => {
  window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(waModalDraftText.value || '')}`, '_blank', 'noopener,noreferrer')
  waModalAsset.value = null
}

const loadAssets = async () => {
  try {
    const [aRes, tRes] = await Promise.all([
      extendedApi.getAssets(),
      superCoreApi.getWhatsappTemplates()
    ])
    if (aRes.success) assets.value = aRes.data
    if (tRes.success) waTemplates.value = tRes.data
  } catch (err) {
    console.error('Failed to load assets:', err)
  }
}

onMounted(() => {
  loadAssets()
})
</script>
