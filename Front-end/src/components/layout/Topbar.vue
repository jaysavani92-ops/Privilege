<template>
  <header class="h-16 bg-slate-900 border-b border-slate-800 px-6 flex items-center justify-between shrink-0">
    <!-- Breadcrumb / Page Title -->
    <div class="flex items-center space-x-3">
      <h2 class="text-lg font-semibold text-white tracking-tight">
        {{ currentTitle }}
      </h2>
      <span class="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
        Surat, Gujarat
      </span>
    </div>

    <!-- Quick Status & Actions -->
    <div class="flex items-center space-x-4">
      <!-- Database & R2 Indicator Pills -->
      <div class="hidden md:flex items-center space-x-2 text-xs">
        <div class="px-2.5 py-1 rounded-md bg-emerald-950/70 border border-emerald-800/80 text-emerald-400 flex items-center gap-1.5 font-mono">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          Supabase DB
        </div>
        <div class="px-2.5 py-1 rounded-md bg-sky-950/70 border border-sky-800/80 text-sky-400 flex items-center gap-1.5 font-mono">
          <span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
          Cloudflare R2
        </div>
      </div>

      <!-- Live Clock -->
      <div class="text-xs font-mono text-slate-400 hidden lg:block bg-slate-950 px-3 py-1.5 rounded border border-slate-800">
        {{ currentTime }}
      </div>

      <!-- Quick Action: New Booking -->
      <router-link
        to="/banquet"
        class="inline-flex items-center space-x-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-slate-950 font-semibold shadow transition"
      >
        <span>+ Book Banquet</span>
      </router-link>

      <!-- User Profile Avatar -->
      <div class="flex items-center space-x-2.5 pl-3 border-l border-slate-800">
        <div class="w-8 h-8 rounded-full bg-brand-500/20 border border-brand-500/40 text-brand-300 font-bold flex items-center justify-center text-xs">
          AD
        </div>
        <div class="hidden sm:block text-left text-xs">
          <p class="font-medium text-slate-200 leading-tight">Admin / Manager</p>
          <p class="text-[11px] text-slate-300">Prayosha Privilege</p>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const currentTitle = computed(() => route.meta.title || 'ERP Overview')

const currentTime = ref('')

const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }) + ' | ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

let timer = null
onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>
