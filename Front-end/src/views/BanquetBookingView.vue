<template>
  <div class="space-y-6">
    <!-- Hero Command Banner -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-start sm:items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-md">
          <Sparkles class="w-5 h-5" />
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Banquet Hall &amp; Event Bookings</h1>
            <span class="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
              Up to 1,200 Pax Grand Hall
            </span>
          </div>
          <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
            Reservations, Slot Conflict Protection, Catering Packages, Advance Tracking &amp; Function Prospectus (BFP)
          </p>
        </div>
      </div>

      <button
        @click="openBookingModal()"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md transition cursor-pointer"
      >
        <Plus class="w-4 h-4" />
        <span>Book Banquet / Lawn Event</span>
      </button>
    </div>

    <!-- Banquet Halls Showcase Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="hall in erpStore.halls"
        :key="hall.id"
        class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-amber-300 transition flex flex-col"
      >
        <div class="h-44 relative overflow-hidden bg-slate-100">
          <img v-if="hall.imageUrl" :src="hall.imageUrl" :alt="hall.name" class="w-full h-full object-cover" />
          <div class="absolute top-3 right-3 bg-slate-950/85 text-amber-300 text-xs font-extrabold px-3 py-1 rounded-xl font-mono">
            ₹{{ (hall.sessionRate || 0).toLocaleString('en-IN') }} / Session
          </div>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
          <div>
            <h3 class="font-extrabold text-slate-900 text-base">{{ hall.name }}</h3>
            <p class="text-xs text-slate-500 mt-1 line-clamp-2">{{ hall.description }}</p>
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs py-2.5 border-y border-slate-100">
            <div>
              <span class="text-slate-400 text-[11px]">Capacity</span>
              <p class="font-bold text-slate-900">{{ hall.capacityMin }} – {{ hall.capacityMax }} Pax</p>
            </div>
            <div>
              <span class="text-slate-400 text-[11px]">Floor Area</span>
              <p class="font-bold text-slate-900">{{ (hall.floorAreaSqft || 0).toLocaleString('en-IN') }} Sq. Ft.</p>
            </div>
          </div>

          <div class="flex items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1">
              <span
                v-for="(amenity, i) in (hall.amenities || []).slice(0, 2)"
                :key="i"
                class="text-[10px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded-lg border border-slate-200 font-semibold"
              >
                {{ amenity }}
              </span>
            </div>
            <button
              @click="openBookingModal(hall.id)"
              class="px-3 py-1.5 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-[11px] font-bold transition cursor-pointer shrink-0"
            >
              Book Hall
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Bookings Table with Filters & Actions -->
    <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 class="font-extrabold text-slate-900 text-base">Banquet Reservations &amp; Contracts</h3>
          <p class="text-xs text-slate-500">Manage confirmations, advance receipts &amp; print Banquet Function Prospectus (BFP)</p>
        </div>

        <div class="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            v-for="st in ['all', 'confirmed', 'tentative', 'cancelled']"
            :key="st"
            @click="filterStatus = st"
            class="px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition cursor-pointer"
            :class="filterStatus === st ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'"
          >
            {{ st }}
          </button>
        </div>
      </div>

      <div class="overflow-x-auto border border-slate-200 rounded-xl">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
            <tr>
              <th class="py-3 px-4">Code</th>
              <th class="py-3 px-4">Customer &amp; Event</th>
              <th class="py-3 px-4">Venue &amp; Slot</th>
              <th class="py-3 px-4">Event Date</th>
              <th class="py-3 px-4">Pax &amp; Package</th>
              <th class="py-3 px-4">Financials</th>
              <th class="py-3 px-4">Status</th>
              <th class="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr
              v-for="bk in filteredBookings"
              :key="bk.id"
              class="hover:bg-slate-50/70 transition"
            >
              <td class="py-3.5 px-4 font-mono font-extrabold text-amber-700">
                {{ bk.bookingCode }}
              </td>
              <td class="py-3.5 px-4">
                <div class="font-bold text-slate-900">{{ bk.customerName }}</div>
                <div class="text-[11px] text-slate-500">{{ bk.eventType }} • {{ bk.customerPhone }}</div>
              </td>
              <td class="py-3.5 px-4">
                <div class="text-slate-800 font-semibold">{{ bk.hallName }}</div>
                <div class="text-[11px] text-slate-500">{{ bk.slotDisplay }}</div>
              </td>
              <td class="py-3.5 px-4 font-mono font-bold text-slate-900">
                {{ bk.eventDate }}
              </td>
              <td class="py-3.5 px-4">
                <div class="font-bold text-slate-900">{{ bk.expectedPax }} Guests</div>
                <div class="text-[11px] text-amber-700 font-semibold">₹{{ bk.perPlateRate }}/plate</div>
              </td>
              <td class="py-3.5 px-4 font-mono">
                <div class="font-extrabold text-slate-900">₹{{ (bk.grandTotal || 0).toLocaleString('en-IN') }}</div>
                <div class="text-[11px] text-emerald-700">Adv: ₹{{ (bk.advanceReceived || 0).toLocaleString('en-IN') }}</div>
                <div class="text-[11px] text-rose-600">Due: ₹{{ (bk.balanceDue || 0).toLocaleString('en-IN') }}</div>
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border"
                  :class="{
                    'bg-emerald-50 text-emerald-700 border-emerald-200': bk.status === 'confirmed',
                    'bg-amber-50 text-amber-700 border-amber-200': bk.status === 'tentative',
                    'bg-rose-50 text-rose-700 border-rose-200': bk.status === 'cancelled'
                  }"
                >
                  {{ bk.status }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                <button
                  v-if="bk.status === 'tentative'"
                  @click="confirmBooking(bk)"
                  class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  v-if="bk.balanceDue > 0 && bk.status !== 'cancelled'"
                  @click="openAdvanceModal(bk)"
                  class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 font-bold text-[11px] cursor-pointer"
                >
                  + Advance
                </button>
                <button
                  @click="bfpBooking = bk"
                  class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px] cursor-pointer"
                >
                  📄 BFP
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Booking Modal -->
    <div
      v-if="showBookingModal"
      class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      @click.self="showBookingModal = false"
    >
      <div class="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl p-6 space-y-4 my-8 shadow-2xl">
        <div class="flex items-center justify-between pb-3 border-b border-slate-200">
          <div>
            <h3 class="text-lg font-extrabold text-slate-900">New Banquet / Lawn Event Booking</h3>
            <p class="text-xs text-slate-500">Slot conflict protection &amp; Super Core GST ({{ banquetGstPct }}%) applied automatically</p>
          </div>
          <button @click="showBookingModal = false" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer">
            <X class="w-4 h-4" />
          </button>
        </div>

        <form @submit.prevent="submitBooking" class="space-y-4 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Select Venue (Hall / Lawn)</label>
              <select v-model="form.hallId" required class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 font-semibold">
                <optgroup label="Indoor Banquet Halls">
                  <option v-for="h in erpStore.halls" :key="h.id" :value="h.id">
                    {{ h.name }} (₹{{ (h.sessionRate || 0).toLocaleString('en-IN') }})
                  </option>
                </optgroup>
                <optgroup label="Open Party Plot Lawns">
                  <option v-for="l in lawns" :key="l.id" :value="l.id">
                    {{ l.name }} (₹{{ (l.rentalRate || 0).toLocaleString('en-IN') }})
                  </option>
                </optgroup>
              </select>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Event Type</label>
              <select v-model="form.eventType" required class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900">
                <option>Wedding Reception</option>
                <option>Ring Ceremony (Saghai)</option>
                <option>Sangeet &amp; Garba Night</option>
                <option>Birthday / Anniversary Celebration</option>
                <option>Corporate Annual Gala</option>
              </select>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Event Date</label>
              <input type="date" v-model="form.eventDate" required class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900" />
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Time Slot</label>
              <select v-model="form.slot" required class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900">
                <option value="morning_lunch">Morning / Lunch (10:00 AM - 03:30 PM)</option>
                <option value="evening_dinner">Evening / Dinner (06:30 PM - 11:30 PM)</option>
                <option value="full_day">Full Day (09:00 AM - 11:30 PM)</option>
              </select>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Customer / Host Name *</label>
              <input type="text" v-model="form.customerName" placeholder="e.g. Ketanbhai Patel" required class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900" />
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Phone Number *</label>
              <input type="text" v-model="form.customerPhone" placeholder="+91 98250 12345" required class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900" />
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Expected Pax Count</label>
              <input type="number" v-model.number="form.expectedPax" min="20" required class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 font-mono" />
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Catering Package</label>
              <select v-model="form.cateringPackageId" class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900">
                <option v-for="pkg in erpStore.cateringPackages" :key="pkg.id" :value="pkg.id">
                  {{ pkg.packageName || pkg.name }} (₹{{ pkg.perPlatePrice ?? pkg.pricePerPlate }}/plate)
                </option>
              </select>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Mandap &amp; Decor Charges (₹)</label>
              <input type="number" v-model.number="form.decorCharges" class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 font-mono" />
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Advance Token Received (₹)</label>
              <input type="number" v-model.number="form.advanceReceived" class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 font-mono" />
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-bold text-slate-600 mb-1">Special Instructions &amp; Jain Counters</label>
            <textarea v-model="form.specialRequests" rows="2" placeholder="e.g., Jain live counter, welcome drum entry" class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900"></textarea>
          </div>

          <!-- Price Summary Preview -->
          <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1.5">
            <div class="flex justify-between text-slate-600">
              <span>Estimated Catering ({{ form.expectedPax }} pax):</span>
              <span class="text-slate-900 font-bold font-mono">₹{{ computedCateringAmount.toLocaleString('en-IN') }}</span>
            </div>
            <div class="flex justify-between text-slate-600">
              <span>Venue Rental + Decor + Sound:</span>
              <span class="text-slate-900 font-bold font-mono">₹{{ computedExtrasAndVenue.toLocaleString('en-IN') }}</span>
            </div>
            <div class="flex justify-between text-slate-600">
              <span>Estimated Tax ({{ banquetGstPct }}% GST):</span>
              <span class="text-slate-900 font-bold font-mono">₹{{ computedGst.toLocaleString('en-IN') }}</span>
            </div>
            <div class="flex justify-between text-sm font-extrabold text-amber-800 pt-2 border-t border-slate-200">
              <span>Grand Total:</span>
              <span class="font-mono">₹{{ computedGrandTotal.toLocaleString('en-IN') }}</span>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button
              type="button"
              @click="showBookingModal = false"
              class="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold shadow-sm cursor-pointer"
            >
              Confirm Reservation
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Record Advance Payment Modal -->
    <div
      v-if="advanceModalBooking"
      class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
      @click.self="advanceModalBooking = null"
    >
      <div class="bg-white border border-slate-200 rounded-2xl w-full max-w-sm p-5 space-y-4 shadow-2xl">
        <h3 class="font-extrabold text-slate-900 text-sm">Record Advance — {{ advanceModalBooking.bookingCode }}</h3>
        <p class="text-xs text-slate-500">
          Host: <strong>{{ advanceModalBooking.customerName }}</strong> • Balance Due:
          <strong class="text-rose-600 font-mono">₹{{ (advanceModalBooking.balanceDue || 0).toLocaleString('en-IN') }}</strong>
        </p>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Amount Received (₹)</label>
          <input v-model.number="advancePayAmount" type="number" min="1" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-slate-900" />
        </div>
        <div class="flex justify-end gap-2">
          <button @click="advanceModalBooking = null" class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold cursor-pointer">Cancel</button>
          <button @click="submitAdvance" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer">
            Save Payment
          </button>
        </div>
      </div>
    </div>

    <!-- Banquet Function Prospectus (BFP) Print Modal -->
    <div
      v-if="bfpBooking"
      class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      @click.self="bfpBooking = null"
    >
      <div class="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl p-6 space-y-5 shadow-2xl my-8">
        <div class="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <span class="text-[10px] font-extrabold uppercase tracking-widest text-amber-700">Banquet Function Prospectus (BFP)</span>
            <h3 class="text-lg font-black text-slate-900">PRAYOSHA PRIVILEGE • {{ bfpBooking.bookingCode }}</h3>
          </div>
          <div class="flex items-center gap-2">
            <button @click="printBfp" class="px-3.5 py-2 rounded-xl bg-[#243859] text-white text-xs font-bold cursor-pointer">
              🖨️ Print BFP
            </button>
            <button @click="bfpBooking = null" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer">
              <X class="w-4 h-4" />
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div><span class="text-slate-400">Host / Client:</span><p class="font-bold text-slate-900">{{ bfpBooking.customerName }} ({{ bfpBooking.customerPhone }})</p></div>
          <div><span class="text-slate-400">Venue:</span><p class="font-bold text-slate-900">{{ bfpBooking.hallName }}</p></div>
          <div><span class="text-slate-400">Event &amp; Date:</span><p class="font-bold text-slate-900">{{ bfpBooking.eventType }} • {{ bfpBooking.eventDate }}</p></div>
          <div><span class="text-slate-400">Slot &amp; Pax:</span><p class="font-bold text-slate-900">{{ bfpBooking.slotDisplay }} • {{ bfpBooking.expectedPax }} Pax</p></div>
          <div class="col-span-2"><span class="text-slate-400">Catering Package:</span><p class="font-bold text-amber-800">{{ bfpBooking.cateringPackageName }} (₹{{ bfpBooking.perPlateRate }}/plate)</p></div>
          <div v-if="bfpBooking.specialRequests" class="col-span-2">
            <span class="text-slate-400">Special Kitchen &amp; Event Notes:</span>
            <p class="font-semibold text-slate-800">{{ bfpBooking.specialRequests }}</p>
          </div>
        </div>

        <div class="border border-slate-200 rounded-xl p-4 text-xs space-y-1.5 font-mono">
          <div class="flex justify-between"><span>Catering Total:</span><span>₹{{ (bfpBooking.cateringAmount || 0).toLocaleString('en-IN') }}</span></div>
          <div class="flex justify-between"><span>Venue Rental:</span><span>₹{{ (bfpBooking.hallRent || 0).toLocaleString('en-IN') }}</span></div>
          <div class="flex justify-between"><span>Decor + DJ/Sound:</span><span>₹{{ ((bfpBooking.decorCharges || 0) + (bfpBooking.djSoundCharges || 0)).toLocaleString('en-IN') }}</span></div>
          <div class="flex justify-between"><span>GST ({{ bfpBooking.gstPct || banquetGstPct }}%):</span><span>₹{{ (bfpBooking.taxAmount || 0).toLocaleString('en-IN') }}</span></div>
          <div class="flex justify-between font-extrabold text-sm pt-2 border-t border-slate-200">
            <span>GRAND TOTAL:</span><span>₹{{ (bfpBooking.grandTotal || 0).toLocaleString('en-IN') }}</span>
          </div>
          <div class="flex justify-between text-emerald-700 font-bold">
            <span>Advance Received:</span><span>₹{{ (bfpBooking.advanceReceived || 0).toLocaleString('en-IN') }}</span>
          </div>
          <div class="flex justify-between text-rose-600 font-extrabold">
            <span>BALANCE DUE:</span><span>₹{{ (bfpBooking.balanceDue || 0).toLocaleString('en-IN') }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { Sparkles, Plus, X } from 'lucide-vue-next'
import { useErpStore } from '@/stores/erpStore'
import { useAuthStore } from '@/stores/authStore'
import { banquetApi } from '@/api/banquetApi'
import { extendedApi } from '@/api/extendedApi'
import { superCoreApi } from '@/api/superCoreApi'

const erpStore = useErpStore()
const authStore = useAuthStore()

const filterStatus = ref('all')
const showBookingModal = ref(false)
const lawns = ref([])
const banquetGstPct = ref(18)

const advanceModalBooking = ref(null)
const advancePayAmount = ref(25000)
const bfpBooking = ref(null)

const form = reactive({
  hallId: 'hall-01',
  eventType: 'Wedding Reception',
  eventDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
  slot: 'evening_dinner',
  customerName: '',
  customerPhone: '',
  customerEmail: '',
  expectedPax: 200,
  cateringPackageId: '',
  decorCharges: 35000,
  djSoundCharges: 15000,
  extraServicesCharges: 0,
  advanceReceived: 50000,
  specialRequests: ''
})

const openBookingModal = (venueId = null) => {
  if (venueId) form.hallId = venueId
  else if (erpStore.halls.length > 0 && !form.hallId) form.hallId = erpStore.halls[0].id
  if (!form.cateringPackageId && erpStore.cateringPackages.length > 0) {
    form.cateringPackageId = erpStore.cateringPackages[0].id
  }
  showBookingModal.value = true
}

const selectedPackage = computed(() =>
  erpStore.cateringPackages.find(p => p.id === form.cateringPackageId)
)

const selectedVenue = computed(() =>
  erpStore.halls.find(h => h.id === form.hallId) || lawns.value.find(l => l.id === form.hallId)
)

const computedCateringAmount = computed(() => {
  const rate = selectedPackage.value ? (selectedPackage.value.perPlatePrice ?? selectedPackage.value.pricePerPlate ?? 650) : 650
  return (form.expectedPax || 0) * rate
})

const computedExtrasAndVenue = computed(() => {
  const hallRent = selectedVenue.value ? (selectedVenue.value.sessionRate ?? selectedVenue.value.rentalRate ?? 50000) : 50000
  return hallRent + (form.decorCharges || 0) + (form.djSoundCharges || 0)
})

const computedGst = computed(() => {
  const subtotal = computedCateringAmount.value + computedExtrasAndVenue.value
  return Math.round(subtotal * (banquetGstPct.value / 100))
})

const computedGrandTotal = computed(() => {
  return computedCateringAmount.value + computedExtrasAndVenue.value + computedGst.value
})

const filteredBookings = computed(() => {
  if (filterStatus.value === 'all') return erpStore.bookings
  return erpStore.bookings.filter(b => b.status === filterStatus.value)
})

const submitBooking = async () => {
  try {
    const res = await banquetApi.createBooking(form)
    if (res.success) {
      authStore.notify(`Booking ${res.data.bookingCode} created!`, 'success')
      erpStore.bookings.unshift(res.data)
      showBookingModal.value = false
    }
  } catch (err) {
    authStore.notify(err?.message || err?.response?.data?.message || 'Failed to create booking', 'error')
  }
}

const confirmBooking = async (bk) => {
  const res = await banquetApi.updateStatus(bk.id, { status: 'confirmed' })
  if (res.success) {
    bk.status = 'confirmed'
    authStore.notify(`Confirmed booking ${bk.bookingCode}`, 'success')
  }
}

const openAdvanceModal = (bk) => {
  advanceModalBooking.value = bk
  advancePayAmount.value = Math.min(25000, bk.balanceDue || 25000)
}

const submitAdvance = async () => {
  if (!advanceModalBooking.value || advancePayAmount.value <= 0) return
  const res = await banquetApi.updateStatus(advanceModalBooking.value.id, {
    advancePayment: advancePayAmount.value,
    status: 'confirmed'
  })
  if (res.success && res.data) {
    Object.assign(advanceModalBooking.value, res.data)
    authStore.notify(`Recorded ₹${advancePayAmount.value.toLocaleString('en-IN')} advance!`, 'success')
    advanceModalBooking.value = null
  }
}

const printBfp = () => {
  window.print()
}

onMounted(async () => {
  try {
    const [lRes, sRes] = await Promise.all([
      extendedApi.getLawns(),
      superCoreApi.getSettings()
    ])
    if (lRes.success) lawns.value = lRes.data
    if (sRes.success && sRes.data?.banquetGstPct !== undefined) {
      banquetGstPct.value = sRes.data.banquetGstPct
    }
  } catch {
    // Fallback gracefully
  }
})
</script>
