<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl font-bold text-white tracking-tight">Privilege Royalty & Loyalty Program</h2>
          <span class="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded font-mono">
            VIP Privileges
          </span>
        </div>
        <p class="text-xs text-slate-400 mt-1">Reward repeat diners and wedding hosts with membership reward points and tier upgrades.</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-slate-900 border border-slate-800 text-brand-300 px-3 py-1.5 rounded-lg font-mono">
          Reward Rate: 1 Point per ₹100 Spent
        </span>
      </div>
    </div>

    <!-- Members Table -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-6 space-y-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Membership Code</th>
              <th class="py-3 px-4">Member Name</th>
              <th class="py-3 px-4">Phone</th>
              <th class="py-3 px-4">Tier Status</th>
              <th class="py-3 px-4">Reward Points</th>
              <th class="py-3 px-4">Lifetime Spend</th>
              <th class="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="m in members"
              :key="m.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-mono font-bold text-brand-400">
                {{ m.memberCode }}
              </td>
              <td class="py-3.5 px-4 font-semibold text-white">
                {{ m.name }}
              </td>
              <td class="py-3.5 px-4 text-slate-400 font-mono">
                {{ m.phone }}
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full"
                  :class="{
                    'bg-purple-500/20 text-purple-300 border border-purple-500/40': m.tier === 'VIP Royal',
                    'bg-amber-500/20 text-amber-300 border border-amber-500/40': m.tier === 'Gold',
                    'bg-slate-700 text-slate-300': m.tier === 'Silver'
                  }"
                >
                  👑 {{ m.tier }}
                </span>
              </td>
              <td class="py-3.5 px-4 font-bold text-emerald-400 font-mono text-sm">
                {{ m.pointsBalance }} Pts
              </td>
              <td class="py-3.5 px-4 font-semibold text-white font-mono">
                ₹{{ m.totalSpend.toLocaleString('en-IN') }}
              </td>
              <td class="py-3.5 px-4 text-right">
                <button
                  @click="addPoints(m)"
                  class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-brand-300 text-[11px] font-semibold"
                >
                  + Add Points
                </button>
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

const members = ref([])

const loadLoyalty = async () => {
  try {
    const res = await extendedApi.getLoyaltyMembers()
    if (res.success) members.value = res.data
  } catch (err) {
    console.error('Failed to load loyalty:', err)
  }
}

const addPoints = async (m) => {
  const pts = prompt(`Enter reward points to credit to ${m.name}:`, '100')
  if (!pts) return
  await extendedApi.addLoyaltyPoints(m.id, { points: pts, spendAmount: Number(pts) * 100 })
  m.pointsBalance += Number(pts)
  m.totalSpend += Number(pts) * 100
  alert(`✅ Added ${pts} points to ${m.name}!`)
}

onMounted(() => {
  loadLoyalty()
})
</script>
