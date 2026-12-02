<template>
  <div class="flex h-screen w-screen overflow-hidden font-sans" :style="{ backgroundColor: 'var(--app-bg)' }">
    <!-- Theme Sidebar -->
    <Sidebar />

    <!-- Content Area -->
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <!-- Theme Topbar with Switcher Symbol -->
      <Topbar />

      <!-- Main Content Stage -->
      <main class="flex-1 overflow-y-auto p-6 relative">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import Sidebar from './Sidebar.vue'
import Topbar from './Topbar.vue'
import { useThemeStore } from '../../stores/themeStore'

const themeStore = useThemeStore()

onMounted(() => {
  themeStore.applyThemeToDom(themeStore.currentThemeId)
})
</script>
