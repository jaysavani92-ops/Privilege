<template>
  <div class="space-y-6">
    <!-- Header & Action -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Banquet Hall & Event Bookings</h2>
        <p class="text-xs text-slate-400">Manage Surat luxury halls, per-plate catering packages, and event dates</p>
      </div>

      <button
        @click="showBookingModal = true"
        class="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-slate-950 font-bold text-sm shadow transition"
      >
        <span>+ Book Banquet Event</span>
      </button>
    </div>

    <!-- Banquet Halls Showcase Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        v-for="hall in erpStore.halls"
        :key="hall.id"
        class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition flex flex-col"
      >
        <div class="h-44 relative overflow-hidden bg-slate-950">
          <img :src="hall.imageUrl" :alt="hall.name" class="w-full h-full object-cover" />
          <div class="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-sm text-brand-400 text-xs font-bold px-2.5 py-1 rounded-md border border-slate-800">
            ₹{{ hall.sessionRate.toLocaleString('en-IN') }} / Session
          </div>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
          <div>
            <h3 class="font-bold text-white text-base">{{ hall.name }}</h3>
            <p class="text-xs text-slate-400 mt-1 line-clamp-2">{{ hall.description }}</p>
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs py-2 border-y border-slate-800">
            <div>
              <span class="text-slate-400">Capacity:</span>
              <p class="font-semibold text-slate-200">{{ hall.capacityMin }} - {{ hall.capacityMax }} Pax</p>
            </div>
            <div>
              <span class="text-slate-400">Floor Area:</span>
              <p class="font-semibold text-slate-200">{{ hall.floorAreaSqft }} Sq. Ft.</p>
            </div>
          </div>

          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="(amenity, i) in hall.amenities.slice(0, 3)"
              :key="i"
              class="text-[10px] bg-slate-950 text-slate-300 px-2 py-0.5 rounded border border-slate-800"
            >
              {{ amenity }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Bookings Table with Filters -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 class="font-bold text-white text-base">Banquet Reservations & Contracts</h3>
          <p class="text-xs text-slate-400">Filter by confirmed status or event type</p>
        </div>

        <div class="flex items-center space-x-2">
          <button
            v-for="st in ['all', 'confirmed', 'tentative', 'inquiry']"
            :key="st"
            @click="filterStatus = st"
            class="px-3 py-1 rounded-md text-xs font-medium capitalize transition"
            :class="filterStatus === st ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40' : 'text-slate-400 hover:bg-slate-800'"
          >
            {{ st }}
          </button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Booking Code</th>
              <th class="py-3 px-4">Customer & Event</th>
              <th class="py-3 px-4">Hall & Slot</th>
              <th class="py-3 px-4">Event Date</th>
              <th class="py-3 px-4">Pax & Package</th>
              <th class="py-3 px-4">Financials</th>
              <th class="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="bk in filteredBookings"
              :key="bk.id"
              class="hover:bg-slate-950/40 transition"
            >
              <td class="py-3.5 px-4 font-mono font-bold text-brand-400">
                {{ bk.bookingCode }}
              </td>
              <td class="py-3.5 px-4">
                <div class="font-semibold text-white">{{ bk.customerName }}</div>
                <div class="text-[11px] text-slate-400">{{ bk.eventType }} • {{ bk.customerPhone }}</div>
              </td>
              <td class="py-3.5 px-4">
                <div class="text-slate-200 font-medium">{{ bk.hallName }}</div>
                <div class="text-[11px] text-slate-400">{{ bk.slotDisplay }}</div>
              </td>
              <td class="py-3.5 px-4 font-medium text-white">
                {{ bk.eventDate }}
              </td>
              <td class="py-3.5 px-4">
                <div class="font-semibold text-slate-200">{{ bk.expectedPax }} Guests</div>
                <div class="text-[11px] text-brand-400">₹{{ bk.perPlateRate }}/plate</div>
              </td>
              <td class="py-3.5 px-4">
                <div class="font-bold text-white">₹{{ bk.grandTotal.toLocaleString('en-IN') }}</div>
                <div class="text-[11px] text-emerald-400">Adv: ₹{{ bk.advanceReceived.toLocaleString('en-IN') }}</div>
                <div class="text-[11px] text-rose-400">Due: ₹{{ bk.balanceDue.toLocaleString('en-IN') }}</div>
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full"
                  :class="{
                    'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30': bk.status === 'confirmed',
                    'bg-amber-500/20 text-amber-300 border border-amber-500/30': bk.status === 'tentative',
                    'bg-sky-500/20 text-sky-300 border border-sky-500/30': bk.status === 'inquiry'
                  }"
                >
                  {{ bk.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Booking Modal -->
    <div
      v-if="showBookingModal"
      class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div class="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl p-6 space-y-4 my-8">
        <div class="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 class="text-lg font-bold text-white">New Banquet Event Booking</h3>
            <p class="text-xs text-slate-400">Prayosha Privilege Event Reservation System</p>
          </div>
          <button @click="showBookingModal = false" class="text-slate-400 hover:text-white text-xl">&times;</button>
        </div>

        <form @submit.prevent="submitBooking" class="space-y-4 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-slate-400 mb-1">Select Banquet Hall</label>
              <select v-model="form.hallId" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white">
                <option v-for="h in erpStore.halls" :key="h.id" :value="h.id">{{ h.name }} (₹{{ h.sessionRate }})</option>
              </select>
            </div>

            <div>
              <label class="block text-slate-400 mb-1">Event Type</label>
              <select v-model="form.eventType" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white">
                <option>Wedding Reception</option>
                <option>Ring Ceremony (Saghai)</option>
                <option>Sangeet & Garba Night</option>
                <option>Birthday / Anniversary Celebration</option>
                <option>Corporate Annual Gala</option>
              </select>
            </div>

            <div>
              <label class="block text-slate-400 mb-1">Event Date</label>
              <input type="date" v-model="form.eventDate" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white" />
            </div>

            <div>
              <label class="block text-slate-400 mb-1">Time Slot</label>
              <select v-model="form.slot" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white">
                <option value="morning_lunch">Morning / Lunch (10:00 AM - 03:30 PM)</option>
                <option value="evening_dinner">Evening / Dinner (06:30 PM - 11:30 PM)</option>
                <option value="full_day">Full Day (09:00 AM - 11:30 PM)</option>
              </select>
            </div>

            <div>
              <label class="block text-slate-400 mb-1">Customer / Host Name</label>
              <input type="text" v-model="form.customerName" placeholder="e.g. Ketanbhai Patel" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white" />
            </div>

            <div>
              <label class="block text-slate-400 mb-1">Phone Number</label>
              <input type="text" v-model="form.customerPhone" placeholder="+91 98250 12345" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white" />
            </div>

            <div>
              <label class="block text-slate-400 mb-1">Expected Pax Count</label>
              <input type="number" v-model.number="form.expectedPax" min="20" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white" />
            </div>

            <div>
              <label class="block text-slate-400 mb-1">Catering Package</label>
              <select v-model="form.cateringPackageId" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white">
                <option v-for="pkg in erpStore.cateringPackages" :key="pkg.id" :value="pkg.id">
                  {{ pkg.packageName }} (₹{{ pkg.perPlatePrice }}/plate)
                </option>
              </select>
            </div>

            <div>
              <label class="block text-slate-400 mb-1">Mandap & Decor Charges (₹)</label>
              <input type="number" v-model.number="form.decorCharges" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white" />
            </div>

            <div>
              <label class="block text-slate-400 mb-1">Advance Token Received (₹)</label>
              <input type="number" v-model.number="form.advanceReceived" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white" />
            </div>
          </div>

          <div>
            <label class="block text-slate-400 mb-1">Special Instructions & Jain Counters</label>
            <textarea v-model="form.specialRequests" rows="2" placeholder="e.g., Jain live counter, welcome drum entry" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white"></textarea>
          </div>

          <!-- Price Summary Preview -->
          <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <div class="flex justify-between text-slate-400">
              <span>Estimated Catering:</span>
              <span class="text-white font-medium">₹{{ computedCateringAmount.toLocaleString('en-IN') }}</span>
            </div>
            <div class="flex justify-between text-slate-400">
              <span>Estimated Tax (5% GST):</span>
              <span class="text-white font-medium">₹{{ computedGst.toLocaleString('en-IN') }}</span>
            </div>
            <div class="flex justify-between text-sm font-bold text-brand-400 pt-1 border-t border-slate-800">
              <span>Grand Total:</span>
              <span>₹{{ computedGrandTotal.toLocaleString('en-IN') }}</span>
            </div>
          </div>

          <div class="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              @click="showBookingModal = false"
              class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-5 py-2 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-slate-950 font-bold"
            >
              Confirm Reservation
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
import { banquetApi } from '@/api/banquetApi'

const erpStore = useErpStore()

const filterStatus = ref('all')
const showBookingModal = ref(false)

const form = reactive({
  hallId: 'hall-01',
  eventType: 'Wedding Reception',
  eventDate: '2026-12-10',
  slot: 'evening_dinner',
  customerName: '',
  customerPhone: '',
  customerEmail: '',
  expectedPax: 200,
  cateringPackageId: 'pkg-02',
  decorCharges: 35000,
  djSoundCharges: 15000,
  extraServicesCharges: 0,
  advanceReceived: 50000,
  specialRequests: ''
})

const selectedPackage = computed(() => {
  return erpStore.cateringPackages.find(p => p.id === form.cateringPackageId)
})

const selectedHall = computed(() => {
  return erpStore.halls.find(h => h.id === form.hallId)
})

const computedCateringAmount = computed(() => {
  const rate = selectedPackage.value ? selectedPackage.value.perPlatePrice : 650
  return (form.expectedPax || 0) * rate
})

const computedGrandTotal = computed(() => {
  const hallRent = selectedHall.value ? selectedHall.value.sessionRate : 50000
  const subtotal = computedCateringAmount.value + hallRent + (form.decorCharges || 0) + (form.djSoundCharges || 0)
  const gst = Math.round(subtotal * 0.05)
  return subtotal + gst
})

const computedGst = computed(() => {
  const hallRent = selectedHall.value ? selectedHall.value.sessionRate : 50000
  const subtotal = computedCateringAmount.value + hallRent + (form.decorCharges || 0) + (form.djSoundCharges || 0)
  return Math.round(subtotal * 0.05)
})

const filteredBookings = computed(() => {
  if (filterStatus.value === 'all') return erpStore.bookings
  return erpStore.bookings.filter(b => b.status === filterStatus.value)
})

const submitBooking = async () => {
  try {
    const res = await banquetApi.createBooking(form)
    if (res.success) {
      alert(`🎉 Booking created successfully! Reference Code: ${res.data.bookingCode}`)
      erpStore.bookings.unshift(res.data)
      showBookingModal.value = false
    }
  } catch (err) {
    alert(err.message || 'Failed to create booking')
  }
}
</script>
