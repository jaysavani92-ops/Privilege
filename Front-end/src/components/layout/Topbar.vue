<template>
  <header
    class="theme-nav-topbar fixed top-0 inset-x-0 h-14 px-4 sm:px-6 flex items-center justify-between z-30 border-b transition-all duration-300 ease-out"
    :class="visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'"
  >
    <!-- Left: Brand Identity + Active Campus Context Selector -->
    <div class="flex items-center gap-3 min-w-0">
      <router-link to="/" class="flex items-center gap-2.5 shrink-0 group">
        <div
          class="w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs shadow-sm transition group-hover:scale-105"
          :style="{ background: 'var(--accent-gradient)', color: 'var(--accent-text)' }"
        >
          PP
        </div>
        <div class="hidden sm:flex items-center gap-1.5">
          <span class="text-sm font-extrabold tracking-tight text-white">Prayosha</span>
          <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
            Privilege
          </span>
        </div>
      </router-link>

      <!-- Campus Zone Switcher Pill (Matches reference topbar project selector) -->
      <div class="relative">
        <button
          @click="campusMenuOpen = !campusMenuOpen"
          class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-slate-100 transition cursor-pointer"
        >
          <MapPin class="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span class="truncate max-w-[140px] sm:max-w-[190px]">{{ authStore.activeCampus.short }}</span>
          <ChevronDown class="w-3.5 h-3.5 text-slate-400" />
        </button>

        <div v-if="campusMenuOpen" @click="campusMenuOpen = false" class="fixed inset-0 z-40"></div>
        <div
          v-if="campusMenuOpen"
          class="absolute left-0 mt-2 w-72 z-50 rounded-2xl bg-white border border-slate-200 shadow-2xl p-2 text-slate-900"
        >
          <div class="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            Active Campus Facility
          </div>
          <button
            v-for="ctx in CAMPUS_CONTEXTS"
            :key="ctx.id"
            @click="selectCampus(ctx.id)"
            class="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-semibold transition"
            :class="authStore.activeCampusId === ctx.id ? 'bg-amber-50 text-amber-900' : 'hover:bg-slate-50 text-slate-700'"
          >
            <span class="truncate">{{ ctx.name }}</span>
            <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">{{ ctx.badge }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Center/Right Quick Operational Shortcuts (Matches reference pill bar) -->
    <div class="hidden lg:flex items-center gap-1.5">
      <router-link
        v-for="pill in quickPills"
        :key="pill.path"
        :to="pill.path"
        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition"
        :class="isPillActive(pill.path)
          ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm font-bold'
          : pill.featured
            ? 'bg-amber-500/20 text-amber-200 border-amber-400/40 hover:bg-amber-500/30'
            : 'bg-white/10 text-slate-100 border-white/15 hover:bg-white/15 hover:text-white'"
      >
        <component :is="pill.icon" class="w-3.5 h-3.5" />
        <span>{{ pill.label }}</span>
      </router-link>
    </div>

    <!-- Right: Search Trigger, Theme, Status & User Session -->
    <div class="flex items-center gap-2">
      <button
        @click="$emit('open-launcher')"
        class="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs text-slate-200 transition cursor-pointer"
        title="Quick Jump to Any Module (Ctrl+K)"
      >
        <Search class="w-3.5 h-3.5 text-slate-300" />
        <span class="hidden xl:inline text-[11px]">Modules</span>
        <kbd class="text-[9px] px-1 py-0.5 rounded bg-white/10 text-slate-200 border border-white/15 font-mono">⌘K</kbd>
      </button>

      <ThemeSwitcher />

      <!-- User Profile & Sign Out -->
      <div class="flex items-center gap-2 pl-2 border-l border-white/15">
        <div class="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400/60 text-amber-300 font-bold flex items-center justify-center text-xs">
          {{ authStore.user?.initials || 'AD' }}
        </div>
        <div class="hidden xl:block text-left leading-tight">
          <p class="text-xs font-bold text-white truncate max-w-[110px]">{{ authStore.user?.name || 'Admin' }}</p>
          <p class="text-[10px] text-slate-300 truncate max-w-[110px]">{{ authStore.user?.role || 'Super Admin' }}</p>
        </div>
        <button
          @click="handleLogout"
          class="p-1.5 rounded-lg bg-white/10 hover:bg-rose-500/25 border border-white/15 hover:border-rose-400/50 text-slate-200 hover:text-rose-200 transition cursor-pointer"
          title="Sign Out"
        >
          <LogOut class="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  MapPin,
  ChevronDown,
  Smartphone,
  Tv,
  Zap,
  MessageSquare,
  UserCog,
  Search,
  LogOut
} from 'lucide-vue-next'
import ThemeSwitcher from './ThemeSwitcher.vue'
import { useAuthStore, CAMPUS_CONTEXTS } from '../../stores/authStore'

defineProps({
  visible: { type: Boolean, default: true }
})

defineEmits(['open-launcher'])

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const campusMenuOpen = ref(false)

const quickPills = [
  { label: 'POS Terminal', path: '/pos', icon: Smartphone },
  { label: 'Kitchen KDS', path: '/kds', icon: Tv },
  { label: 'Super Core', path: '/admin-console', icon: Zap, featured: true },
  { label: 'WhatsApp', path: '/communication-gateway', icon: MessageSquare },
  { label: 'Staff & PIN', path: '/users', icon: UserCog }
]

const isPillActive = (path) => route.path === path

const selectCampus = (id) => {
  authStore.setCampus(id)
  campusMenuOpen.value = false
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
