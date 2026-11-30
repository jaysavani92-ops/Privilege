<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Staff & User Management (RBAC)</h2>
        <p class="text-xs text-slate-400">Role-based access permissions across Restaurant, Banquet, Lawn, Kitchen, and Accounts</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-lg font-mono">
          {{ users.length }} Active Staff Accounts
        </span>
      </div>
    </div>

    <!-- Users Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Name</th>
              <th class="py-3 px-4">Role Assignment</th>
              <th class="py-3 px-4">Email</th>
              <th class="py-3 px-4">Phone</th>
              <th class="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="u in users"
              :key="u.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-semibold text-white">
                {{ u.name }}
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30"
                >
                  {{ u.role.replace(/_/g, ' ') }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-slate-400">
                {{ u.email }}
              </td>
              <td class="py-3.5 px-4 text-slate-400 font-mono">
                {{ u.phone }}
              </td>
              <td class="py-3.5 px-4">
                <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  {{ u.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { extendedApi } from '@/api/extendedApi'

const users = ref([])

const loadUsers = async () => {
  try {
    const res = await extendedApi.getUsers()
    if (res.success) users.value = res.data
  } catch (err) {
    console.error('Failed to load users:', err)
  }
}

onMounted(() => {
  loadUsers()
})
</script>
