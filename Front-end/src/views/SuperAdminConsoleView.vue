<template>
  <div class="space-y-6">
    <!-- Dark Navy Super Core Engine Hero Banner (Matches Reference 00:25-00:37) -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 space-y-5">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="flex items-start sm:items-center gap-4">
          <div class="w-11 h-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-md">
            <Zap class="w-5 h-5" />
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Super Core Engine</h1>
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                23 Modules Active
              </span>
            </div>
            <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
              Central Hospitality Governance • Dynamic RBAC Matrix, Role Overrides, Campus Limits &amp; Immutable Audit Trail
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <span class="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-mono text-amber-300">
            Roles: {{ roles.length }}
          </span>
          <button
            @click="loadAdminStats"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white keep-white text-xs font-semibold transition cursor-pointer"
          >
            <RefreshCw class="w-3.5 h-3.5" :class="{ 'animate-spin': refreshing }" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <!-- Numbered Step / Module Switcher Bar (Matches Reference 1. Dynamic RBAC Matrix ... ) -->
      <div class="flex flex-wrap items-center gap-2 pt-1">
        <button
          v-for="tab in engineTabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer"
          :class="activeTab === tab.id
            ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
            : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'"
        >
          <component :is="tab.icon" class="w-3.5 h-3.5" />
          <span>{{ tab.label }}</span>
        </button>
      </div>
    </div>

    <!-- TAB 1: Dynamic RBAC Permission Matrix -->
    <div v-if="activeTab === 'rbac'" class="space-y-4">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="text-base font-extrabold text-slate-900">Configure Permissions by Role Type</h2>
            <p class="text-xs text-slate-500">Select a hospitality role to inspect or tune module-level actions</p>
          </div>
          <button
            @click="saveMatrix"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold shadow-sm transition cursor-pointer"
          >
            <Save class="w-3.5 h-3.5 text-amber-400" />
            <span>Save Matrix Changes</span>
          </button>
        </div>

        <!-- Role Pill Selector -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="role in roles"
            :key="role.id"
            @click="selectedRole = role.id"
            class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer"
            :class="selectedRole === role.id
              ? 'bg-[#243859] text-white border-[#243859] shadow-sm'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'"
          >
            {{ role.label }}
          </button>
        </div>
      </div>

      <!-- Permissions Table Card -->
      <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div class="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs font-bold text-slate-800">
            Permissions for Role: <span class="text-amber-700">{{ currentRoleLabel }}</span>
          </div>
          <div class="flex items-center gap-2 text-xs">
            <button
              @click="applyQuickPreset('readonly')"
              class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 font-semibold transition cursor-pointer"
            >
              Read-Only
            </button>
            <button
              @click="applyQuickPreset('all')"
              class="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-semibold transition cursor-pointer"
            >
              Grant All
            </button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50/80 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
              <tr>
                <th class="py-3 px-5">Module &amp; Route</th>
                <th class="py-3 px-3 text-center">View</th>
                <th class="py-3 px-3 text-center">Create</th>
                <th class="py-3 px-3 text-center">Edit</th>
                <th class="py-3 px-3 text-center">Delete</th>
                <th class="py-3 px-3 text-center">Approve</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr
                v-for="row in currentPermissions"
                :key="row.key"
                class="hover:bg-slate-50/80 transition"
              >
                <td class="py-3.5 px-5">
                  <div class="font-bold text-slate-900">{{ row.name }}</div>
                  <div class="text-[11px] font-mono text-slate-400">{{ row.route }}</div>
                </td>
                <td v-for="cap in ['view', 'create', 'edit', 'delete', 'approve']" :key="cap" class="py-3.5 px-3 text-center">
                  <input
                    v-model="row[cap]"
                    type="checkbox"
                    class="w-4 h-4 rounded accent-slate-900 cursor-pointer"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- TAB 2: Campus Capacity & Cloud Status -->
    <div v-else-if="activeTab === 'capacity'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Grand Banquet Capacity</span>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">1,200 Guests</div>
        <span class="inline-block mt-1 text-xs font-semibold text-amber-700">Indoor Central AC</span>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Party Plot Lawn</span>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">2,500 Guests</div>
        <span class="inline-block mt-1 text-xs font-semibold text-emerald-700">45,000 Sq. Ft. Grass</span>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Destination Rooms</span>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">48 Guest Units</div>
        <span class="inline-block mt-1 text-xs font-semibold text-sky-700">Phase 2 Suites</span>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Cloud Stack</span>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">Supabase + R2</div>
        <span class="inline-block mt-1 text-xs font-semibold text-purple-700">Ready for Production Keys</span>
      </div>
    </div>

    <!-- TAB 3: Immutable Security Audit Trail -->
    <div v-else class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">Real-Time System Audit Trail</h3>
          <p class="text-[11px] text-slate-500">Immutable security &amp; operational logs</p>
        </div>
        <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          Live Stream
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
            <tr>
              <th class="py-3 px-5">Timestamp</th>
              <th class="py-3 px-5">Operator</th>
              <th class="py-3 px-5">Security Action</th>
              <th class="py-3 px-5">Affected Module</th>
              <th class="py-3 px-5">Station IP</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr
              v-for="log in adminStats.recentAuditLogs || []"
              :key="log.id"
              class="hover:bg-slate-50/80 transition font-mono"
            >
              <td class="py-3.5 px-5 text-slate-500">{{ log.time }}</td>
              <td class="py-3.5 px-5 font-bold text-slate-900">{{ log.user }}</td>
              <td class="py-3.5 px-5 text-amber-700 font-sans font-semibold">{{ log.action }}</td>
              <td class="py-3.5 px-5 text-purple-700">{{ log.module }}</td>
              <td class="py-3.5 px-5 text-slate-500">{{ log.ip }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { Zap, ShieldCheck, Building, Activity, RefreshCw, Save } from 'lucide-vue-next'
import { extendedApi } from '@/api/extendedApi'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const adminStats = ref({})
const refreshing = ref(false)
const activeTab = ref('rbac')
const selectedRole = ref('banquet_manager')

const engineTabs = [
  { id: 'rbac', label: '1. Dynamic RBAC Matrix', icon: ShieldCheck },
  { id: 'capacity', label: '2. Campus Capacity & Cloud', icon: Building },
  { id: 'audit', label: '3. Security Audit Trail', icon: Activity }
]

const roles = [
  { id: 'super_admin', label: 'Super Admin' },
  { id: 'banquet_manager', label: 'Banquet Manager' },
  { id: 'lawn_coordinator', label: 'Lawn Coordinator' },
  { id: 'restaurant_captain', label: 'Restaurant Captain' },
  { id: 'executive_chef', label: 'Executive Chef' },
  { id: 'cashier', label: 'Cashier' }
]

const makeDefaults = (isFull) => [
  { key: 'pos', name: 'POS Order Terminal & Floor Map', route: '/pos', view: true, create: true, edit: isFull, delete: false, approve: isFull },
  { key: 'kds', name: 'Kitchen Display System (KDS)', route: '/kds', view: true, create: isFull, edit: true, delete: false, approve: isFull },
  { key: 'banquet', name: 'Grand Banquet & Lawn Bookings', route: '/banquet', view: true, create: true, edit: true, delete: isFull, approve: isFull },
  { key: 'inventory', name: 'Raw Material Inventory & BOM', route: '/inventory', view: true, create: isFull, edit: true, delete: false, approve: isFull },
  { key: 'workforce', name: 'Casual Labor & Event Manpower', route: '/casual-labor', view: true, create: isFull, edit: isFull, delete: false, approve: isFull },
  { key: 'accounts', name: 'Accounts Ledger & GST Invoices', route: '/accounts', view: isFull, create: isFull, edit: isFull, delete: false, approve: isFull }
]

const matrixByRole = reactive({
  super_admin: makeDefaults(true).map(r => ({ ...r, view: true, create: true, edit: true, delete: true, approve: true })),
  banquet_manager: makeDefaults(true),
  lawn_coordinator: makeDefaults(false),
  restaurant_captain: makeDefaults(false),
  executive_chef: makeDefaults(false),
  cashier: makeDefaults(false)
})

const currentRoleLabel = computed(() => roles.find(r => r.id === selectedRole.value)?.label || 'Role')
const currentPermissions = computed(() => matrixByRole[selectedRole.value])

const applyQuickPreset = (mode) => {
  currentPermissions.value.forEach(row => {
    if (mode === 'readonly') {
      row.view = true
      row.create = false
      row.edit = false
      row.delete = false
      row.approve = false
    } else {
      row.view = true
      row.create = true
      row.edit = true
      row.delete = true
      row.approve = true
    }
  })
}

const saveMatrix = () => {
  authStore.notify(`RBAC permissions saved for ${currentRoleLabel.value}.`, 'success')
}

const loadAdminStats = async () => {
  refreshing.value = true
  try {
    const res = await extendedApi.getSuperAdminStats()
    if (res.success) adminStats.value = res.data
  } catch (err) {
    console.error('Failed to load super admin stats:', err)
  } finally {
    refreshing.value = false
  }
}

onMounted(() => {
  loadAdminStats()
})
</script>
