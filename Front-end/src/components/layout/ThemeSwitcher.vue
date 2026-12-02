<template>
  <div class="relative">
    <!-- Topbar Trigger Symbol & Quick Cycle -->
    <div class="flex items-center space-x-1.5">
      <!-- Main Theme Selector Trigger Button -->
      <button
        @click="isOpen = !isOpen"
        class="group flex items-center space-x-2 px-3 py-1.5 rounded-lg border transition-all duration-200 cursor-pointer shadow-sm hover:scale-[1.02]"
        :style="{
          backgroundColor: 'var(--card-inner-bg)',
          borderColor: 'var(--nav-border)',
          color: 'var(--nav-text)'
        }"
        title="Choose ERP Theme (5 Distinct Designs)"
      >
        <!-- Palette Symbol -->
        <div class="relative flex items-center justify-center">
          <Palette class="w-4 h-4 transition-transform group-hover:rotate-12" :style="{ color: 'var(--accent-color)' }" />
          <span
            class="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full"
            :style="{ backgroundColor: 'var(--accent-color)' }"
          ></span>
        </div>

        <div class="hidden sm:flex flex-col text-left">
          <span class="text-[9px] uppercase tracking-wider font-bold opacity-70 leading-none">Theme</span>
          <span class="text-xs font-bold leading-tight flex items-center gap-1">
            {{ activeTheme.name }}
          </span>
        </div>

        <ChevronDown
          class="w-3.5 h-3.5 opacity-60 transition-transform duration-200"
          :class="{ 'rotate-180': isOpen }"
        />
      </button>

      <!-- Quick 1-Click Cycle Button -->
      <button
        @click="themeStore.cycleTheme"
        class="p-1.5 rounded-lg border transition-all duration-200 hover:scale-105 cursor-pointer"
        :style="{
          backgroundColor: 'var(--card-inner-bg)',
          borderColor: 'var(--nav-border)',
          color: 'var(--nav-text)'
        }"
        title="Quick Cycle to Next Theme"
      >
        <Sparkles class="w-3.5 h-3.5" :style="{ color: 'var(--accent-color)' }" />
      </button>
    </div>

    <!-- Backdrop Click to Close -->
    <div
      v-if="isOpen"
      @click="isOpen = false"
      class="fixed inset-0 z-40 bg-black/40"
    ></div>

    <!-- Theme Dropdown Panel -->
    <div
      v-if="isOpen"
      class="absolute right-0 mt-2.5 w-96 max-w-[92vw] z-50 rounded-2xl shadow-2xl border overflow-hidden animate-in fade-in duration-150"
      :style="{
        backgroundColor: 'var(--card-bg)',
        borderColor: 'var(--card-border)',
        color: 'var(--text-primary)'
      }"
    >
      <!-- Dropdown Header -->
      <div
        class="px-5 py-3.5 border-b flex items-center justify-between"
        :style="{
          backgroundColor: 'var(--card-inner-bg)',
          borderColor: 'var(--border-subtle)'
        }"
      >
        <div>
          <div class="flex items-center space-x-2">
            <Palette class="w-4 h-4" :style="{ color: 'var(--accent-color)' }" />
            <h3 class="text-sm font-bold tracking-tight">Select Theme (5 Designs)</h3>
          </div>
          <p class="text-[11px] opacity-75 mt-0.5">
            Compare 5 distinct color & design philosophies
          </p>
        </div>
        <button
          @click="isOpen = false"
          class="p-1 rounded-lg opacity-70 hover:opacity-100 transition"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <!-- Theme List (All 5 Themes) -->
      <div class="p-3 space-y-2.5 max-h-[72vh] overflow-y-auto">
        <div
          v-for="(theme, index) in themeStore.themes"
          :key="theme.id"
          @click="selectTheme(theme.id)"
          class="group relative rounded-xl p-3 border transition-all duration-200 cursor-pointer flex flex-col space-y-2 hover:scale-[1.01]"
          :class="themeStore.currentThemeId === theme.id ? 'ring-2' : ''"
          :style="{
            backgroundColor: themeStore.currentThemeId === theme.id ? 'var(--card-inner-bg)' : 'transparent',
            borderColor: themeStore.currentThemeId === theme.id ? theme.accentColor : 'var(--border-subtle)',
            ringColor: themeStore.currentThemeId === theme.id ? theme.accentColor : 'transparent'
          }"
        >
          <!-- Top Row: Index Badge, Name, Mode & Active Indicator -->
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-2.5">
              <!-- Number & Icon Badge -->
              <div
                class="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shadow-sm"
                :style="{
                  backgroundColor: theme.appBg,
                  color: theme.accentColor,
                  border: `1px solid ${theme.accentColor}50`
                }"
              >
                <component :is="getIcon(theme.icon)" class="w-3.5 h-3.5" />
              </div>

              <div>
                <div class="flex items-center space-x-1.5">
                  <span class="text-xs font-bold leading-tight">
                    {{ index + 1 }}. {{ theme.name }}
                  </span>
                </div>
                <span class="text-[10px] font-semibold" :style="{ color: theme.accentColor }">
                  {{ theme.mode }} • {{ theme.tagline }}
                </span>
              </div>
            </div>

            <!-- Active Check Badge -->
            <div
              v-if="themeStore.currentThemeId === theme.id"
              class="px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center space-x-1 shadow-sm"
              :style="{
                backgroundColor: `${theme.accentColor}20`,
                color: theme.accentColor,
                border: `1px solid ${theme.accentColor}60`
              }"
            >
              <Check class="w-3 h-3" />
              <span>ACTIVE</span>
            </div>
            <div v-else class="text-[11px] opacity-60 group-hover:opacity-100 font-medium">
              Click to Apply
            </div>
          </div>

          <!-- Color Swatches & Badges -->
          <div class="flex items-center justify-between pt-1 border-t" :style="{ borderColor: 'var(--border-subtle)' }">
            <!-- 3 Swatches -->
            <div class="flex items-center space-x-2 text-[10px]">
              <span class="text-[9px] uppercase tracking-wider font-semibold opacity-70">Palette:</span>
              <div class="flex items-center -space-x-1">
                <!-- App BG Swatch -->
                <div
                  class="w-4 h-4 rounded-full border border-black/20 shadow-sm"
                  :style="{ backgroundColor: theme.swatches[0] }"
                  title="App Background"
                ></div>
                <!-- Card BG Swatch -->
                <div
                  class="w-4 h-4 rounded-full border border-black/20 shadow-sm"
                  :style="{ backgroundColor: theme.swatches[1] }"
                  title="Card Background"
                ></div>
                <!-- Accent Swatch -->
                <div
                  class="w-4 h-4 rounded-full border border-black/20 shadow-sm"
                  :style="{ backgroundColor: theme.swatches[2] }"
                  title="Accent Color"
                ></div>
              </div>
            </div>

            <span
              class="text-[10px] font-semibold px-2 py-0.5 rounded-full border"
              :style="{
                backgroundColor: 'var(--card-inner-bg)',
                borderColor: 'var(--border-subtle)'
              }"
            >
              {{ theme.badge }}
            </span>
          </div>

          <!-- Description -->
          <p class="text-[10.5px] opacity-80 leading-relaxed">
            {{ theme.description }}
          </p>
        </div>
      </div>

      <!-- Dropdown Footer -->
      <div
        class="px-5 py-3 border-t flex items-center justify-between text-xs"
        :style="{
          backgroundColor: 'var(--card-inner-bg)',
          borderColor: 'var(--border-subtle)'
        }"
      >
        <span class="text-[11px] opacity-75">✨ Click any theme to switch live</span>
        <button
          @click="themeStore.cycleTheme"
          class="font-bold text-xs transition flex items-center space-x-1"
          :style="{ color: 'var(--accent-color)' }"
        >
          <span>Cycle Next</span>
          <span>&rarr;</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  Palette,
  Sparkles,
  Check,
  ChevronDown,
  X,
  Crown,
  Trees,
  Zap,
  Sun
} from 'lucide-vue-next'
import { useThemeStore } from '../../stores/themeStore'

const themeStore = useThemeStore()
const isOpen = ref(false)

const activeTheme = computed(() => themeStore.currentTheme())

const selectTheme = (id) => {
  themeStore.setCategoryTheme(id)
}

const getIcon = (iconName) => {
  switch (iconName) {
    case 'Crown': return Crown
    case 'Trees': return Trees
    case 'Zap': return Zap
    case 'Sun': return Sun
    default: return Sparkles
  }
}
</script>
