<template>
  <div class="space-y-4">
    <!-- STEEL-NAVY CAPTAIN POS COMMAND HEADER -->
    <div class="erp-hero-banner rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2.5">
        <!-- Captain Identity + PIN Switch -->
        <div class="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/10 border border-white/15">
          <Tablet class="w-4 h-4 text-amber-400 shrink-0" />
          <div>
            <p class="text-[9px] uppercase tracking-wider font-bold text-slate-300 leading-none">Captain POS Terminal</p>
            <p class="text-xs font-extrabold text-white leading-tight mt-0.5">
              {{ activeCaptain.name }} <span class="text-amber-300 font-semibold">({{ activeCaptain.assignedSection }})</span>
            </p>
          </div>
          <button
            @click="showPinModal = true"
            class="ml-1 px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-extrabold transition cursor-pointer"
            title="Switch Captain via 4-Digit PIN"
          >
            PIN Switch
          </button>
        </div>

        <!-- Dine-In vs Takeaway Parcel Toggle -->
        <div class="flex items-center bg-white/10 border border-white/15 p-1 rounded-xl text-xs font-bold">
          <button
            @click="orderMode = 'dine_in'"
            class="px-3 py-1.5 rounded-lg transition cursor-pointer"
            :class="orderMode === 'dine_in' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-200 hover:text-white'"
          >
            🍽️ Dine-In
          </button>
          <button
            @click="orderMode = 'takeaway'"
            class="px-3 py-1.5 rounded-lg transition cursor-pointer"
            :class="orderMode === 'takeaway' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-200 hover:text-white'"
          >
            🥡 Parcel / Takeaway
          </button>
        </div>
      </div>

      <!-- Table Picker + Queue Seat + Transfer/Merge + Floor Map -->
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-if="orderMode === 'dine_in'"
          @click="showTablePicker = true"
          class="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white keep-white transition cursor-pointer"
        >
          <div class="text-left">
            <span class="text-[9px] uppercase tracking-wider text-slate-300 font-bold block leading-none">Active Table</span>
            <span class="text-xs font-extrabold flex items-center gap-1.5 mt-0.5">
              <span>{{ selectedTable?.tableNumber || 'Select Table' }}</span>
              <span
                v-if="selectedTable?.seatedAt"
                class="text-[10px] font-mono text-amber-300"
              >
                • {{ elapsedLabel(selectedTable.seatedAt) }}
              </span>
              <span
                v-if="selectedTable?.readyKotsCount > 0"
                class="px-1.5 py-0.2 rounded-full bg-emerald-500 text-white text-[9px] font-extrabold animate-pulse"
              >
                {{ selectedTable.readyKotsCount }} Ready
              </span>
            </span>
          </div>
          <ChevronDown class="w-3.5 h-3.5 text-amber-300" />
        </button>

        <!-- Seat From Waiting Queue -->
        <button
          @click="showQueueModal = true"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white keep-white text-xs font-bold transition cursor-pointer"
        >
          <Users class="w-3.5 h-3.5 text-emerald-300" />
          <span>Queue</span>
          <span class="px-1.5 py-0.2 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold">
            {{ erpStore.waitingQueueActive.length }}
          </span>
        </button>

        <!-- Transfer / Merge -->
        <button
          v-if="orderMode === 'dine_in' && selectedTable?.status === 'occupied'"
          @click="showTransferMergeModal = true"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white keep-white text-xs font-bold transition cursor-pointer"
          title="Transfer or Merge Table"
        >
          <ArrowRightLeft class="w-3.5 h-3.5 text-sky-300" />
          <span class="hidden sm:inline">Transfer / Merge</span>
        </button>

        <router-link
          to="/restaurant"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white keep-white text-xs font-bold transition"
        >
          <Utensils class="w-3.5 h-3.5 text-amber-300" />
          <span class="hidden sm:inline">Floor Map</span>
        </router-link>
      </div>
    </div>

    <!-- KDS READY PICKUP BANNER (AUTO-POLLING ALERT) -->
    <div
      v-if="erpStore.readyKdsTickets.length > 0"
      class="px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs"
    >
      <div class="flex items-center gap-2 text-emerald-800 font-bold">
        <Bell class="w-4 h-4 text-emerald-600 animate-bounce" />
        <span>Kitchen Ready at Pass:</span>
        <span
          v-for="t in erpStore.readyKdsTickets"
          :key="t.id"
          class="px-2 py-0.5 rounded-full bg-white border border-emerald-300 text-emerald-700 font-mono text-[11px]"
        >
          {{ t.tableNumber }} ({{ t.kotNumber }})
        </span>
      </div>
      <router-link to="/kds" class="text-emerald-700 font-extrabold hover:underline">Open KDS &rarr;</router-link>
    </div>

    <!-- MAIN TWO-PANE POS WORKSPACE -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <!-- LEFT PANE: FOOD CATALOG & QUICK ADD-ONS (7 COLS) -->
      <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <!-- Search & Jain Filter -->
        <div class="p-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div class="relative flex-1 min-w-[200px]">
            <Search class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search dish (Soup, Locho, Paneer, Undhiyu, Naan)..."
              class="w-full pl-9 pr-3 py-2 rounded-xl text-xs border border-slate-200 bg-white text-slate-900"
            />
          </div>

          <button
            @click="filterJainOnly = !filterJainOnly"
            class="px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer"
            :class="filterJainOnly
              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'"
          >
            🟡 Jain Friendly Only
          </button>
        </div>

        <!-- 1-Tap Quick Repeat Add-Ons Bar -->
        <div class="px-3 py-2 bg-amber-50/50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 shrink-0 mr-1">Quick Add-On:</span>
          <button
            v-for="addon in quickAddOns"
            :key="addon.id"
            @click="addToCart(addon)"
            class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-100 border border-amber-200 text-[11px] font-bold text-slate-800 whitespace-nowrap transition cursor-pointer"
          >
            + {{ addon.short }} (₹{{ addon.price }})
          </button>
        </div>

        <!-- Category Chips -->
        <div class="px-3 py-2.5 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectedCategory = cat"
            class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition border cursor-pointer"
            :class="selectedCategory === cat
              ? 'bg-[#243859] text-white border-[#243859] shadow-sm'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Touch Menu Grid -->
        <div class="p-3 sm:p-4 grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[640px] overflow-y-auto">
          <div
            v-for="dish in filteredDishes"
            :key="dish.id"
            @click="dish.isAvailable !== false && addToCart(dish)"
            class="rounded-2xl p-3 border transition-all flex flex-col justify-between group shadow-sm"
            :class="dish.isAvailable === false
              ? 'bg-slate-100 border-slate-200 opacity-55 cursor-not-allowed'
              : 'bg-white border-slate-200 hover:border-amber-400 hover:shadow cursor-pointer active:scale-[0.98]'"
          >
            <div>
              <div class="flex items-start justify-between gap-1.5">
                <span class="text-xs font-extrabold text-slate-900 leading-snug group-hover:text-amber-700 transition line-clamp-2">
                  {{ dish.name }}
                </span>
                <span
                  v-if="dish.isJain"
                  class="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0 mt-1"
                  title="Jain Option Available"
                ></span>
              </div>

              <!-- BOM Low Stock / Sold Out Warning -->
              <div v-if="dish.isAvailable === false" class="mt-1 inline-block px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[9px] font-extrabold uppercase">
                86'd Sold Out
              </div>
              <div
                v-else-if="getDishWarning(dish)"
                class="mt-1 inline-block px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold"
                :title="`Low ingredient: ${getDishWarning(dish).join(', ')}`"
              >
                ⚠️ Low Stock BOM
              </div>

              <p class="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                {{ dish.description }}
              </p>
            </div>

            <div class="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between gap-1">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-extrabold font-mono text-amber-700">₹{{ dish.price }}</span>
                <span v-if="dish.weight" class="text-[10px] font-mono text-slate-400">• {{ dish.weight }}</span>
              </div>
              <span
                v-if="getNewItemQty(dish.id) > 0"
                class="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-black text-[11px] flex items-center justify-center shadow-sm"
              >
                {{ getNewItemQty(dish.id) }}
              </span>
              <span
                v-else
                class="text-[10px] px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 font-bold uppercase"
              >
                + Add
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT PANE: DELTA KOT TICKET, RUNNING ITEMS & SETTLEMENT (5 COLS) -->
      <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <!-- Ticket Header + Guest/Royalty Quick Lookup -->
        <div class="p-3.5 bg-slate-50 border-b border-slate-200 space-y-2.5">
          <div class="flex items-center justify-between">
            <div>
              <div class="flex items-center gap-2">
                <h3 class="text-sm font-extrabold text-slate-900">
                  {{ orderMode === 'takeaway' ? 'Takeaway / Parcel Ticket' : `${selectedTable?.tableNumber || 'T-01'} (${selectedTable?.section || 'Hall'})` }}
                </h3>
                <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                  #{{ currentKotNumber }}
                </span>
              </div>

              <!-- Pax Selector (Dine-in) -->
              <div v-if="orderMode === 'dine_in'" class="flex items-center gap-1.5 mt-1.5 text-[11px] text-slate-500">
                <span class="font-semibold">Pax:</span>
                <button
                  v-for="p in [2, 4, 6, 8]"
                  :key="p"
                  @click="selectedPax = p"
                  class="px-2 py-0.5 rounded-lg text-[10px] font-bold border transition cursor-pointer"
                  :class="selectedPax === p ? 'bg-[#243859] text-white border-[#243859]' : 'bg-white text-slate-600 border-slate-200'"
                >
                  {{ p }}
                </button>
              </div>
            </div>

            <button
              v-if="newCart.length > 0"
              @click="newCart = []"
              class="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
            >
              Clear New
            </button>
          </div>

          <!-- Guest & Loyalty Quick Attach -->
          <div class="flex items-center gap-2">
            <div class="relative flex-1">
              <Crown class="w-3.5 h-3.5 text-amber-600 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                v-model="guestLookupPhone"
                type="text"
                placeholder="Guest mobile or name (Loyalty Lookup)..."
                class="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-white text-[11px] text-slate-900"
              />
            </div>
            <button
              v-if="foundLoyaltyMember"
              @click="attachLoyaltyToTable"
              class="px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-900 text-[10px] font-extrabold whitespace-nowrap cursor-pointer"
            >
              {{ foundLoyaltyMember.tier }} • Attach
            </button>
          </div>
          <div v-if="selectedTable?.guestName && orderMode === 'dine_in'" class="text-[11px] text-emerald-700 font-bold flex items-center justify-between">
            <span>Guest: {{ selectedTable.guestName }}</span>
            <span v-if="attachedLoyalty" class="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px]">
              {{ attachedLoyalty.tier }} ({{ attachedLoyalty.pointsBalance }} pts)
            </span>
          </div>
        </div>

        <!-- Course & Hold Selector for New Items -->
        <div class="px-3.5 py-2 bg-white border-b border-slate-100 flex items-center justify-between gap-2 text-[11px]">
          <div class="flex items-center gap-1">
            <button
              v-for="c in ['Course 1', 'Course 2', 'Dessert']"
              :key="c"
              @click="selectedCourse = c"
              class="px-2 py-1 rounded-lg font-bold border cursor-pointer"
              :class="selectedCourse === c ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-slate-50 border-slate-200 text-slate-500'"
            >
              {{ c }}
            </button>
          </div>
          <label class="inline-flex items-center gap-1.5 font-bold text-slate-600 cursor-pointer">
            <input v-model="holdNewCourse" type="checkbox" class="rounded accent-amber-600" />
            <span>Hold Course</span>
          </label>
        </div>

        <!-- Scrollable Ticket Body: New Items + Held Items + Running Fired Items -->
        <div class="p-3 space-y-3 max-h-[420px] overflow-y-auto">
          <!-- SECTION A: NEW UNFIRED ITEMS (DELTA KOT) -->
          <div v-if="newCart.length > 0" class="space-y-2">
            <div class="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
              <span>New Items ({{ holdNewCourse ? 'Will Save as HELD' : 'Ready to Fire KOT' }})</span>
              <span>{{ newCart.length }} lines</span>
            </div>

            <div
              v-for="(item, idx) in newCart"
              :key="idx"
              class="p-3 rounded-2xl border border-amber-200 bg-amber-50/35 text-xs space-y-2"
            >
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0 flex-1">
                  <span class="font-extrabold text-slate-900 block truncate">{{ item.name }}</span>
                  <span class="text-[11px] text-slate-500">₹{{ item.price }} / portion • {{ item.course }}</span>
                </div>

                <div class="flex items-center gap-1 shrink-0">
                  <button @click="updateQty(idx, -1)" class="w-6 h-6 rounded-lg bg-white border border-slate-200 font-bold cursor-pointer">-</button>
                  <span class="font-mono font-bold px-1.5 text-slate-900">{{ item.quantity }}</span>
                  <button @click="updateQty(idx, 1)" class="w-6 h-6 rounded-lg bg-white border border-slate-200 font-bold cursor-pointer">+</button>
                  <button @click="newCart.splice(idx, 1)" class="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"><Trash2 class="w-3.5 h-3.5" /></button>
                </div>

                <span class="font-mono font-extrabold text-amber-700 shrink-0">₹{{ item.price * item.quantity }}</span>
              </div>

              <!-- 1-Touch Diet & Spice Pills -->
              <div class="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-amber-200/50">
                <div class="flex items-center gap-1">
                  <button
                    v-for="d in ['regular', 'jain', 'swaminarayan']"
                    :key="d"
                    @click="item.preference = d"
                    class="px-2 py-0.5 rounded-lg text-[10px] font-bold border capitalize cursor-pointer"
                    :class="item.preference === d ? 'bg-[#243859] text-white border-[#243859]' : 'bg-white text-slate-600 border-slate-200'"
                  >
                    {{ d === 'swaminarayan' ? 'Swami' : d }}
                  </button>
                </div>

                <div class="flex items-center gap-1">
                  <button
                    v-for="s in [{ id: 'mild', l: 'Mild' }, { id: 'medium', l: 'Med' }, { id: 'spicy', l: 'Spicy' }]"
                    :key="s.id"
                    @click="item.spiceLevel = s.id"
                    class="px-1.5 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer"
                    :class="item.spiceLevel === s.id ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-white text-slate-600 border-slate-200'"
                  >
                    {{ s.l }}
                  </button>
                </div>
              </div>

              <button
                @click="openCustomModal(item, idx)"
                class="w-full py-1.5 px-2.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 text-[11px] font-bold text-slate-700 flex items-center justify-between cursor-pointer"
              >
                <span class="flex items-center gap-1.5">
                  <SlidersHorizontal class="w-3 h-3 text-amber-600" />
                  <span>{{ item.portionSplit || (item.modifiers?.length ? `${item.modifiers.length} Customizations` : 'Portion Split / No Onion-Garlic / Note') }}</span>
                </span>
                <span class="text-[10px] text-amber-700">Edit</span>
              </button>
            </div>
          </div>

          <!-- SECTION B: HELD COURSE ITEMS -->
          <div v-if="orderMode === 'dine_in' && heldItems.length > 0" class="space-y-2 pt-2 border-t border-slate-100">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-sky-700">Held Course Items ({{ heldItems.length }})</span>
              <button
                @click="fireHeldCourse"
                class="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[10px] font-extrabold cursor-pointer"
              >
                Fire Held Course 🔥
              </button>
            </div>
            <div
              v-for="(item, idx) in heldItems"
              :key="`held-${idx}`"
              class="p-2.5 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-between text-xs"
            >
              <div>
                <p class="font-bold text-slate-900">{{ item.quantity }}x {{ item.name }}</p>
                <p class="text-[10px] text-sky-700 font-semibold">ON HOLD • {{ item.course }}</p>
              </div>
              <span class="font-mono font-bold text-slate-900">₹{{ item.price * item.quantity }}</span>
            </div>
          </div>

          <!-- SECTION C: RUNNING FIRED ITEMS (SENT TO KITCHEN) -->
          <div v-if="orderMode === 'dine_in' && firedItems.length > 0" class="space-y-1.5 pt-2 border-t border-slate-100">
            <div class="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              <span>Running Table Order (Sent to Kitchen)</span>
              <span>{{ firedItems.length }} fired</span>
            </div>
            <div
              v-for="(item, idx) in firedItems"
              :key="`fired-${idx}`"
              class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
            >
              <div class="min-w-0 pr-2">
                <div class="flex items-center gap-1.5">
                  <span class="font-bold text-slate-900 truncate">{{ item.quantity }}x {{ item.name }}</span>
                  <span class="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {{ item.kotNumber || 'SENT' }}
                  </span>
                </div>
                <p v-if="item.preference !== 'regular' || item.portionSplit" class="text-[10px] text-amber-700">
                  {{ [item.preference !== 'regular' ? item.preference : '', item.portionSplit].filter(Boolean).join(' • ') }}
                </p>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="font-mono font-bold text-slate-800">₹{{ item.price * item.quantity }}</span>
                <button
                  @click="promptVoidItem(item)"
                  class="text-[10px] font-bold text-rose-600 hover:underline cursor-pointer"
                  title="Void item with reason"
                >
                  Void
                </button>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div
            v-if="newCart.length === 0 && (orderMode === 'takeaway' || (heldItems.length === 0 && firedItems.length === 0))"
            class="py-10 text-center text-slate-400 text-xs"
          >
            <Tablet class="w-9 h-9 mx-auto mb-2 text-slate-300" />
            <p class="font-bold text-slate-600">Order Ticket Empty</p>
            <p class="text-[11px] mt-1">Tap any dish on the left to start building a Delta KOT.</p>
          </div>
        </div>

        <!-- Totals & Primary Action Footer -->
        <div class="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5 text-xs">
          <div class="flex justify-between text-slate-500">
            <span>Combined Subtotal (New + Running):</span>
            <span class="font-mono font-bold text-slate-900">₹{{ combinedSubtotal }}</span>
          </div>
          <div class="flex justify-between text-slate-500">
            <span>GST (2.5% CGST + 2.5% SGST):</span>
            <span class="font-mono font-bold text-slate-900">₹{{ combinedGst }}</span>
          </div>
          <div class="flex justify-between text-base font-extrabold pt-2 border-t border-slate-200 text-slate-900">
            <span>Net Table Total:</span>
            <span class="text-amber-700 font-mono">₹{{ combinedGrandTotal.toLocaleString('en-IN') }}</span>
          </div>

          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button
              :disabled="newCart.length === 0 || firingKot"
              @click="fireKotToKitchen"
              class="h-11 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition disabled:opacity-40 cursor-pointer"
            >
              <Flame class="w-4 h-4 text-amber-400" />
              <span>{{ firingKot ? 'Sending...' : holdNewCourse ? 'Save Held Course' : 'Fire Delta KOT 🔥' }}</span>
            </button>

            <button
              :disabled="orderMode === 'takeaway' ? newCart.length === 0 : (combinedAllItems.length === 0 && selectedTable?.status !== 'occupied' && selectedTable?.status !== 'billed')"
              @click="showSettlementModal = true"
              class="h-11 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md transition disabled:opacity-40 cursor-pointer"
            >
              <CreditCard class="w-4 h-4" />
              <span>Bill &amp; Settle 💳</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- CUSTOMIZATION MODAL -->
    <PosDishCustomizationModal
      v-model="showCustomModal"
      :item="currentCustomItem"
      @apply="applyCustomization"
    />

    <!-- SETTLEMENT, SPLIT PAY, DYNAMIC UPI QR & WHATSAPP MODAL -->
    <PosSettlementModal
      v-model="showSettlementModal"
      :table="settlementTableContext"
      :items="combinedAllItems"
      :pax="selectedPax"
      :captain-name="activeCaptain.name"
      :settling="settling"
      @confirm="completeBillSettlement"
    />

    <!-- FLOOR PICKER, QUEUE SEAT, TRANSFER/MERGE, KOT SLIP, PIN & VOID MODALS -->
    <PosFloorActionModals
      v-model:show-table-picker="showTablePicker"
      v-model:show-queue-modal="showQueueModal"
      v-model:show-transfer-merge-modal="showTransferMergeModal"
      v-model:show-kot-modal="showKotModal"
      v-model:show-pin-modal="showPinModal"
      v-model:show-void-modal="showVoidModal"
      :tables="erpStore.tables"
      :selected-table="selectedTable"
      :waiting-queue="erpStore.waitingQueueActive"
      :kot-data="lastFiredKot"
      :entered-pin="enteredPin"
      :pin-error="pinError"
      :void-target-item="voidTargetItem"
      @select-table="selectTable"
      @seat-waiting="handleSeatFromQueue"
      @execute-transfer-merge="handleTransferOrMerge"
      @pin-key="pressPinKey"
      @pin-clear="enteredPin = ''; pinError = ''"
      @pin-back="enteredPin = enteredPin.slice(0, -1)"
      @confirm-void="executeVoidItem"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  Tablet, Search, Trash2, Flame, CreditCard, ArrowRightLeft,
  SlidersHorizontal, Users, Utensils, Bell, ChevronDown, Crown
} from 'lucide-vue-next'
import { useErpStore } from '@/stores/erpStore'
import { useAuthStore } from '@/stores/authStore'
import { restaurantApi } from '@/api/restaurantApi'
import { userApi } from '@/api/userApi'
import PosDishCustomizationModal from '@/components/pos/PosDishCustomizationModal.vue'
import PosSettlementModal from '@/components/pos/PosSettlementModal.vue'
import PosFloorActionModals from '@/components/pos/PosFloorActionModals.vue'

const route = useRoute()
const erpStore = useErpStore()
const authStore = useAuthStore()

const activeCaptain = ref({
  name: 'Ramesh Patel',
  role: 'restaurant_captain',
  assignedSection: 'AC Dining Hall'
})

const orderMode = ref('dine_in')
const selectedTable = ref(null)
const selectedPax = ref(4)
const searchQuery = ref('')
const filterJainOnly = ref(false)
const selectedCategory = ref('All')
const selectedCourse = ref('Course 1')
const holdNewCourse = ref(false)
const guestLookupPhone = ref('')

const categories = computed(() => {
  const defaults = [
    'Soups & Shurba',
    'Surati Starters & Farsan',
    'Tandoor & Starters',
    'Paneer Specialties',
    'Gujarati Kathiyawadi Heritage',
    'Breads & Rice',
    'Desserts & Mithai',
    'Beverages & Mocktails'
  ]
  const fromItems = erpStore.menuItems.map(i => i.category).filter(Boolean)
  const merged = [...new Set([...defaults, ...fromItems])]
  return ['All', ...merged]
})

const newCart = ref([])
const currentKotNumber = ref(`KOT-${Math.floor(1000 + Math.random() * 9000)}`)

// Modals
const showTablePicker = ref(false)
const showQueueModal = ref(false)
const showTransferMergeModal = ref(false)
const showSettlementModal = ref(false)
const showKotModal = ref(false)
const showPinModal = ref(false)
const showCustomModal = ref(false)
const showVoidModal = ref(false)

const currentCustomItem = ref(null)
const currentCustomIndex = ref(-1)
const voidTargetItem = ref(null)
const lastFiredKot = ref(null)
const firingKot = ref(false)
const settling = ref(false)
const enteredPin = ref('')
const pinError = ref('')

const quickAddOns = computed(() => {
  const targets = [
    { id: 'menu-12', short: 'Garlic Naan' },
    { id: 'menu-13', short: 'Butter Roti' },
    { id: 'menu-16', short: 'Masala Chaas' }
  ]
  return targets.map(t => {
    const found = erpStore.menuItems.find(m => m.id === t.id)
    return found ? { ...found, short: t.short } : null
  }).filter(Boolean)
})

const filteredDishes = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return erpStore.menuItems.filter(item => {
    const matchCat = selectedCategory.value === 'All' || item.category === selectedCategory.value
    const matchSearch = !q || item.name.toLowerCase().includes(q) || (item.description && item.description.toLowerCase().includes(q))
    const matchJain = !filterJainOnly.value || item.isJain
    return matchCat && matchSearch && matchJain
  })
})

const runningItems = computed(() => selectedTable.value?.activeItems || [])
const heldItems = computed(() => runningItems.value.filter(i => i.status === 'held'))
const firedItems = computed(() => runningItems.value.filter(i => i.status !== 'held'))
const combinedAllItems = computed(() =>
  orderMode.value === 'takeaway' ? newCart.value : [...runningItems.value, ...newCart.value]
)

const combinedSubtotal = computed(() =>
  combinedAllItems.value.reduce((sum, i) => sum + ((i.price || 0) * (i.quantity || 1)), 0)
)
const combinedGst = computed(() => Math.round(combinedSubtotal.value * 0.05))
const combinedGrandTotal = computed(() => combinedSubtotal.value + combinedGst.value)

const foundLoyaltyMember = computed(() => {
  const q = guestLookupPhone.value.trim().toLowerCase()
  if (q.length < 3) return null
  return erpStore.loyaltyMembers.find(m =>
    m.phone.replace(/\D/g, '').includes(q.replace(/\D/g, '') || '__none__') ||
    m.name.toLowerCase().includes(q)
  ) || null
})

const attachedLoyalty = computed(() => {
  if (!selectedTable.value?.loyaltyMemberId) return null
  return erpStore.loyaltyMembers.find(m => m.id === selectedTable.value.loyaltyMemberId) || null
})

const settlementTableContext = computed(() => {
  if (orderMode.value === 'takeaway') {
    return { tableNumber: 'PARCEL', section: 'Takeaway Counter', orderAmount: combinedGrandTotal.value }
  }
  return selectedTable.value
})

const getDishWarning = (dish) => {
  return erpStore.dishStockWarnings[dish.id] || erpStore.dishStockWarnings[dish.name.toLowerCase()] || null
}

const getNewItemQty = (dishId) => {
  return newCart.value.filter(i => i.id === dishId).reduce((s, i) => s + i.quantity, 0)
}

const elapsedLabel = (iso) => {
  const mins = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000))
  return mins < 60 ? `${mins}m` : `${Math.floor(mins / 60)}h ${mins % 60}m`
}

const selectTable = (table) => {
  selectedTable.value = table
  selectedPax.value = table.pax || table.capacity || 4
  newCart.value = []
  showTablePicker.value = false
}

// Fixed Jain duplicate-row bug: matches dish.id + default preference + uncustomized state
const addToCart = (dish) => {
  const defaultPref = dish.isJain ? 'jain' : 'regular'
  const existing = newCart.value.find(i =>
    i.id === dish.id &&
    i.preference === defaultPref &&
    i.course === selectedCourse.value &&
    !i.portionSplit &&
    (!i.modifiers || i.modifiers.length === 0)
  )
  if (existing) {
    existing.quantity++
  } else {
    newCart.value.push({
      ...dish,
      quantity: 1,
      preference: defaultPref,
      portionSplit: '',
      spiceLevel: attachedLoyalty.value?.preferredSpice || 'medium',
      modifiers: [],
      notes: '',
      course: selectedCourse.value
    })
  }
}

const updateQty = (idx, delta) => {
  newCart.value[idx].quantity += delta
  if (newCart.value[idx].quantity <= 0) newCart.value.splice(idx, 1)
}

const openCustomModal = (item, idx) => {
  currentCustomItem.value = item
  currentCustomIndex.value = idx
  showCustomModal.value = true
}

const applyCustomization = (payload) => {
  const target = newCart.value[currentCustomIndex.value]
  if (target) {
    target.portionSplit = payload.portionSplit
    target.spiceLevel = payload.spiceLevel
    target.modifiers = payload.modifiers
    target.notes = payload.notes
  }
}

const attachLoyaltyToTable = async () => {
  if (!foundLoyaltyMember.value || !selectedTable.value) return
  const m = foundLoyaltyMember.value
  const res = await restaurantApi.attachGuest(selectedTable.value.tableNumber, {
    guestName: m.name,
    guestPhone: m.phone,
    loyaltyMemberId: m.id
  })
  if (res.success) {
    selectedTable.value = res.data
    guestLookupPhone.value = ''
    authStore.notify(`Attached ${m.tier} member ${m.name} (${m.pointsBalance} pts).`, 'success')
  }
}

const fireKotToKitchen = async () => {
  if (newCart.value.length === 0) return
  if (orderMode.value === 'dine_in' && !selectedTable.value) return

  firingKot.value = true
  try {
    const res = await restaurantApi.placeOrder({
      tableId: selectedTable.value?.tableNumber || 'PARCEL',
      items: newCart.value,
      captain: activeCaptain.value.name,
      pax: selectedPax.value,
      orderType: orderMode.value,
      isHeld: holdNewCourse.value,
      course: selectedCourse.value,
      notes: 'Captain Tablet POS'
    })

    if (res.success) {
      if (res.table) selectedTable.value = res.table
      newCart.value = []
      await erpStore.refreshPosLive()
      if (selectedTable.value) {
        const refreshed = erpStore.tables.find(t => t.tableNumber === selectedTable.value.tableNumber)
        if (refreshed) selectedTable.value = refreshed
      }

      if (res.isHeld) {
        authStore.notify('Course saved ON HOLD on table ticket.', 'info')
      } else {
        lastFiredKot.value = res.kot
        showKotModal.value = true
        currentKotNumber.value = `KOT-${Math.floor(1000 + Math.random() * 9000)}`
        authStore.notify(`Delta KOT ${res.kot?.kotNumber || ''} dispatched to Kitchen!`, 'success')
      }

      if (res.inventoryAlerts?.length > 0) {
        authStore.notify(`BOM Stock Alert: ${res.inventoryAlerts.join(', ')}`, 'info', 4500)
      }
    }
  } catch (err) {
    authStore.notify(err.message || 'Error dispatching KOT', 'error')
  } finally {
    firingKot.value = false
  }
}

const fireHeldCourse = async () => {
  if (!selectedTable.value) return
  const res = await restaurantApi.fireHeldItems(selectedTable.value.tableNumber, {
    captain: activeCaptain.value.name
  })
  if (res.success) {
    selectedTable.value = res.table
    lastFiredKot.value = res.kot
    showKotModal.value = true
    await erpStore.refreshPosLive()
    authStore.notify(res.message, 'success')
  }
}

const promptVoidItem = (item) => {
  voidTargetItem.value = item
  showVoidModal.value = true
}

const executeVoidItem = async (reason) => {
  if (!selectedTable.value || !voidTargetItem.value) return
  const res = await restaurantApi.voidOrderItem(selectedTable.value.tableNumber, {
    lineId: voidTargetItem.value.lineId,
    itemIndex: runningItems.value.indexOf(voidTargetItem.value),
    reason,
    managerName: activeCaptain.value.name
  })
  if (res.success) {
    selectedTable.value = res.table
    showVoidModal.value = false
    voidTargetItem.value = null
    await erpStore.refreshPosLive()
    authStore.notify(res.message, 'info')
  }
}

const handleSeatFromQueue = async ({ waitingId, tableId }) => {
  const res = await restaurantApi.seatFromWaiting(tableId, {
    waitingId,
    captain: activeCaptain.value.name
  })
  if (res.success) {
    showQueueModal.value = false
    await erpStore.refreshPosLive()
    const seated = erpStore.tables.find(t => t.tableNumber === tableId)
    if (seated) selectTable(seated)
    authStore.notify(res.message, 'success')
  }
}

const handleTransferOrMerge = async ({ mode, toTableNumber }) => {
  if (!selectedTable.value || !toTableNumber) return
  const apiFn = mode === 'merge' ? restaurantApi.mergeTables : restaurantApi.transferTable
  const res = await apiFn({
    fromTableNumber: selectedTable.value.tableNumber,
    toTableNumber
  })
  if (res.success) {
    showTransferMergeModal.value = false
    await erpStore.refreshPosLive()
    const target = erpStore.tables.find(t => t.tableNumber === toTableNumber)
    if (target) selectTable(target)
    authStore.notify(res.message, 'success')
  }
}

const completeBillSettlement = async (payload) => {
  if (orderMode.value === 'takeaway') {
    await fireKotToKitchen()
    showSettlementModal.value = false
    authStore.notify(`Parcel order settled via ${payload.paymentMode}!`, 'success')
    return
  }

  if (!selectedTable.value) return
  settling.value = true
  try {
    // If there are unsent new items in cart, fire them first so invoice includes everything
    if (newCart.value.length > 0) {
      await restaurantApi.placeOrder({
        tableId: selectedTable.value.tableNumber,
        items: newCart.value,
        captain: activeCaptain.value.name,
        pax: selectedPax.value
      })
      newCart.value = []
    }

    const res = await restaurantApi.settleTable(selectedTable.value.tableNumber, payload)
    if (res.success) {
      showSettlementModal.value = false
      selectedTable.value = res.table
      await erpStore.refreshPosLive()
      let msg = `${res.message}`
      if (res.loyaltyUpdate) {
        msg += ` (+${res.loyaltyUpdate.earned} Royalty pts to ${res.loyaltyUpdate.name})`
      }
      authStore.notify(msg, 'success', 4500)
    }
  } finally {
    settling.value = false
  }
}

const pressPinKey = async (num) => {
  if (enteredPin.value.length >= 4) return
  enteredPin.value += num.toString()
  if (enteredPin.value.length === 4) {
    try {
      const res = await userApi.verifyPin(enteredPin.value)
      if (res.success) {
        activeCaptain.value = {
          name: res.user.name,
          role: res.user.role,
          assignedSection: res.user.assignedSection || 'AC Dining Hall'
        }
        showPinModal.value = false
        enteredPin.value = ''
        pinError.value = ''
        authStore.notify(`Switched Captain to ${activeCaptain.value.name}`, 'success')
      } else {
        pinError.value = 'Invalid 4-digit PIN'
        enteredPin.value = ''
      }
    } catch {
      pinError.value = 'Invalid 4-digit PIN'
      enteredPin.value = ''
    }
  }
}

// Live KDS Ready polling & toast alert when new KOTs become ready
let knownReadyIds = new Set()
let pollTimer = null

const pollKdsReady = async () => {
  await erpStore.refreshPosLive()
  for (const t of erpStore.readyKdsTickets) {
    if (!knownReadyIds.has(t.id)) {
      knownReadyIds.add(t.id)
      authStore.notify(`KDS Ready for Pickup: ${t.tableNumber} (${t.kotNumber})`, 'success', 5000)
    }
  }
}

watch(() => route.query.table, (tblNum) => {
  if (tblNum && erpStore.tables.length > 0) {
    const match = erpStore.tables.find(t => t.tableNumber === tblNum)
    if (match) selectTable(match)
  }
})

onMounted(async () => {
  await erpStore.fetchInitialData()
  erpStore.readyKdsTickets.forEach(t => knownReadyIds.add(t.id))

  const qTable = route.query.table
  if (qTable) {
    const match = erpStore.tables.find(t => t.tableNumber === qTable)
    if (match) selectTable(match)
  } else if (erpStore.tables.length > 0) {
    selectTable(erpStore.tables[0])
  }

  pollTimer = setInterval(pollKdsReady, 8000)
})

onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer)
})
</script>
