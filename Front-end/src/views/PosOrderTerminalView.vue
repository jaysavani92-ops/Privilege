<template>
  <div class="h-[calc(100vh-6rem)] flex flex-col lg:flex-row gap-4 overflow-hidden select-none">
    
    <!-- LEFT PANEL: Category & Dishes POS Touch Screen -->
    <div class="flex-1 flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <!-- POS Top Bar -->
      <div class="p-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3">
        <div class="flex items-center space-x-2">
          <span class="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            POS Terminal • Restaurant & Room Service
          </span>
        </div>

        <!-- Table Selector Dropdown -->
        <div class="flex items-center space-x-2">
          <span class="text-xs text-slate-400">Target Table:</span>
          <select
            v-model="selectedTableNumber"
            class="bg-slate-900 border border-slate-700 text-brand-300 font-bold rounded-lg px-3 py-1 text-xs"
          >
            <option v-for="t in tables" :key="t.id" :value="t.tableNumber">
              {{ t.tableNumber }} ({{ t.section }}) - {{ t.status.toUpperCase() }}
            </option>
          </select>
        </div>
      </div>

      <!-- Quick Search & Dietary Filters -->
      <div class="p-3 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2 bg-slate-900/60">
        <div class="flex-1 min-w-[200px]">
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Search dish or beverage (e.g. Paneer, Khaman, Ghari)..."
            class="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div class="flex items-center space-x-2">
          <button
            @click="filterJainOnly = !filterJainOnly"
            class="px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5"
            :class="filterJainOnly ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'"
          >
            <span>🟡 Jain Friendly Only</span>
          </button>
        </div>
      </div>

      <!-- Categories Horizontal Scroll Bar -->
      <div class="px-3 py-2 bg-slate-950/40 border-b border-slate-800 flex items-center space-x-2 overflow-x-auto shrink-0">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="selectedCategory = cat"
          class="px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition"
          :class="selectedCategory === cat ? 'bg-brand-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Dishes Touch Grid -->
      <div class="flex-1 overflow-y-auto p-4 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
        <div
          v-for="dish in filteredDishes"
          :key="dish.id"
          @click="addToCart(dish)"
          class="bg-slate-950 border border-slate-800 hover:border-brand-500/80 rounded-xl p-3 cursor-pointer transition flex flex-col justify-between group shadow-sm active:scale-95"
        >
          <div>
            <div class="flex items-start justify-between gap-1">
              <span class="text-xs font-bold text-white group-hover:text-brand-300 transition line-clamp-1">
                {{ dish.name }}
              </span>
              <span v-if="dish.isJain" class="w-2 h-2 rounded-full bg-amber-400 shrink-0" title="Jain Preparation Available"></span>
            </div>
            <p class="text-[10px] text-slate-400 line-clamp-2 mt-1">{{ dish.description }}</p>
          </div>

          <div class="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between">
            <span class="text-xs font-mono font-bold text-brand-400">₹{{ dish.price }}</span>
            <span class="text-[10px] bg-brand-500/10 text-brand-300 border border-brand-500/20 px-1.5 py-0.5 rounded font-semibold">
              + Add
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- RIGHT PANEL: Current KOT & Billing Drawer -->
    <div class="w-full lg:w-96 bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden shrink-0">
      <!-- Order Header -->
      <div class="p-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h3 class="text-sm font-bold text-white flex items-center gap-1.5">
            <span>{{ selectedTableNumber }}</span>
            <span class="text-[10px] text-brand-400 font-mono font-normal">#{{ currentKotNumber }}</span>
          </h3>
          <p class="text-[11px] text-slate-400">Captain: Ramesh Patel • 4 Pax</p>
        </div>
        <button
          v-if="cart.length > 0"
          @click="cart = []"
          class="text-[11px] text-rose-400 hover:text-rose-300 font-medium"
        >
          Clear
        </button>
      </div>

      <!-- Cart Items List -->
      <div class="flex-1 overflow-y-auto p-3 space-y-2">
        <div v-if="cart.length === 0" class="h-full flex flex-col items-center justify-center text-slate-400 text-xs text-center p-4">
          <p class="font-medium text-slate-400">Order ticket empty</p>
          <p class="text-[11px] text-slate-400 mt-1">Tap items on the left to add dishes to this table's KOT.</p>
        </div>

        <div
          v-for="(item, idx) in cart"
          :key="idx"
          class="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1.5"
        >
          <div class="flex items-center justify-between">
            <span class="font-semibold text-white">{{ item.name }}</span>
            <span class="font-mono font-bold text-brand-400">₹{{ item.price * item.quantity }}</span>
          </div>

          <div class="flex items-center justify-between text-[11px]">
            <div class="flex items-center space-x-1">
              <button
                @click="item.preference = item.preference === 'jain' ? 'regular' : 'jain'"
                class="px-1.5 py-0.5 rounded text-[10px] font-bold"
                :class="item.preference === 'jain' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-400'"
              >
                {{ item.preference === 'jain' ? '🟡 Jain' : '🟢 Regular' }}
              </button>
            </div>

            <!-- Qty Stepper -->
            <div class="flex items-center space-x-1.5">
              <button
                @click="updateQty(idx, -1)"
                class="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold"
              >
                -
              </button>
              <span class="font-bold text-white px-1">{{ item.quantity }}</span>
              <button
                @click="updateQty(idx, 1)"
                class="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Bill & Tax Summary -->
      <div class="p-3.5 bg-slate-950 border-t border-slate-800 space-y-2 text-xs">
        <div class="flex justify-between text-slate-400">
          <span>Subtotal:</span>
          <span class="text-white font-mono">₹{{ subtotal }}</span>
        </div>
        <div class="flex justify-between text-slate-400">
          <span>CGST (2.5%) + SGST (2.5%):</span>
          <span class="text-white font-mono">₹{{ gst }}</span>
        </div>
        <div class="flex justify-between text-base font-bold text-white pt-1 border-t border-slate-800">
          <span>Grand Total:</span>
          <span class="text-brand-400 font-mono">₹{{ grandTotal }}</span>
        </div>

        <!-- Action Buttons -->
        <div class="grid grid-cols-2 gap-2 pt-2">
          <button
            :disabled="cart.length === 0"
            @click="sendKot"
            class="py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-brand-300 font-bold text-xs disabled:opacity-40"
          >
            🔥 Send KOT to Kitchen
          </button>

          <button
            :disabled="cart.length === 0"
            @click="settleBill"
            class="py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-slate-950 font-bold text-xs disabled:opacity-40"
          >
            💳 Bill & Settle (UPI/Cash)
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useErpStore } from '@/stores/erpStore'

const erpStore = useErpStore()

const selectedTableNumber = ref('T-01')
const searchQuery = ref('')
const filterJainOnly = ref(false)
const selectedCategory = ref('All')

const categories = [
  'All',
  'Surati Starters & Farsan',
  'Tandoor & Platters',
  'Paneer Specialties',
  'Gujarati Kathiyawadi Heritage',
  'Desserts & Mithai',
  'Beverages & Mocktails'
]

const tables = computed(() => erpStore.tables)
const currentKotNumber = ref(`KOT-${Math.floor(1000 + Math.random() * 9000)}`)

const cart = ref([
  { id: 'menu-02', name: 'Paneer Angara Tikka', price: 360, quantity: 1, preference: 'jain' },
  { id: 'menu-01', name: 'Surati Sev Khaman Platter', price: 220, quantity: 2, preference: 'regular' }
])

const filteredDishes = computed(() => {
  return erpStore.menuItems.filter(item => {
    const matchCat = selectedCategory.value === 'All' || item.category === selectedCategory.value
    const matchSearch = item.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchJain = !filterJainOnly.value || item.isJain
    return matchCat && matchSearch && matchJain
  })
})

const addToCart = (dish) => {
  const existing = cart.value.find(i => i.id === dish.id && i.preference === 'regular')
  if (existing) {
    existing.quantity++
  } else {
    cart.value.push({
      ...dish,
      quantity: 1,
      preference: dish.isJain ? 'jain' : 'regular'
    })
  }
}

const updateQty = (idx, delta) => {
  cart.value[idx].quantity += delta
  if (cart.value[idx].quantity <= 0) {
    cart.value.splice(idx, 1)
  }
}

const subtotal = computed(() => {
  return cart.value.reduce((acc, i) => acc + (i.price * i.quantity), 0)
})

const gst = computed(() => {
  return Math.round(subtotal.value * 0.05)
})

const grandTotal = computed(() => {
  return subtotal.value + gst.value
})

const sendKot = () => {
  alert(`🔥 Kitchen Order Ticket #${currentKotNumber.value} sent to Central Kitchen for Table ${selectedTableNumber.value}!`)
}

const settleBill = () => {
  alert(`✅ Invoice generated for ₹${grandTotal.value}. Payment settled via UPI QR!`)
  cart.value = []
}
</script>
