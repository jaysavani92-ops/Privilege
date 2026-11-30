<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Campus Management & Property Zones</h2>
        <p class="text-xs text-slate-400">Multi-facility master plan of the Prayosha Privilege land & grounds in Surat</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-lg">
          📍 Dumas Road, Surat • 100% Operational
        </span>
      </div>
    </div>

    <!-- Campus Zones Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="zone in zones"
        :key="zone.id"
        class="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 flex flex-col justify-between"
      >
        <div>
          <div class="flex items-center justify-between">
            <span class="text-xs uppercase font-mono font-bold text-brand-400">{{ zone.type.replace('_', ' ') }}</span>
            <span
              class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
              :class="zone.status === 'operational' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-sky-500/20 text-sky-300'"
            >
              {{ zone.status.replace('_', ' ') }}
            </span>
          </div>

          <h3 class="text-sm font-bold text-white mt-2">{{ zone.name }}</h3>

          <div class="grid grid-cols-2 gap-2 text-xs py-3 border-y border-slate-800 mt-3">
            <div>
              <span class="text-slate-400">Guest Capacity:</span>
              <p class="font-bold text-white">{{ zone.capacity.toLocaleString('en-IN') }} Pax</p>
            </div>
            <div>
              <span class="text-slate-400">Area:</span>
              <p class="font-bold text-slate-200">{{ zone.areaSqft.toLocaleString('en-IN') }} Sq. Ft.</p>
            </div>
          </div>
        </div>

        <div class="pt-2 text-xs text-slate-400 flex items-center justify-between">
          <span>In-Charge: <strong class="text-slate-300">{{ zone.inCharge }}</strong></span>
          <span class="text-brand-400 font-semibold cursor-pointer hover:underline">Inspect Zone &rarr;</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { extendedApi } from '@/api/extendedApi'

const zones = ref([])

const loadCampus = async () => {
  try {
    const res = await extendedApi.getCampusZones()
    if (res.success) zones.value = res.data
  } catch (err) {
    console.error('Failed to load campus:', err)
  }
}

onMounted(() => {
  loadCampus()
})
</script>
