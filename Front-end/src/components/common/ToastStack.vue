<template>
  <div class="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
    <TransitionGroup
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-y-2 opacity-0 scale-95"
      enter-to-class="translate-y-0 opacity-100 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="translate-y-2 opacity-0 scale-95"
    >
      <div
        v-for="toast in authStore.toasts"
        :key="toast.id"
        class="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-xs font-semibold"
        :class="toastClasses(toast.type)"
      >
        <CheckCircle2 v-if="toast.type === 'success'" class="w-4 h-4 shrink-0 text-white" />
        <AlertCircle v-else-if="toast.type === 'error'" class="w-4 h-4 shrink-0 text-white" />
        <Info v-else class="w-4 h-4 shrink-0 text-amber-400" />
        <span class="flex-1 leading-snug">{{ toast.message }}</span>
        <button @click="authStore.dismissToast(toast.id)" class="opacity-75 hover:opacity-100 transition">
          <X class="w-3.5 h-3.5" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/authStore'

const authStore = useAuthStore()

const toastClasses = (type) => {
  if (type === 'error') return 'bg-rose-600 text-white border-rose-500'
  if (type === 'info') return 'bg-slate-900 text-white border-slate-700'
  return 'bg-emerald-600 text-white border-emerald-500'
}
</script>
