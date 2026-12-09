<template>
  <div>
    <!-- 1. INTERACTIVE TABLE PICKER (WITH TIMERS & READY ALERTS) -->
    <div
      v-if="showTablePicker"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      @click.self="$emit('update:showTablePicker', false)"
    >
      <div class="w-full max-w-3xl bg-white rounded-3xl border border-slate-200 shadow-2xl p-5 space-y-4 max-h-[85vh] flex flex-col">
        <div class="flex items-center justify-between pb-3 border-b border-slate-200">
          <div>
            <h3 class="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <Tablet class="w-4 h-4 text-amber-600" />
              <span>Select Dining Table</span>
            </h3>
            <p class="text-xs text-slate-500">Live occupancy, seated timers &amp; KDS ready alerts</p>
          </div>
          <button @click="$emit('update:showTablePicker', false)" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer">
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            v-for="sec in ['All', 'AC Dining Hall', 'Family Lounge', 'Terrace Garden']"
            :key="sec"
            @click="tableSection = sec"
            class="px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer"
            :class="tableSection === sec ? 'bg-[#243859] text-white border-[#243859]' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'"
          >
            {{ sec }}
          </button>
        </div>

        <div class="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 p-1">
          <div
            v-for="table in filteredTables"
            :key="table.id"
            @click="$emit('select-table', table)"
            class="p-3.5 rounded-2xl border cursor-pointer transition hover:shadow-md flex flex-col justify-between gap-2"
            :class="[
              selectedTable?.id === table.id ? 'ring-2 ring-amber-500 border-amber-400 bg-amber-50/40' : 'bg-white border-slate-200',
              table.readyKotsCount > 0 ? 'border-emerald-400 ring-2 ring-emerald-500/20' : ''
            ]"
          >
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-sm text-slate-900">{{ table.tableNumber }}</span>
              <span
                class="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border"
                :class="statusBadge(table.status)"
              >
                {{ table.status }}
              </span>
            </div>

            <div class="space-y-0.5 text-xs">
              <p class="text-[11px] text-slate-500">{{ table.section }}</p>
              <p v-if="table.status === 'occupied' || table.status === 'billed'" class="font-mono font-bold text-amber-700">
                ₹{{ table.orderAmount }} • {{ table.pax }} Pax
              </p>
              <p v-else class="text-[11px] text-slate-400">Cap: {{ table.capacity }} guests</p>
              <p v-if="table.readyKotsCount > 0" class="text-[10px] font-extrabold text-emerald-700">
                ● {{ table.readyKotsCount }} KOT Ready!
              </p>
            </div>

            <div class="pt-1.5 border-t border-slate-100 text-[10px] flex items-center justify-between text-slate-500">
              <span class="truncate">{{ table.captain || 'Vacant' }}</span>
              <span class="font-bold text-amber-700">Select &rarr;</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. SEAT FROM WAITING QUEUE MODAL (MODULE 7 INTEGRATION) -->
    <div
      v-if="showQueueModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      @click.self="$emit('update:showQueueModal', false)"
    >
      <div class="w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl p-5 space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-slate-200">
          <div>
            <h3 class="font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <Users class="w-4 h-4 text-amber-600" />
              <span>Seat Guest from Waiting Queue (Module 7)</span>
            </h3>
            <p class="text-[11px] text-slate-500">1-tap dispatch onto a vacant dining table</p>
          </div>
          <button @click="$emit('update:showQueueModal', false)" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"><X class="w-4 h-4" /></button>
        </div>

        <div class="space-y-2 max-h-60 overflow-y-auto">
          <div v-if="waitingQueue.length === 0" class="py-8 text-center text-xs text-slate-400">
            No guests currently waiting in queue.
          </div>
          <div
            v-for="w in waitingQueue"
            :key="w.id"
            class="p-3 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3"
          >
            <div>
              <div class="flex items-center gap-2">
                <span class="font-mono font-extrabold text-xs text-amber-700">#{{ w.tokenNumber }}</span>
                <span class="font-bold text-xs text-slate-900">{{ w.customerName }}</span>
                <span class="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-600">{{ w.pax }} Pax</span>
              </div>
              <p class="text-[11px] text-slate-500 mt-0.5">{{ w.preferredSection }} • Wait: {{ w.waitTimeMinutes }}m</p>
            </div>
            <button
              :disabled="!targetVacantForQueue"
              @click="$emit('seat-waiting', { waitingId: w.id, tableId: targetVacantForQueue })"
              class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold disabled:opacity-40 cursor-pointer shrink-0"
            >
              Seat at {{ targetVacantForQueue || '—' }}
            </button>
          </div>
        </div>

        <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
          <span class="font-bold text-slate-600">Target Vacant Table:</span>
          <select v-model="targetVacantForQueue" class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-900">
            <option v-for="t in vacantTables" :key="t.id" :value="t.tableNumber">
              {{ t.tableNumber }} ({{ t.section }} • {{ t.capacity }} seats)
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- 3. TRANSFER OR MERGE TABLE MODAL -->
    <div
      v-if="showTransferMergeModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      @click.self="$emit('update:showTransferMergeModal', false)"
    >
      <div class="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-5 space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-slate-200">
          <h3 class="font-extrabold text-sm text-slate-900 flex items-center gap-2">
            <ArrowRightLeft class="w-4 h-4 text-sky-600" />
            <span>{{ transferMode === 'merge' ? 'Merge Tables (Joint Family)' : 'Transfer Table Order' }}</span>
          </h3>
          <button @click="$emit('update:showTransferMergeModal', false)" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"><X class="w-4 h-4" /></button>
        </div>

        <div class="flex items-center gap-2 p-1 rounded-xl bg-slate-100">
          <button
            @click="transferMode = 'transfer'"
            class="flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer"
            :class="transferMode === 'transfer' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'"
          >
            Transfer to Vacant
          </button>
          <button
            @click="transferMode = 'merge'"
            class="flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer"
            :class="transferMode === 'merge' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'"
          >
            Merge Into Occupied
          </button>
        </div>

        <p class="text-xs text-slate-600">
          Source table: <strong class="text-amber-700">{{ selectedTable?.tableNumber }}</strong>
          ({{ selectedTable?.pax || 0 }} Pax • ₹{{ selectedTable?.orderAmount || 0 }})
        </p>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Select Destination Table</label>
          <select v-model="destinationTable" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-900">
            <option v-for="t in transferTargetOptions" :key="t.id" :value="t.tableNumber">
              {{ t.tableNumber }} ({{ t.section }}) — {{ t.status }} ({{ t.capacity }} seats)
            </option>
          </select>
        </div>

        <div class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <button @click="$emit('update:showTransferMergeModal', false)" class="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-500 cursor-pointer">Cancel</button>
          <button
            @click="$emit('execute-transfer-merge', { mode: transferMode, toTableNumber: destinationTable })"
            :disabled="!destinationTable"
            class="px-4 py-2 rounded-xl text-xs font-bold bg-[#243859] hover:bg-[#334d7a] text-white disabled:opacity-40 cursor-pointer"
          >
            {{ transferMode === 'merge' ? 'Confirm Merge' : 'Confirm Transfer' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 4. 80MM KOT DISPATCH SLIP MODAL -->
    <div
      v-if="showKotModal && kotData"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      @click.self="$emit('update:showKotModal', false)"
    >
      <div class="w-full max-w-sm bg-white rounded-3xl border border-slate-200 shadow-2xl p-5 space-y-4">
        <div class="flex items-center justify-between pb-2 border-b border-slate-200">
          <div class="flex items-center gap-1.5 text-amber-700 font-extrabold text-xs">
            <Flame class="w-4 h-4" />
            <span>Delta KOT Fired to Kitchen!</span>
          </div>
          <button @click="$emit('update:showKotModal', false)" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"><X class="w-4 h-4" /></button>
        </div>

        <div class="p-4 rounded-2xl font-mono text-[11px] space-y-2 bg-[#1e293b] text-slate-200">
          <div class="text-center pb-2 border-b border-dashed border-slate-600">
            <h4 class="font-black text-xs text-white">*** KITCHEN ORDER TICKET ***</h4>
            <p class="text-amber-400 font-bold text-sm mt-0.5">#{{ kotData.kotNumber }}</p>
          </div>
          <div class="flex justify-between text-xs font-bold text-white">
            <span>{{ kotData.tableNumber }}</span>
            <span>PAX: {{ kotData.pax }}</span>
          </div>
          <div class="flex justify-between text-[10px] text-slate-400">
            <span>{{ kotData.station || kotData.section }}</span>
            <span>Captain: {{ kotData.captain }}</span>
          </div>
          <div class="py-2 border-t border-b border-dashed border-slate-600 space-y-2">
            <div v-for="(it, idx) in kotData.items" :key="idx" class="space-y-0.5">
              <div class="flex justify-between text-xs font-bold text-white">
                <span>{{ it.qty || it.quantity }} x {{ it.name }}</span>
              </div>
              <p v-if="it.preference && it.preference !== 'Regular'" class="text-[10px] text-amber-300 font-bold">
                [{{ it.preference }}]
              </p>
              <p v-if="it.notes" class="text-[10px] text-slate-300 italic">* {{ it.notes }}</p>
            </div>
          </div>
          <div class="text-center text-[10px] text-slate-400">Live on KDS Station Display</div>
        </div>

        <div class="flex items-center justify-end gap-2">
          <button @click="printKot" class="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer">
            <Printer class="w-3.5 h-3.5" /> Print
          </button>
          <button @click="$emit('update:showKotModal', false)" class="px-4 py-2 rounded-xl text-xs font-extrabold bg-amber-500 text-slate-950 cursor-pointer">
            Done
          </button>
        </div>
      </div>
    </div>

    <!-- 5. CAPTAIN QUICK-PIN MODAL -->
    <div
      v-if="showPinModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      @click.self="$emit('update:showPinModal', false)"
    >
      <div class="w-full max-w-sm bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 text-center space-y-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <KeyRound class="w-4 h-4 text-amber-600" />
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-900">Switch Captain (Quick-PIN)</h3>
          </div>
          <button @click="$emit('update:showPinModal', false)" class="text-slate-400 hover:text-slate-700 cursor-pointer"><X class="w-4 h-4" /></button>
        </div>

        <p class="text-xs text-slate-500">Enter 4-digit Captain PIN (1234 Ramesh · 7788 Suresh · 1111 Admin)</p>

        <div class="flex justify-center items-center gap-3 py-1">
          <div
            v-for="i in 4"
            :key="i"
            class="w-4 h-4 rounded-full border-2 transition-all"
            :class="enteredPin.length >= i ? 'bg-amber-500 border-amber-500 scale-110' : 'border-slate-300 bg-slate-100'"
          ></div>
        </div>

        <div v-if="pinError" class="p-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
          {{ pinError }}
        </div>

        <div class="grid grid-cols-3 gap-2">
          <button
            v-for="num in [1,2,3,4,5,6,7,8,9]"
            :key="num"
            @click="$emit('pin-key', num)"
            class="h-12 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-lg font-extrabold text-slate-900 cursor-pointer"
          >
            {{ num }}
          </button>
          <button @click="$emit('pin-clear')" class="h-12 rounded-2xl border border-slate-200 bg-rose-50 text-rose-700 text-xs font-bold uppercase cursor-pointer">Clear</button>
          <button @click="$emit('pin-key', 0)" class="h-12 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-lg font-extrabold text-slate-900 cursor-pointer">0</button>
          <button @click="$emit('pin-back')" class="h-12 rounded-2xl border border-slate-200 bg-slate-50 text-slate-600 text-sm font-bold cursor-pointer">⌫</button>
        </div>
      </div>
    </div>

    <!-- 6. VOID FIRED ITEM REASON MODAL -->
    <div
      v-if="showVoidModal && voidTargetItem"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      @click.self="$emit('update:showVoidModal', false)"
    >
      <div class="w-full max-w-sm bg-white rounded-3xl border border-slate-200 shadow-2xl p-5 space-y-4">
        <div class="flex items-center justify-between pb-2 border-b border-slate-200">
          <h3 class="font-extrabold text-sm text-rose-700">Void Fired Kitchen Item</h3>
          <button @click="$emit('update:showVoidModal', false)" class="text-slate-400 hover:text-slate-700 cursor-pointer"><X class="w-4 h-4" /></button>
        </div>
        <p class="text-xs text-slate-600">
          Voiding <strong>{{ voidTargetItem.quantity }}x {{ voidTargetItem.name }}</strong> will be recorded in the Super Core Audit Log.
        </p>
        <div class="space-y-2 text-xs">
          <label class="block font-bold text-slate-700">Select Reason</label>
          <select v-model="voidReason" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50">
            <option>Guest Changed Mind</option>
            <option>Wrong Entry by Captain</option>
            <option>Kitchen Delay / Unavailable</option>
            <option>Quality / Temperature Issue</option>
          </select>
        </div>
        <div class="flex items-center justify-end gap-2 pt-2">
          <button @click="$emit('update:showVoidModal', false)" class="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-500 cursor-pointer">Cancel</button>
          <button @click="$emit('confirm-void', voidReason)" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer">
            Confirm Void
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Tablet, X, Users, ArrowRightLeft, Flame, Printer, KeyRound } from 'lucide-vue-next'

const props = defineProps({
  showTablePicker: Boolean,
  showQueueModal: Boolean,
  showTransferMergeModal: Boolean,
  showKotModal: Boolean,
  showPinModal: Boolean,
  showVoidModal: Boolean,
  tables: { type: Array, default: () => [] },
  selectedTable: { type: Object, default: null },
  waitingQueue: { type: Array, default: () => [] },
  kotData: { type: Object, default: null },
  enteredPin: { type: String, default: '' },
  pinError: { type: String, default: '' },
  voidTargetItem: { type: Object, default: null }
})

defineEmits([
  'update:showTablePicker',
  'update:showQueueModal',
  'update:showTransferMergeModal',
  'update:showKotModal',
  'update:showPinModal',
  'update:showVoidModal',
  'select-table',
  'seat-waiting',
  'execute-transfer-merge',
  'pin-key',
  'pin-clear',
  'pin-back',
  'confirm-void'
])

const tableSection = ref('All')
const transferMode = ref('transfer')
const destinationTable = ref('')
const targetVacantForQueue = ref('')
const voidReason = ref('Guest Changed Mind')

const filteredTables = computed(() => {
  if (tableSection.value === 'All') return props.tables
  return props.tables.filter(t => t.section === tableSection.value)
})

const vacantTables = computed(() =>
  props.tables.filter(t => t.status === 'available' && t.tableNumber !== props.selectedTable?.tableNumber)
)

const occupiedTables = computed(() =>
  props.tables.filter(t => t.status === 'occupied' && t.tableNumber !== props.selectedTable?.tableNumber)
)

const transferTargetOptions = computed(() =>
  transferMode.value === 'merge' ? occupiedTables.value : vacantTables.value
)

watch(() => props.showQueueModal, (open) => {
  if (open && vacantTables.value.length > 0) {
    targetVacantForQueue.value = vacantTables.value[0].tableNumber
  }
})

watch([() => props.showTransferMergeModal, transferMode], () => {
  const opts = transferTargetOptions.value
  destinationTable.value = opts.length > 0 ? opts[0].tableNumber : ''
})

const statusBadge = (status) => {
  if (status === 'occupied') return 'bg-amber-50 text-amber-700 border-amber-200'
  if (status === 'reserved') return 'bg-sky-50 text-sky-700 border-sky-200'
  if (status === 'billed') return 'bg-purple-50 text-purple-700 border-purple-200'
  return 'bg-emerald-50 text-emerald-700 border-emerald-200'
}

const printKot = () => window.print()
</script>
