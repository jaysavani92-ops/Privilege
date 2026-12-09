<template>
  <div class="relative h-screen w-screen overflow-hidden font-sans" :style="{ backgroundColor: 'var(--app-bg)' }">
    <!-- Sleek Topbar (Auto-hides on downward scroll, reappears on upward scroll) -->
    <Topbar
      :visible="barsVisible"
      @open-launcher="openLauncher"
    />

    <!-- Main Content Stage -->
    <main
      ref="mainRef"
      @scroll.capture.passive="handleScroll"
      class="h-full w-full overflow-y-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 relative"
    >
      <div class="max-w-[1400px] mx-auto">
        <slot />
      </div>
    </main>

    <!-- Floating Bottom Dock (Auto-hides on downward scroll, reappears on upward scroll) -->
    <BottomDock
      :visible="barsVisible"
      @open-launcher="openLauncher"
    />

    <!-- Centered All-Modules App Launcher Modal -->
    <ModulesLauncherModal v-model="launcherOpen" />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Topbar from './Topbar.vue'
import BottomDock from './BottomDock.vue'
import ModulesLauncherModal from './ModulesLauncherModal.vue'
import { useThemeStore } from '../../stores/themeStore'

const route = useRoute()
const themeStore = useThemeStore()
const launcherOpen = ref(false)
const barsVisible = ref(true)
const mainRef = ref(null)

// Track last scrollTop per scrollable container so both <main> and inner POS/table grids work smoothly
const lastScrollMap = new WeakMap()

const openLauncher = () => {
  barsVisible.value = true
  launcherOpen.value = true
}

const handleScroll = (event) => {
  if (launcherOpen.value) {
    barsVisible.value = true
    return
  }

  const target = event.target
  if (!target || typeof target.scrollTop !== 'number') return
  // Ignore horizontal-only strips or tiny containers
  if (target.scrollHeight <= target.clientHeight + 24 || target.clientHeight < 180) return

  const currentTop = target.scrollTop
  const prevTop = lastScrollMap.get(target) ?? currentTop
  const delta = currentTop - prevTop
  lastScrollMap.set(target, currentTop)

  if (currentTop <= 24) {
    barsVisible.value = true
    return
  }

  if (delta > 8 && currentTop > 48) {
    barsVisible.value = false
  } else if (delta < -6) {
    barsVisible.value = true
  }
}

watch(() => route.fullPath, () => {
  barsVisible.value = true
  if (mainRef.value) {
    mainRef.value.scrollTop = 0
    lastScrollMap.set(mainRef.value, 0)
  }
})

onMounted(() => {
  themeStore.applyThemeToDom(themeStore.currentThemeId)
})
</script>
