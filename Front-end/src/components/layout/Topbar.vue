<template>
  <header class="theme-nav-topbar h-16 px-6 flex items-center justify-between shrink-0 relative z-30 border-b">
    <!-- Breadcrumb / Page Title -->
    <div class="flex items-center space-x-3">
      <h2 class="text-lg font-bold tracking-tight flex items-center gap-2" :style="{ color: 'var(--nav-text)' }">
        {{ currentTitle }}
      </h2>
      <span
        class="text-xs px-2.5 py-0.5 rounded-full border font-medium flex items-center gap-1"
        :style="{
          backgroundColor: 'var(--card-inner-bg)',
          borderColor: 'var(--nav-border)',
          color: 'var(--nav-subtext)'
        }"
      >
        <span>📍</span> Surat, Gujarat
      </span>
    </div>

    <!-- Quick Status, Theme Switcher & Actions -->
    <div class="flex items-center space-x-3 sm:space-x-4">
      <!-- 🎨 Theme Switcher Symbol & Dropdown -->
      <ThemeSwitcher />

      <!-- Database & R2 Indicator Pills -->
      <div class="hidden xl:flex items-center space-x-2 text-xs">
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
      <div
        class="text-xs font-mono hidden lg:block px-3 py-1.5 rounded border"
        :style="{
          backgroundColor: 'var(--card-inner-bg)',
          borderColor: 'var(--nav-border)',
          color: 'var(--nav-subtext)'
        }"
      >
        {{ currentTime }}
      </div>

      <!-- Quick Action: New Booking -->
      <router-link
        to="/banquet"
        class="hidden sm:inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-lg shadow transition-all hover:scale-105"
        :style="{
          background: 'var(--accent-gradient)',
          color: 'var(--accent-text)'
        }"
      >
        <span>+ Book Banquet</span>
      </router-link>

      <!-- User Profile Avatar -->
      <div class="flex items-center space-x-2.5 pl-2 sm:pl-3 border-l" :style="{ borderColor: 'var(--nav-border)' }">
        <div
          class="w-8 h-8 rounded-full border font-bold flex items-center justify-center text-xs shadow"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--accent-color)',
            color: 'var(--accent-color)'
          }"
        >
          AD
        </div>
        <div class="hidden md:block text-left text-xs">
          <p class="font-bold leading-tight" :style="{ color: 'var(--nav-text)' }">Admin / Manager</p>
          <p class="text-[11px] font-medium" :style="{ color: 'var(--nav-subtext)' }">Prayosha Privilege</p>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import ThemeSwitcher from './ThemeSwitcher.vue'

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
