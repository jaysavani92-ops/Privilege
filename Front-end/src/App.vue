<template>
  <AppLayout>
    <router-view />
  </AppLayout>
</template>

<script setup>
import { onMounted } from 'vue'
import AppLayout from './components/layout/AppLayout.vue'
import { useErpStore } from './stores/erpStore'

const erpStore = useErpStore()

onMounted(() => {
  erpStore.fetchInitialData()
})
</script>
