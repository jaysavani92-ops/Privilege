<template>
  <div
    v-if="modelValue && table"
    class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm"
    @click.self="$emit('update:modelValue', false)"
  >
    <div class="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
      <!-- Header -->
      <div class="px-5 py-4 bg-[#243859] text-white flex items-center justify-between shrink-0">
        <div>
          <h3 class="font-extrabold text-sm flex items-center gap-2">
            <CreditCard class="w-4 h-4 text-amber-400" />
            <span>Bill Settlement &amp; Digital GST Receipt — {{ table.tableNumber }}</span>
          </h3>
          <p class="text-[11px] text-slate-300 mt-0.5">
            {{ table.section }} • {{ pax }} Pax • Captain: {{ captainName }}
          </p>
        </div>
        <button @click="$emit('update:modelValue', false)" class="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer">
          <X class="w-4 h-4" />
        </button>
      </div>

      <!-- Body -->
      <div class="p-5 overflow-y-auto space-y-5 text-xs">
        <!-- 1. Guest & Royalty Loyalty Attachment -->
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <span class="font-extrabold text-slate-800 flex items-center gap-1.5">
              <Crown class="w-3.5 h-3.5 text-amber-600" />
              Guest Details &amp; Royalty Points
            </span>
            <span v-if="matchedMember" class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-bold">
              {{ matchedMember.tier }} • {{ matchedMember.pointsBalance }} pts
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              v-model="customerName"
              type="text"
              placeholder="Guest Name (e.g. Pareshbhai Kothari)"
              class="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 outline-none"
            />
            <input
              v-model="customerPhone"
              type="text"
              placeholder="Mobile (+91 98250 88991) for Loyalty & WhatsApp"
              class="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 outline-none"
            />
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2">
            <label v-if="matchedMember" class="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input v-model="redeemPoints" type="checkbox" class="rounded accent-amber-600" />
              <span>Redeem {{ Math.min(matchedMember.pointsBalance, Math.floor(grossTotal * 0.25)) }} pts (₹{{ Math.min(matchedMember.pointsBalance, Math.floor(grossTotal * 0.25)) }} off)</span>
            </label>
            <label class="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 cursor-pointer ml-auto">
              <input v-model="sendWhatsapp" type="checkbox" class="rounded accent-emerald-600" />
              <span>Send Digital GST Bill via WhatsApp</span>
            </label>
          </div>
        </div>

        <!-- 2. Discount & Per-Pax Split Calculator -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-slate-800">Privilege Discount</span>
              <span v-if="discountPercent > 5 && !managerUnlocked" class="text-[10px] font-bold text-rose-600">Manager PIN Needed</span>
            </div>
            <div class="flex items-center gap-1.5">
              <button
                v-for="pct in [0, 5, 10, 15]"
                :key="pct"
                @click="selectDiscount(pct)"
                class="flex-1 py-1.5 rounded-xl border font-bold text-xs transition cursor-pointer"
                :class="discountPercent === pct
                  ? 'bg-[#243859] text-white border-[#243859]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'"
              >
                {{ pct }}%
              </button>
            </div>
            <div v-if="showManagerPinBox" class="flex items-center gap-2 pt-1">
              <input
                v-model="managerPinInput"
                type="password"
                maxlength="4"
                placeholder="Manager PIN (1111)"
                class="flex-1 px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white text-xs"
              />
              <button @click="unlockDiscount" class="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs cursor-pointer">
                Apply
              </button>
            </div>
          </div>

          <!-- Split Per Person -->
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-slate-800">Split Bill by Guest</span>
              <div class="flex items-center gap-1.5">
                <button @click="splitPax = Math.max(1, splitPax - 1)" class="w-6 h-6 rounded-lg bg-white border border-slate-200 font-bold cursor-pointer">-</button>
                <span class="font-mono font-bold px-1">{{ splitPax }} Pax</span>
                <button @click="splitPax++" class="w-6 h-6 rounded-lg bg-white border border-slate-200 font-bold cursor-pointer">+</button>
              </div>
            </div>
            <div class="mt-2 flex items-baseline justify-between">
              <span class="text-[11px] text-slate-500">Per Guest Share:</span>
              <span class="text-lg font-extrabold text-amber-700 font-mono">₹{{ Math.ceil(finalPayable / splitPax).toLocaleString('en-IN') }}</span>
            </div>
          </div>
        </div>

        <!-- 3. Payment Method & Split Payment Builder -->
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <label class="font-extrabold text-slate-800">Payment Mode</label>
            <button
              @click="splitPayEnabled = !splitPayEnabled"
              class="text-[11px] font-bold text-amber-700 hover:underline cursor-pointer"
            >
              {{ splitPayEnabled ? 'Use Single Payment Mode' : '+ Split Payment (Cash + UPI / Card)' }}
            </button>
          </div>

          <div v-if="!splitPayEnabled" class="grid grid-cols-3 gap-2">
            <button
              v-for="mode in PAYMENT_MODES"
              :key="mode"
              @click="paymentMode = mode"
              class="p-2.5 rounded-xl border text-center transition font-bold text-xs cursor-pointer"
              :class="paymentMode === mode
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'"
            >
              {{ mode }}
            </button>
          </div>

          <!-- Split Payment Inputs -->
          <div v-else class="grid grid-cols-3 gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">UPI / QR (₹)</label>
              <input v-model.number="splits.upi" type="number" min="0" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-mono text-xs" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">Cash (₹)</label>
              <input v-model.number="splits.cash" type="number" min="0" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-mono text-xs" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-1">Card (₹)</label>
              <input v-model.number="splits.card" type="number" min="0" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-mono text-xs" />
            </div>
            <div class="col-span-3 flex items-center justify-between text-[11px] pt-1">
              <span class="text-slate-500">Split Total Entered:</span>
              <span class="font-mono font-bold" :class="splitTotalEntered === finalPayable ? 'text-emerald-700' : 'text-rose-600'">
                ₹{{ splitTotalEntered }} / ₹{{ finalPayable }}
              </span>
            </div>
          </div>
        </div>

        <!-- 4. Dynamic Scannable UPI QR + 80mm Thermal Slip -->
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
          <!-- Dynamic Scannable QR -->
          <div
            v-if="(!splitPayEnabled && paymentMode === 'UPI / QR') || (splitPayEnabled && splits.upi > 0)"
            class="sm:col-span-5 p-4 rounded-2xl border border-slate-200 bg-slate-50 text-center flex flex-col items-center justify-center space-y-2"
          >
            <p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Dynamic UPI QR</p>
            <img v-if="qrDataUrl" :src="qrDataUrl" alt="Dynamic UPI QR" class="w-36 h-36 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm" />
            <p class="font-mono font-extrabold text-sm text-slate-900">₹{{ upiPayAmount.toLocaleString('en-IN') }}.00</p>
            <p class="text-[10px] text-slate-500 font-mono">{{ bizSettings.upiId }}</p>
          </div>

          <!-- 80mm Receipt Summary -->
          <div
            :class="((!splitPayEnabled && paymentMode === 'UPI / QR') || (splitPayEnabled && splits.upi > 0)) ? 'sm:col-span-7' : 'sm:col-span-12'"
            class="p-4 rounded-2xl border border-slate-800 font-mono text-[11px] space-y-2 bg-[#1e293b] text-slate-200"
          >
            <div class="text-center pb-2 border-b border-dashed border-slate-600">
              <h4 class="font-black text-xs text-white">{{ bizSettings.businessName }}</h4>
              <p class="text-[10px] text-slate-400">{{ bizSettings.address }} • GSTIN: {{ bizSettings.gstin }}</p>
            </div>

            <div class="py-1 border-b border-dashed border-slate-600 space-y-1 max-h-32 overflow-y-auto">
              <div v-for="(it, i) in items" :key="i" class="flex justify-between">
                <span class="truncate pr-2">{{ it.quantity }}x {{ it.name }}</span>
                <span>₹{{ it.price * it.quantity }}</span>
              </div>
            </div>

            <div class="space-y-0.5 text-[11px]">
              <div class="flex justify-between text-slate-400">
                <span>Subtotal:</span><span>₹{{ rawSubtotal }}</span>
              </div>
              <div v-if="discountAmount > 0" class="flex justify-between text-emerald-400">
                <span>Discount ({{ discountPercent }}%):</span><span>-₹{{ discountAmount }}</span>
              </div>
              <div class="flex justify-between text-slate-400">
                <span>GST ({{ totalGstPct }}% CGST+SGST):</span><span>₹{{ totalGst }}</span>
              </div>
              <div v-if="redeemedAmount > 0" class="flex justify-between text-amber-300">
                <span>Royalty Points Redeemed:</span><span>-₹{{ redeemedAmount }}</span>
              </div>
              <div class="flex justify-between text-white font-extrabold text-sm pt-1.5 border-t border-slate-600">
                <span>NET PAYABLE:</span>
                <span class="text-amber-400">₹{{ finalPayable }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
        <button @click="printSlip" class="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold flex items-center gap-1.5 cursor-pointer">
          <Printer class="w-3.5 h-3.5 text-amber-600" />
          <span>Print 80mm Slip</span>
        </button>

        <button
          @click="confirmSettlement"
          :disabled="settling || (splitPayEnabled && splitTotalEntered !== finalPayable)"
          class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md transition disabled:opacity-50 cursor-pointer"
        >
          {{ settling ? 'Settling...' : `Confirm ₹${finalPayable} & Clear Table →` }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import QRCode from 'qrcode'
import { CreditCard, X, Crown, Printer } from 'lucide-vue-next'
import { useErpStore } from '@/stores/erpStore'
import { useAuthStore } from '@/stores/authStore'
import { superCoreApi } from '@/api/superCoreApi'

const PAYMENT_MODES = ['UPI / QR', 'Cash Counter', 'Credit / Debit Card']

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  table: { type: Object, default: null },
  items: { type: Array, default: () => [] },
  pax: { type: Number, default: 2 },
  captainName: { type: String, default: 'Captain' },
  settling: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue', 'confirm'])

const erpStore = useErpStore()
const authStore = useAuthStore()

const customerName = ref('')
const customerPhone = ref('')
const discountPercent = ref(0)
const pendingDiscount = ref(0)
const showManagerPinBox = ref(false)
const managerPinInput = ref('')
const managerUnlocked = ref(false)
const redeemPoints = ref(false)
const sendWhatsapp = ref(true)
const splitPax = ref(2)
const paymentMode = ref('UPI / QR')
const splitPayEnabled = ref(false)
const splits = reactive({ upi: 0, cash: 0, card: 0 })
const qrDataUrl = ref('')

const matchedMember = computed(() => {
  const digits = customerPhone.value.replace(/\D/g, '').slice(-10)
  if (!digits || digits.length < 6) return null
  return erpStore.loyaltyMembers.find(m => m.phone.replace(/\D/g, '').includes(digits)) || null
})

const rawSubtotal = computed(() => {
  if (props.items.length > 0) {
    return props.items.reduce((sum, i) => sum + (i.price * i.quantity), 0)
  }
  return Math.round((props.table?.orderAmount || 0) / 1.05)
})

const bizSettings = reactive({
  businessName: 'PRAYOSHA PRIVILEGE RESTAURANT',
  address: 'Dumas Road, Surat',
  gstin: '24AAAFP1234F1Z8',
  upiId: 'prayoshaprivilege@icici',
  upiMerchantName: 'Prayosha Privilege Surat',
  restaurantCgstPct: 2.5,
  restaurantSgstPct: 2.5
})

const totalGstPct = computed(() => (Number(bizSettings.restaurantCgstPct) || 0) + (Number(bizSettings.restaurantSgstPct) || 0))
const discountAmount = computed(() => Math.round(rawSubtotal.value * (discountPercent.value / 100)))
const discountedSub = computed(() => Math.max(0, rawSubtotal.value - discountAmount.value))
const totalGst = computed(() => Math.round(discountedSub.value * (totalGstPct.value / 100)))
const grossTotal = computed(() => discountedSub.value + totalGst.value)

const redeemedAmount = computed(() => {
  if (!redeemPoints.value || !matchedMember.value) return 0
  return Math.min(matchedMember.value.pointsBalance, Math.floor(grossTotal.value * 0.25))
})

const finalPayable = computed(() => Math.max(0, grossTotal.value - redeemedAmount.value))
const upiPayAmount = computed(() => splitPayEnabled.value ? (splits.upi || 0) : finalPayable.value)
const splitTotalEntered = computed(() => (splits.upi || 0) + (splits.cash || 0) + (splits.card || 0))

const regenerateQr = async () => {
  const amt = upiPayAmount.value
  const upiUri = `upi://pay?pa=${encodeURIComponent(bizSettings.upiId)}&pn=${encodeURIComponent(bizSettings.upiMerchantName)}&am=${amt}&cu=INR&tn=${encodeURIComponent(`Table ${props.table?.tableNumber || 'POS'}`)}`
  try {
    qrDataUrl.value = await QRCode.toDataURL(upiUri, { width: 220, margin: 1 })
  } catch {
    qrDataUrl.value = ''
  }
}

watch(() => [props.modelValue, props.table], async ([open]) => {
  if (open && props.table) {
    try {
      const sRes = await superCoreApi.getSettings()
      if (sRes.success && sRes.data) Object.assign(bizSettings, sRes.data)
    } catch {
      // Fallback to defaults
    }
    customerName.value = props.table.guestName || ''
    customerPhone.value = props.table.guestPhone || ''
    splitPax.value = Math.max(1, props.pax || 2)
    discountPercent.value = 0
    managerUnlocked.value = false
    showManagerPinBox.value = false
    redeemPoints.value = false
    splitPayEnabled.value = false
    splits.upi = Math.floor(finalPayable.value / 2)
    splits.cash = finalPayable.value - splits.upi
    splits.card = 0
    regenerateQr()
  }
})

watch([upiPayAmount, paymentMode, splitPayEnabled], regenerateQr)

const selectDiscount = (pct) => {
  if (pct <= 5 || managerUnlocked.value) {
    discountPercent.value = pct
    showManagerPinBox.value = false
  } else {
    pendingDiscount.value = pct
    showManagerPinBox.value = true
  }
}

const unlockDiscount = () => {
  if (managerPinInput.value === '1111' || managerPinInput.value === '2222') {
    managerUnlocked.value = true
    discountPercent.value = pendingDiscount.value
    showManagerPinBox.value = false
    managerPinInput.value = ''
    authStore.notify(`Manager unlocked ${discountPercent.value}% privilege discount.`, 'info')
  } else {
    authStore.notify('Invalid Manager PIN (try 1111 or 2222).', 'error')
  }
}

const printSlip = () => window.print()

const confirmSettlement = () => {
  const paymentSplits = []
  if (splitPayEnabled.value) {
    if (splits.upi > 0) paymentSplits.push({ mode: 'UPI / QR', amount: splits.upi })
    if (splits.cash > 0) paymentSplits.push({ mode: 'Cash Counter', amount: splits.cash })
    if (splits.card > 0) paymentSplits.push({ mode: 'Credit / Debit Card', amount: splits.card })
  }
  emit('confirm', {
    paymentMode: paymentMode.value,
    paymentSplits,
    discountPercent: discountPercent.value,
    pointsRedeemed: redeemedAmount.value,
    customerName: customerName.value || 'Walk-In Guest',
    customerPhone: customerPhone.value,
    loyaltyMemberId: matchedMember.value?.id || null,
    sendWhatsappReceipt: sendWhatsapp.value && !!customerPhone.value
  })
}
</script>
