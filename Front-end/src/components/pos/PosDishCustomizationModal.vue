<template>
  <div
    v-if="modelValue && item"
    class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm"
    @click.self="$emit('update:modelValue', false)"
  >
    <div class="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
      <!-- Header -->
      <div class="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
        <div>
          <div class="flex items-center gap-2">
            <SlidersHorizontal class="w-4 h-4 text-amber-600" />
            <h3 class="font-extrabold text-sm text-slate-900">Customize: {{ item.name }}</h3>
          </div>
          <p class="text-[11px] text-slate-500 mt-0.5">
            1-Touch Selection for Portion Splits, Spice, Exclusions &amp; Cooking Style
          </p>
        </div>
        <button @click="$emit('update:modelValue', false)" class="p-1.5 rounded-xl hover:bg-slate-200 text-slate-500 transition cursor-pointer">
          <X class="w-4 h-4" />
        </button>
      </div>

      <!-- Scrollable Body -->
      <div class="p-5 overflow-y-auto space-y-5 text-xs">
        <!-- 1. Portion Split -->
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <h4 class="font-extrabold text-amber-700 text-[11px] uppercase tracking-wider">
              🥣 Portion Split / Serving Ratio (Soups &amp; Bowls)
            </h4>
            <span class="text-[10px] text-slate-400">Sharing Demand</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              v-for="split in PORTION_SPLITS"
              :key="split.id"
              @click="form.portionSplit = split.id"
              class="p-2.5 rounded-xl border text-left transition flex flex-col justify-between cursor-pointer"
              :class="form.portionSplit === split.id
                ? 'bg-amber-50 border-amber-400 text-amber-900 ring-1 ring-amber-400'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'"
            >
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs">{{ split.label }}</span>
                <Check v-if="form.portionSplit === split.id" class="w-3.5 h-3.5 text-amber-600" />
              </div>
              <span class="text-[10px] text-slate-500 mt-1 font-mono">{{ split.desc }}</span>
            </button>
          </div>
        </div>

        <!-- 2. Spice & Flavor -->
        <div class="space-y-2 pt-3 border-t border-slate-100">
          <h4 class="font-extrabold text-amber-700 text-[11px] uppercase tracking-wider">
            🌶️ Spice &amp; Flavor Profile
          </h4>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <button
              v-for="spice in SPICE_LEVELS"
              :key="spice.id"
              @click="form.spiceLevel = spice.id"
              class="p-2.5 rounded-xl border text-left transition flex flex-col justify-between cursor-pointer"
              :class="form.spiceLevel === spice.id
                ? 'bg-amber-50 border-amber-400 text-amber-900 ring-1 ring-amber-400'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'"
            >
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs">{{ spice.label }}</span>
                <Check v-if="form.spiceLevel === spice.id" class="w-3.5 h-3.5 text-amber-600" />
              </div>
              <span class="text-[10px] text-slate-500 mt-1">{{ spice.desc }}</span>
            </button>
          </div>
        </div>

        <!-- 3. Ingredient Exclusions -->
        <div class="space-y-2 pt-3 border-t border-slate-100">
          <h4 class="font-extrabold text-rose-700 text-[11px] uppercase tracking-wider">
            🚫 Ingredient Exclusions ("No / Bina / વગર")
          </h4>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              v-for="mod in EXCLUSIONS"
              :key="mod.id"
              @click="toggleModifier(mod.id)"
              class="p-2.5 rounded-xl border text-left transition flex items-center justify-between cursor-pointer"
              :class="form.modifiers.includes(mod.id)
                ? 'bg-rose-50 border-rose-400 text-rose-800'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'"
            >
              <span class="font-bold text-xs">{{ mod.label }}</span>
              <Check v-if="form.modifiers.includes(mod.id)" class="w-3.5 h-3.5 text-rose-600 shrink-0" />
            </button>
          </div>
        </div>

        <!-- 4. Cooking Style -->
        <div class="space-y-2 pt-3 border-t border-slate-100">
          <h4 class="font-extrabold text-amber-700 text-[11px] uppercase tracking-wider">
            🧈 Cooking Style &amp; Texture
          </h4>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <button
              v-for="mod in COOKING_STYLES"
              :key="mod.id"
              @click="toggleModifier(mod.id)"
              class="p-2.5 rounded-xl border text-left transition flex items-center justify-between cursor-pointer"
              :class="form.modifiers.includes(mod.id)
                ? 'bg-amber-50 border-amber-400 text-amber-900'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'"
            >
              <span class="font-bold text-xs">{{ mod.label }}</span>
              <Check v-if="form.modifiers.includes(mod.id)" class="w-3.5 h-3.5 text-amber-600 shrink-0" />
            </button>
          </div>
        </div>

        <!-- 5. Serving Sequence -->
        <div class="space-y-2 pt-3 border-t border-slate-100">
          <h4 class="font-extrabold text-sky-700 text-[11px] uppercase tracking-wider">
            ⏱️ Serving Sequence Order
          </h4>
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="timing in SERVING_TIMINGS"
              :key="timing.id"
              @click="toggleModifier(timing.id)"
              class="p-2.5 rounded-xl border text-center transition font-bold text-xs cursor-pointer"
              :class="form.modifiers.includes(timing.id)
                ? 'bg-sky-50 border-sky-400 text-sky-900'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'"
            >
              {{ timing.label }}
            </button>
          </div>
        </div>

        <!-- Special Note -->
        <div class="pt-2">
          <label class="block font-bold text-slate-600 mb-1">Additional Kitchen Instructions (Optional)</label>
          <input
            v-model="form.notes"
            type="text"
            placeholder="e.g. Serve lemon wedges on side, Warm water..."
            class="w-full px-3 py-2 rounded-xl text-xs border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:border-amber-500 outline-none"
          />
        </div>
      </div>

      <!-- Footer -->
      <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
        <button @click="resetForm" class="text-xs font-bold text-rose-600 hover:underline cursor-pointer">
          Reset to Standard
        </button>
        <div class="flex items-center gap-2">
          <button @click="$emit('update:modelValue', false)" class="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 transition cursor-pointer">
            Cancel
          </button>
          <button @click="save" class="px-5 py-2 rounded-xl text-xs font-extrabold bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-sm transition cursor-pointer">
            Apply to Ticket &rarr;
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue'
import { SlidersHorizontal, X, Check } from 'lucide-vue-next'
import { superCoreApi } from '@/api/superCoreApi'

const PORTION_SPLITS = ref([
  { id: '', label: 'Full / Standard', desc: '1 Plate / 1 Bowl' },
  { id: '1/2 (One by Two)', label: '1/2 (One by Two)', desc: '2 Bowls' },
  { id: '2/3 (Two by Three)', label: '2/3 (Two by Three)', desc: '3 Bowls' },
  { id: '2/4 (Two by Four)', label: '2/4 (Two by Four)', desc: '4 Bowls' },
  { id: '3/5 (Three by Five)', label: '3/5 (Three by Five)', desc: '5 Bowls' },
  { id: '3/6 (Three by Six)', label: '3/6 (Three by Six)', desc: '6 Bowls' },
  { id: '4/8 (Four by Eight)', label: '4/8 (Four by Eight)', desc: '8 Bowls' },
  { id: 'Individual Portions', label: 'Separately Plated', desc: 'Separate Plates' }
])

const SPICE_LEVELS = ref([
  { id: 'mild', label: '🟢 Mild (મોળું)', desc: 'Zero Chili / Kids' },
  { id: 'medium', label: '⚖️ Medium (મીડિયમ)', desc: 'Balanced Taste' },
  { id: 'spicy', label: '🌶️ Spicy (તીખું)', desc: 'Chef Teekha' },
  { id: 'extra_spicy', label: '🔥 Extra Spicy', desc: 'Kolhapuri Fire' },
  { id: 'sweetish', label: '🍯 Sweet Touch', desc: 'Khat-Mithu' }
])

const EXCLUSIONS = ref([
  { id: 'No Coriander', label: '🚫 No Coriander' },
  { id: 'No Garlic', label: '🚫 No Garlic' },
  { id: 'No Onion', label: '🚫 No Onion' },
  { id: 'No Green Chili', label: '🚫 No Green Chili' },
  { id: 'No Ginger', label: '🚫 No Ginger' },
  { id: 'No Sugar', label: '🚫 No Sugar' },
  { id: 'No Cashew / Nut Allergy', label: '🚫 No Cashew' },
  { id: 'No Cream / Dairy', label: '🚫 No Cream' }
])

const COOKING_STYLES = ref([
  { id: 'Less Oil', label: '🫒 Less Oil (ઓછું તેલ)' },
  { id: 'Extra Butter / Desi Ghee', label: '🧈 Extra Butter / Ghee' },
  { id: 'Extra Crispy', label: '🔥 Extra Crispy (કડક)' },
  { id: 'More Gravy', label: '🍲 More Gravy (વધુ ગ્રેવી)' },
  { id: 'Dry Style', label: '🥣 Dry / Semi-Gravy' },
  { id: 'Extra Grated Cheese', label: '🧀 Extra Grated Cheese' }
])

const SERVING_TIMINGS = ref([
  { id: 'Serve First (Starter / Soup)', label: '⏱️ Serve First' },
  { id: 'Serve with Main Course', label: '🍽️ With Main Course' },
  { id: 'Serve at End', label: '☕ Serve at End' }
])

onMounted(async () => {
  try {
    const res = await superCoreApi.getCustomizations()
    if (res.success && res.data) {
      if (res.data.portionSplits?.length) PORTION_SPLITS.value = res.data.portionSplits
      if (res.data.exclusions?.length) EXCLUSIONS.value = res.data.exclusions
      if (res.data.cookingStyles?.length) COOKING_STYLES.value = res.data.cookingStyles
    }
  } catch {
    // Keep built-in defaults if offline
  }
})

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  item: { type: Object, default: null }
})

const emit = defineEmits(['update:modelValue', 'apply'])

const form = reactive({
  portionSplit: '',
  spiceLevel: 'medium',
  modifiers: [],
  notes: ''
})

watch(() => props.item, (val) => {
  if (!val) return
  form.portionSplit = val.portionSplit || ''
  form.spiceLevel = val.spiceLevel || 'medium'
  form.modifiers = val.modifiers ? [...val.modifiers] : []
  form.notes = val.notes || ''
}, { immediate: true })

const toggleModifier = (modName) => {
  const idx = form.modifiers.indexOf(modName)
  if (idx !== -1) form.modifiers.splice(idx, 1)
  else form.modifiers.push(modName)
}

const resetForm = () => {
  form.portionSplit = ''
  form.spiceLevel = 'medium'
  form.modifiers = []
  form.notes = ''
}

const save = () => {
  emit('apply', {
    portionSplit: form.portionSplit,
    spiceLevel: form.spiceLevel,
    modifiers: [...form.modifiers],
    notes: form.notes
  })
  emit('update:modelValue', false)
}
</script>
