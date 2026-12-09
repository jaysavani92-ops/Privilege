<template>
  <nav
    class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[96vw] transition-all duration-300 ease-out"
    :class="visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'"
  >
    <div class="flex items-center gap-1 sm:gap-2 px-3 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.22)]">
      <!-- Left Dock Links -->
      <router-link
        v-for="item in leftItems"
        :key="item.path"
        :to="item.path"
        class="relative flex flex-col items-center justify-center px-2.5 sm:px-3.5 py-1.5 rounded-xl text-[10px] font-bold transition min-w-[54px] sm:min-w-[68px]"
        :class="$route.path === item.path
          ? 'text-slate-900 bg-amber-50/90 border border-amber-200/80'
          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent'"
      >
        <component
          :is="item.icon"
          class="w-4 h-4 mb-0.5"
          :class="$route.path === item.path ? 'text-amber-600' : 'text-slate-500'"
        />
        <span class="truncate">{{ item.label }}</span>
        <span
          v-if="$route.path === item.path"
          class="w-1.5 h-1.5 rounded-full bg-amber-500 absolute -top-0.5"
        ></span>
      </router-link>

      <!-- Center Prominent Modules App-Launcher Button -->
      <button
        @click="$emit('open-launcher')"
        class="mx-1 flex flex-col items-center justify-center group cursor-pointer"
        title="Open All 23 Modules (Ctrl+K)"
      >
        <div class="w-11 h-11 rounded-2xl bg-[#243859] group-hover:bg-[#334d7a] text-amber-400 flex items-center justify-center shadow-lg border-2 border-amber-400/50 transition transform group-hover:-translate-y-0.5">
          <LayoutGrid class="w-5 h-5" />
        </div>
        <span class="text-[9px] font-extrabold uppercase tracking-wider text-slate-700 mt-0.5">Modules</span>
      </button>

      <!-- Right Dock Links -->
      <router-link
        v-for="item in rightItems"
        :key="item.path"
        :to="item.path"
        class="relative flex flex-col items-center justify-center px-2.5 sm:px-3.5 py-1.5 rounded-xl text-[10px] font-bold transition min-w-[54px] sm:min-w-[68px]"
        :class="$route.path === item.path
          ? 'text-slate-900 bg-amber-50/90 border border-amber-200/80'
          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent'"
      >
        <component
          :is="item.icon"
          class="w-4 h-4 mb-0.5"
          :class="$route.path === item.path ? 'text-amber-600' : 'text-slate-500'"
        />
        <span class="truncate">{{ item.label }}</span>
        <span
          v-if="$route.path === item.path"
          class="w-1.5 h-1.5 rounded-full bg-amber-500 absolute -top-0.5"
        ></span>
      </router-link>
    </div>
  </nav>
</template>

<script setup>
import {
  LayoutDashboard,
  Smartphone,
  CalendarDays,
  LayoutGrid,
  Boxes,
  UserCheck,
  IndianRupee
} from 'lucide-vue-next'

defineProps({
  visible: { type: Boolean, default: true }
})

defineEmits(['open-launcher'])

const leftItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'POS', path: '/pos', icon: Smartphone },
  { label: 'Banquets', path: '/banquet', icon: CalendarDays }
]

const rightItems = [
  { label: 'Inventory', path: '/inventory', icon: Boxes },
  { label: 'Workforce', path: '/casual-labor', icon: UserCheck },
  { label: 'Accounts', path: '/accounts', icon: IndianRupee }
]
</script>
