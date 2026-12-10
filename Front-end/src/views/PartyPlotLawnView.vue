<template>
  <div class="space-y-6">
    <!-- Hero Banner -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-start sm:items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center shrink-0">
          <Trees class="w-5 h-5" />
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Open Party Plot Lawn Management</h1>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
              Outdoor Event Arena
            </span>
          </div>
          <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
            45,000 Sq. Ft. landscaped lawn accommodating up to 2,500 guests for outdoor grand weddings, sangeet &amp; receptions
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <span class="text-xs text-slate-200 bg-white/10 border border-white/15 px-3 py-2 rounded-xl">
          Surat Sound Curfew: <strong class="text-amber-300">10:30 PM</strong>
        </span>
        <router-link
          to="/banquet"
          class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md transition"
        >
          + Book Lawn Event
        </router-link>
      </div>
    </div>

    <!-- Lawn Showcase Banner & Details -->
    <div
      v-for="lawn in lawns"
      :key="lawn.id"
      class="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-3 shadow-sm"
    >
      <div class="h-64 lg:h-auto relative bg-slate-100">
        <img v-if="lawn.imageUrl" :src="lawn.imageUrl" :alt="lawn.name" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
          <span class="text-xs font-mono font-bold text-emerald-300 bg-slate-950/90 px-3 py-1 rounded-xl border border-slate-700">
            Capacity: {{ lawn.capacityMin }} – {{ lawn.capacityMax }} Pax
          </span>
        </div>
      </div>

      <div class="p-6 lg:col-span-2 space-y-4 flex flex-col justify-between">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-lg font-extrabold text-slate-900">{{ lawn.name }}</h3>
            <span class="text-base font-extrabold text-amber-700 font-mono">
              ₹{{ (lawn.rentalRate || 0).toLocaleString('en-IN') }} / Session
            </span>
          </div>
          <p class="text-xs text-slate-600 mt-2 leading-relaxed">{{ lawn.description }}</p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs py-3 border-y border-slate-100">
          <div>
            <span class="text-slate-400 text-[11px]">Total Area</span>
            <p class="font-bold text-slate-900">{{ (lawn.lawnAreaSqft || 0).toLocaleString('en-IN') }} Sq. Ft.</p>
          </div>
          <div>
            <span class="text-slate-400 text-[11px]">Elevated Mandap</span>
            <p class="font-bold text-emerald-700">Included (RCC Stage)</p>
          </div>
          <div>
            <span class="text-slate-400 text-[11px]">DG Generator</span>
            <p class="font-bold text-emerald-700">100% Dual Backup</p>
          </div>
          <div>
            <span class="text-slate-400 text-[11px]">Sound Curfew</span>
            <p class="font-bold text-amber-700">{{ lawn.soundCurfew || '10:30 PM' }}</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-2">
            <span
              v-for="(f, i) in (lawn.features || [])"
              :key="i"
              class="text-xs bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg border border-emerald-200 font-semibold"
            >
              🌿 {{ f }}
            </span>
          </div>
          <router-link
            to="/banquet"
            class="px-4 py-2 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold transition"
          >
            Reserve Lawn &rarr;
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Trees } from 'lucide-vue-next'
import { extendedApi } from '@/api/extendedApi'

const lawns = ref([])

const loadLawns = async () => {
  try {
    const res = await extendedApi.getLawns()
    if (res.success) lawns.value = res.data
  } catch (err) {
    console.error('Failed to load lawns:', err)
  }
}

onMounted(() => {
  loadLawns()
})
</script>
