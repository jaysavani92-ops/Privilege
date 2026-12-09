<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        @click.self="close"
      >
        <div class="w-full max-w-4xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
          <!-- Modal Header -->
          <div class="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-[#243859] text-amber-400 flex items-center justify-center font-black text-xs shadow">
                PP
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <h3 class="text-base font-extrabold text-slate-900 tracking-tight">Prayosha Modules</h3>
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Campus Online
                  </span>
                </div>
                <p class="text-[11px] text-slate-500">23 Integrated Hospitality, Banquet &amp; Supply Modules</p>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <div class="relative flex-1 sm:w-64">
                <Search class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref="searchInput"
                  v-model="query"
                  type="text"
                  placeholder="Filter modules (POS, Banquet, KDS...)"
                  class="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:border-amber-500 outline-none"
                />
              </div>
              <button
                @click="close"
                class="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition"
                title="Close launcher (Esc)"
              >
                <X class="w-4 h-4" />
              </button>
            </div>
          </div>

          <!-- Two-Column Categorized Launcher Body -->
          <div class="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6 bg-white">
            <!-- Left Column -->
            <div class="space-y-6">
              <div v-for="group in leftGroups" :key="group.id" class="space-y-2.5">
                <div class="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 px-1">
                  {{ group.heading }}
                </div>
                <div class="space-y-1.5">
                  <button
                    v-for="item in group.items"
                    :key="item.path"
                    @click="navigateTo(item.path)"
                    class="w-full flex items-center gap-3 p-2.5 rounded-2xl border text-left transition group"
                    :class="$route.path === item.path
                      ? 'bg-amber-50/70 border-amber-300 shadow-sm'
                      : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'"
                  >
                    <div
                      class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition group-hover:scale-105"
                      :class="toneClasses(item.tone)"
                    >
                      <component :is="iconMap[item.icon]" class="w-4 h-4" />
                    </div>
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center gap-2">
                        <span class="text-xs font-bold text-slate-900 truncate">{{ item.title }}</span>
                        <span class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                          {{ item.badge }}
                        </span>
                      </div>
                      <p class="text-[11px] text-slate-500 truncate mt-0.5">{{ item.subtitle }}</p>
                    </div>
                    <ChevronRight class="w-4 h-4 text-slate-300 group-hover:text-slate-500 shrink-0 transition" />
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Column -->
            <div class="space-y-6">
              <div v-for="group in rightGroups" :key="group.id" class="space-y-2.5">
                <div class="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 px-1">
                  {{ group.heading }}
                </div>
                <div class="space-y-1.5">
                  <button
                    v-for="item in group.items"
                    :key="item.path"
                    @click="navigateTo(item.path)"
                    class="w-full flex items-center gap-3 p-2.5 rounded-2xl border text-left transition group"
                    :class="$route.path === item.path
                      ? 'bg-amber-50/70 border-amber-300 shadow-sm'
                      : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'"
                  >
                    <div
                      class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition group-hover:scale-105"
                      :class="toneClasses(item.tone)"
                    >
                      <component :is="iconMap[item.icon]" class="w-4 h-4" />
                    </div>
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center gap-2">
                        <span class="text-xs font-bold text-slate-900 truncate">{{ item.title }}</span>
                        <span class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                          {{ item.badge }}
                        </span>
                      </div>
                      <p class="text-[11px] text-slate-500 truncate mt-0.5">{{ item.subtitle }}</p>
                    </div>
                    <ChevronRight class="w-4 h-4 text-slate-300 group-hover:text-slate-500 shrink-0 transition" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  Search, X, ChevronRight, LayoutDashboard, Smartphone, Tv, Utensils, Users, BookOpen,
  CalendarDays, CalendarRange, TreePine, BedDouble, Shirt, MapPin, PhoneCall,
  Boxes, ChefHat, ShoppingBag, Trash2, ShieldAlert, Wrench, UserCheck, Truck,
  IndianRupee, Receipt, Crown, MessageSquare, Zap, UserCog, Image, Settings
} from 'lucide-vue-next'
import { MODULE_GROUPS } from '../../data/modulesCatalog'

const props = defineProps({
  modelValue: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue'])

const router = useRouter()
const query = ref('')
const searchInput = ref(null)

const iconMap = {
  LayoutDashboard, Smartphone, Tv, Utensils, Users, BookOpen,
  CalendarDays, CalendarRange, TreePine, BedDouble, Shirt, MapPin, PhoneCall,
  Boxes, ChefHat, ShoppingBag, Trash2, ShieldAlert, Wrench, UserCheck, Truck,
  IndianRupee, Receipt, Crown, MessageSquare, Zap, UserCog, Image, Settings
}

const toneClasses = (tone) => {
  const map = {
    amber: 'bg-amber-50 text-amber-600 border-amber-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    sky: 'bg-sky-50 text-sky-600 border-sky-200',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    rose: 'bg-rose-50 text-rose-600 border-rose-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-200'
  }
  return map[tone] || map.slate
}

const filteredGroups = computed(() => {
  const q = query.value.trim().toLowerCase()
  return MODULE_GROUPS.map(g => ({
    ...g,
    items: !q
      ? g.items
      : g.items.filter(i =>
          i.title.toLowerCase().includes(q) ||
          i.subtitle.toLowerCase().includes(q) ||
          i.badge.toLowerCase().includes(q)
        )
  })).filter(g => g.items.length > 0)
})

const leftGroups = computed(() => filteredGroups.value.filter(g => g.column === 'left'))
const rightGroups = computed(() => filteredGroups.value.filter(g => g.column === 'right'))

const close = () => {
  emit('update:modelValue', false)
  query.value = ''
}

const navigateTo = (path) => {
  router.push(path)
  close()
}

watch(() => props.modelValue, async (open) => {
  if (open) {
    await nextTick()
    searchInput.value?.focus()
  }
})

const handleKeydown = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    emit('update:modelValue', !props.modelValue)
  } else if (e.key === 'Escape' && props.modelValue) {
    close()
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>
