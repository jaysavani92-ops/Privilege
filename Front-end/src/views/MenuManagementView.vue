<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Menu & Catering Packages</h2>
        <p class="text-xs text-slate-400">Manage Surat specialties, Gujarati thali spreads, Jain dishes, and pricing</p>
      </div>

      <button
        @click="showAddModal = true"
        class="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-slate-950 font-bold text-sm shadow transition"
      >
        <span>+ Add New Dish</span>
      </button>
    </div>

    <!-- Category Tabs -->
    <div class="flex items-center space-x-2 overflow-x-auto pb-2">
      <button
        v-for="cat in categories"
        :key="cat"
        @click="selectedCategory = cat"
        class="px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition"
        :class="selectedCategory === cat ? 'bg-brand-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700'"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Menu Cards Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      <div
        v-for="item in filteredItems"
        :key="item.id"
        class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition flex flex-col justify-between"
      >
        <div class="h-40 relative bg-slate-950 overflow-hidden">
          <img :src="item.imageUrl" :alt="item.name" class="w-full h-full object-cover" />
          <div class="absolute top-2.5 left-2.5 flex gap-1">
            <span class="bg-emerald-950/90 border border-emerald-700 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded">
              Pure Veg
            </span>
            <span v-if="item.isJain" class="bg-amber-950/90 border border-amber-700 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded">
              Jain Available
            </span>
          </div>
          <div class="absolute bottom-2.5 right-2.5 bg-slate-950/90 text-brand-400 text-xs font-bold px-2.5 py-1 rounded border border-slate-800">
            ₹{{ item.price }}
          </div>
        </div>

        <div class="p-4 space-y-2 flex-1 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-white text-sm leading-tight">{{ item.name }}</h4>
            <p class="text-[11px] text-slate-400 mt-1 line-clamp-2">{{ item.description }}</p>
          </div>

          <div class="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
            <span class="text-slate-400">{{ item.category }}</span>
            <button
              @click="toggleAvailability(item)"
              class="px-2.5 py-1 rounded text-[11px] font-semibold transition"
              :class="item.isAvailable ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'"
            >
              {{ item.isAvailable ? 'Available' : 'Sold Out' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Dish Modal -->
    <div
      v-if="showAddModal"
      class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div class="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 class="text-base font-bold text-white">Add New Dish to Menu</h3>
          <button @click="showAddModal = false" class="text-slate-400 hover:text-white text-xl">&times;</button>
        </div>

        <form @submit.prevent="submitNewDish" class="space-y-4 text-xs">
          <div>
            <label class="block text-slate-400 mb-1">Dish Name</label>
            <input type="text" v-model="newItemForm.name" required placeholder="e.g. Surati Locho with Butter & Sev" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white" />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-slate-400 mb-1">Category</label>
              <select v-model="newItemForm.category" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white">
                <option v-for="c in categories.filter(c => c !== 'All')" :key="c" :value="c">{{ c }}</option>
              </select>
            </div>
            <div>
              <label class="block text-slate-400 mb-1">Price (₹)</label>
              <input type="number" v-model.number="newItemForm.price" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white" />
            </div>
          </div>

          <div class="flex items-center space-x-3">
            <label class="flex items-center space-x-2 text-slate-300 cursor-pointer">
              <input type="checkbox" v-model="newItemForm.isJain" class="rounded bg-slate-950 text-brand-500" />
              <span>Jain Preparation Available</span>
            </label>
          </div>

          <div>
            <label class="block text-slate-400 mb-1">Description & Ingredients</label>
            <textarea v-model="newItemForm.description" rows="2" placeholder="Description of flavors and presentation" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white"></textarea>
          </div>

          <div class="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              @click="showAddModal = false"
              class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-5 py-2 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-slate-950 font-bold"
            >
              Add Dish
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useErpStore } from '@/stores/erpStore'
import { menuApi } from '@/api/menuApi'

const erpStore = useErpStore()

const categories = [
  'All',
  'Surati Starters & Farsan',
  'Tandoor & Platters',
  'Paneer Specialties',
  'Gujarati Kathiyawadi Heritage',
  'Dal & Fragrant Rice',
  'Desserts & Mithai',
  'Beverages & Mocktails'
]
const selectedCategory = ref('All')
const showAddModal = ref(false)

const newItemForm = reactive({
  name: '',
  category: 'Surati Starters & Farsan',
  price: 250,
  isJain: true,
  description: '',
  imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80'
})

const filteredItems = computed(() => {
  if (selectedCategory.value === 'All') return erpStore.menuItems
  return erpStore.menuItems.filter(i => i.category.toLowerCase().includes(selectedCategory.value.toLowerCase()))
})

const toggleAvailability = async (item) => {
  await menuApi.toggleAvailability(item.id)
  item.isAvailable = !item.isAvailable
}

const submitNewDish = async () => {
  const res = await menuApi.createItem(newItemForm)
  if (res.success) {
    erpStore.menuItems.unshift(res.data)
    showAddModal.value = false
    alert(`✅ ${newItemForm.name} added to the menu!`)
  }
}
</script>
