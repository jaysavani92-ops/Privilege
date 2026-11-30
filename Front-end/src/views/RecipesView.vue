<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Recipe Management & Bill of Materials (BOM)</h2>
        <p class="text-xs text-slate-400">Standardized recipe costing, ingredient proportions, and kitchen yield calculations</p>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-xs bg-slate-900 border border-slate-800 text-emerald-300 px-3 py-1.5 rounded-lg font-mono">
          Auto Inventory Depletion on KOT
        </span>
      </div>
    </div>

    <!-- Recipes Accordion / Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="recipe in recipes"
        :key="recipe.id"
        class="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
      >
        <div class="flex items-start justify-between">
          <div>
            <h3 class="text-base font-bold text-white">{{ recipe.dishName }}</h3>
            <p class="text-xs text-slate-400">{{ recipe.portionSize }} • Prep: {{ recipe.prepTimeMinutes }} mins</p>
          </div>
          <div class="text-right">
            <span class="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
              Margin: {{ recipe.profitMargin }}
            </span>
            <p class="text-xs text-slate-400 mt-1">Cost: ₹{{ recipe.costPerPortion }} / Sell: ₹{{ recipe.sellingPrice }}</p>
          </div>
        </div>

        <!-- Ingredients Table (BOM) -->
        <div class="border border-slate-800/80 rounded-lg overflow-hidden text-xs">
          <table class="w-full text-left">
            <thead class="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800">
              <tr>
                <th class="p-2.5">Raw Ingredient</th>
                <th class="p-2.5">Qty / Portion</th>
                <th class="p-2.5 text-right">Cost</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/60">
              <tr v-for="(ing, idx) in recipe.ingredients" :key="idx" class="hover:bg-slate-950/40">
                <td class="p-2.5 text-white font-medium">{{ ing.name }}</td>
                <td class="p-2.5 text-slate-300 font-mono">{{ ing.quantity }} {{ ing.unit }}</td>
                <td class="p-2.5 text-right text-brand-300 font-mono">₹{{ ing.cost.toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { extendedApi } from '@/api/extendedApi'

const recipes = ref([])

const loadRecipes = async () => {
  try {
    const res = await extendedApi.getRecipes()
    if (res.success) recipes.value = res.data
  } catch (err) {
    console.error('Failed to load recipes:', err)
  }
}

onMounted(() => {
  loadRecipes()
})
</script>
