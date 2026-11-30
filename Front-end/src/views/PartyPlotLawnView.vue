<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl font-bold text-white tracking-tight">Open Party Plot Lawn Management</h2>
          <span class="text-xs bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-mono">
            Outdoor Event Arena
          </span>
        </div>
        <p class="text-xs text-slate-400 mt-1">
          45,000 Sq. Ft. landscaped lawn accommodating up to 2,500 guests for outdoor grand weddings, sangeet, and reception parties.
        </p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs text-slate-300 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
          Surat Sound Curfew: <strong class="text-brand-300">10:30 PM</strong>
        </span>
      </div>
    </div>

    <!-- Lawn Showcase Banner & Details -->
    <div
      v-for="lawn in lawns"
      :key="lawn.id"
      class="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-3"
    >
      <div class="h-64 lg:h-auto relative bg-slate-950">
        <img :src="lawn.imageUrl" :alt="lawn.name" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
          <span class="text-xs font-mono font-bold text-emerald-400 bg-slate-950/90 px-3 py-1 rounded border border-slate-800">
            Capacity: {{ lawn.capacityMin }} - {{ lawn.capacityMax }} Pax
          </span>
        </div>
      </div>

      <div class="p-6 lg:col-span-2 space-y-4 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-bold text-white">{{ lawn.name }}</h3>
            <span class="text-base font-bold text-brand-400 font-mono">₹{{ lawn.rentalRate.toLocaleString('en-IN') }} / Session</span>
          </div>
          <p class="text-xs text-slate-400 mt-2 leading-relaxed">{{ lawn.description }}</p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs py-3 border-y border-slate-800">
          <div>
            <span class="text-slate-400">Total Area:</span>
            <p class="font-bold text-white">{{ lawn.lawnAreaSqft.toLocaleString('en-IN') }} Sq. Ft.</p>
          </div>
          <div>
            <span class="text-slate-400">Elevated Mandap:</span>
            <p class="font-bold text-emerald-400">Included (RCC Stage)</p>
          </div>
          <div>
            <span class="text-slate-400">DG Generator:</span>
            <p class="font-bold text-emerald-400">100% Dual Backup</p>
          </div>
          <div>
            <span class="text-slate-400">Heavy Entry:</span>
            <p class="font-bold text-white">Staging Crane Access</p>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <span
            v-for="(f, i) in lawn.features"
            :key="i"
            class="text-xs bg-slate-950 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-800"
          >
            🌿 {{ f }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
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
