<template>
  <div>
    <LoginView v-if="!authStore.isAuthenticated || $route.path === '/login'" />
    <AppLayout v-else>
      <router-view />
    </AppLayout>
    <ToastStack />
  </div>
</template>

<script setup>
import { onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AppLayout from './components/layout/AppLayout.vue'
import LoginView from './views/LoginView.vue'
import ToastStack from './components/common/ToastStack.vue'
import { useErpStore } from './stores/erpStore'
import { useAuthStore } from './stores/authStore'
import { useThemeStore } from './stores/themeStore'

const erpStore = useErpStore()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const router = useRouter()
const route = useRoute()

onMounted(() => {
  themeStore.applyThemeToDom(themeStore.currentThemeId)
  if (authStore.isAuthenticated) {
    erpStore.fetchInitialData()
  }
})

watch(() => authStore.isAuthenticated, (authed) => {
  if (authed) {
    erpStore.fetchInitialData()
    if (route.path === '/login') {
      router.push('/')
    }
  }
})
</script>
