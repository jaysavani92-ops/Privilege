<template>
  <div class="min-h-screen bg-slate-100 flex flex-col justify-between p-4 sm:p-6 lg:p-8 relative overflow-hidden">
    <!-- Subtle ambient grid / glow -->
    <div class="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none"></div>

    <!-- Top Status & Language Bar -->
    <div class="relative z-10 max-w-5xl w-full mx-auto flex items-center justify-between">
      <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-slate-700">
        <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>Campus Online • Surat</span>
      </div>

      <div class="inline-flex items-center bg-white border border-slate-200 rounded-full p-1 shadow-sm text-xs font-semibold">
        <button
          v-for="l in ['EN', 'ગુજરાતી', 'हिंदी']"
          :key="l"
          @click="lang = l"
          class="px-3 py-1 rounded-full transition"
          :class="lang === l ? 'bg-[#243859] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'"
        >
          {{ l }}
        </button>
      </div>
    </div>

    <!-- Centered Split Enterprise Auth Card -->
    <div class="relative z-10 max-w-4xl w-full mx-auto my-8 bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
      <!-- Left Brand & Capabilities Panel -->
      <div class="md:col-span-6 bg-slate-50/70 border-b md:border-b-0 md:border-r border-slate-200 p-7 sm:p-9 flex flex-col justify-between">
        <div class="space-y-6">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold uppercase tracking-widest text-slate-400">Enterprise ERP</span>
            <span class="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-[10px] font-bold uppercase tracking-wider">
              Role &amp; PIN Based
            </span>
          </div>

          <!-- Brand Logo Block -->
          <div class="space-y-2 pt-1">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-xl bg-[#243859] text-amber-400 flex items-center justify-center font-black text-base shadow-md border border-amber-500/30">
                PP
              </div>
              <div>
                <h1 class="text-2xl font-black tracking-tight text-slate-900 leading-none">PRAYOSHA</h1>
                <p class="text-[11px] font-bold tracking-[0.22em] text-amber-600 uppercase mt-1">Privilege • Surat</p>
              </div>
            </div>
            <p class="text-[11px] font-semibold uppercase tracking-widest text-slate-400 pt-1">
              Fine-Dine • 1,200-Pax Banquet • Royal Lawn • Suites
            </p>
          </div>

          <!-- 3 Feature Highlights -->
          <div class="space-y-2.5 pt-2">
            <div class="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200/80 shadow-sm">
              <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Smartphone class="w-4 h-4" />
              </div>
              <div>
                <p class="text-xs font-bold text-slate-900">Live Floor POS &amp; Kitchen KDS</p>
                <p class="text-[11px] text-slate-500">Captain table ordering, Jain preferences &amp; KOT sync</p>
              </div>
            </div>

            <div class="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200/80 shadow-sm">
              <div class="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <CalendarDays class="w-4 h-4" />
              </div>
              <div>
                <p class="text-xs font-bold text-slate-900">Grand Banquet &amp; 45K Sq.Ft Lawn</p>
                <p class="text-[11px] text-slate-500">1,200-pax ballroom, wedding suites &amp; event contracts</p>
              </div>
            </div>

            <div class="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200/80 shadow-sm">
              <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <ShieldCheck class="w-4 h-4" />
              </div>
              <div>
                <p class="text-xs font-bold text-slate-900">Inventory, Workforce &amp; Super Core</p>
                <p class="text-[11px] text-slate-500">BOM costing, event labor roster &amp; dynamic RBAC matrix</p>
              </div>
            </div>
          </div>
        </div>

        <div class="pt-6 mt-6 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span>Hospitality &amp; Banquet Portal</span>
          <span class="font-mono font-bold text-slate-500">v2.0 • 23M</span>
        </div>
      </div>

      <!-- Right Sign-In Form Panel -->
      <div class="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between bg-white">
        <div class="space-y-6">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-widest text-rose-500">Authorized Access</span>
            <h2 class="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">Welcome Back</h2>
            <p class="text-xs text-slate-500 mt-1">Sign in with your Prayosha staff handle and 4-digit PIN.</p>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-5">
            <!-- Username -->
            <div class="space-y-1.5">
              <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Username</label>
              <div class="relative">
                <User class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  v-model="username"
                  type="text"
                  placeholder="Enter username (e.g. admin)"
                  autocomplete="username"
                  class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder-slate-400 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition"
                />
              </div>
            </div>

            <!-- 4-Digit PIN -->
            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500">4-Digit PIN</label>
                <button
                  type="button"
                  @click="fillDemo('admin', '1234')"
                  class="text-[11px] font-bold text-rose-500 hover:text-rose-600 transition"
                >
                  Use Demo PIN?
                </button>
              </div>
              <div class="grid grid-cols-4 gap-2.5">
                <input
                  v-for="(_, idx) in 4"
                  :key="idx"
                  :ref="el => { if (el) pinInputs[idx] = el }"
                  v-model="pinDigits[idx]"
                  type="password"
                  inputmode="numeric"
                  maxlength="1"
                  @input="onPinInput(idx, $event)"
                  @keydown.backspace="onPinBackspace(idx, $event)"
                  class="h-12 text-center text-lg font-extrabold tracking-widest rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition"
                  placeholder="•"
                />
              </div>
            </div>

            <div v-if="errorMsg" class="px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {{ errorMsg }}
            </div>

            <button
              type="submit"
              :disabled="submitting"
              class="w-full py-3 px-4 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-sm font-bold shadow-md flex items-center justify-center gap-2 transition active:scale-[0.99] disabled:opacity-60"
            >
              <Lock class="w-4 h-4 text-amber-400" />
              <span>{{ submitting ? 'Verifying Access...' : 'Secure Login' }}</span>
            </button>
          </form>

          <!-- Quick Demo Staff Presets -->
          <div class="pt-2">
            <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Quick Staff Access (Demo)</p>
            <div class="flex flex-wrap gap-1.5">
              <button
                v-for="demo in DEMO_USERS"
                :key="demo.id"
                type="button"
                @click="fillDemo(demo.username, demo.pin)"
                class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-[11px] font-semibold text-slate-700 hover:text-amber-800 transition"
              >
                {{ demo.username }} · {{ demo.pin }}
              </button>
            </div>
          </div>
        </div>

        <div class="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Role-Based Access Control Active
          </span>
          <span class="font-semibold text-slate-500">Prayosha ERP</span>
        </div>
      </div>
    </div>

    <!-- Bottom Legal Footer -->
    <div class="relative z-10 text-center text-[11px] text-slate-400 font-medium">
      © 2026 Prayosha Privilege • Dumas Road, Surat, Gujarat, India.
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Smartphone, CalendarDays, ShieldCheck, User, Lock } from 'lucide-vue-next'
import { useAuthStore, DEMO_USERS } from '../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const lang = ref('EN')
const username = ref('admin')
const pinDigits = ref(['1', '2', '3', '4'])
const pinInputs = ref([])
const errorMsg = ref('')
const submitting = ref(false)

const onPinInput = (idx, event) => {
  const val = event.target.value.replace(/\D/g, '').slice(-1)
  pinDigits.value[idx] = val
  if (val && idx < 3 && pinInputs.value[idx + 1]) {
    pinInputs.value[idx + 1].focus()
  }
}

const onPinBackspace = (idx, event) => {
  if (!pinDigits.value[idx] && idx > 0 && pinInputs.value[idx - 1]) {
    pinInputs.value[idx - 1].focus()
  }
}

const fillDemo = (user, pin) => {
  username.value = user
  pinDigits.value = pin.split('')
  errorMsg.value = ''
}

const handleSubmit = async () => {
  errorMsg.value = ''
  submitting.value = true
  try {
    const pin = pinDigits.value.join('')
    const res = await authStore.login({ username: username.value, pin })
    if (res.success) {
      if (router.currentRoute.value.path === '/login') {
        router.push('/')
      }
    } else {
      errorMsg.value = res.message
    }
  } finally {
    submitting.value = false
  }
}
</script>
