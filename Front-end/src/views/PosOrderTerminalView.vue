<template>
  <div class="h-[calc(100vh-5.5rem)] flex flex-col select-none overflow-hidden max-w-7xl mx-auto">
    
    <!-- TOP BAR: Active Captain, Table Selector & Shift Controls -->
    <div
      class="p-2.5 sm:p-3 rounded-xl border mb-3 flex flex-wrap items-center justify-between gap-2.5 shrink-0"
      :style="{
        backgroundColor: 'var(--card-bg)',
        borderColor: 'var(--card-border)'
      }"
    >
      <!-- Captain Badge with Shift Switch Trigger -->
      <div class="flex items-center space-x-2">
        <div class="flex items-center space-x-2 px-2.5 py-1.5 rounded-lg border bg-amber-500/10 border-amber-500/30 text-amber-300">
          <Tablet class="w-4 h-4 text-amber-400" />
          <div class="text-left">
            <p class="text-[9px] uppercase tracking-wider font-bold opacity-75 leading-none">Captain POS Terminal</p>
            <p class="text-xs font-bold leading-tight">{{ activeCaptain.name }} ({{ activeCaptain.assignedSection }})</p>
          </div>
        </div>

        <button
          @click="showCaptainPinModal = true"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition hover:scale-105 cursor-pointer"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)'
          }"
          title="Switch Captain via 4-Digit PIN"
        >
          <KeyRound class="w-3.5 h-3.5 inline mr-1 text-amber-400" />
          <span class="hidden sm:inline">Switch Captain</span>
        </button>
      </div>

      <!-- Active Table Selector & Table Quick-Picker -->
      <div class="flex items-center space-x-2">
        <button
          @click="showTablePicker = true"
          class="flex items-center space-x-2 px-3 py-1.5 rounded-lg border transition hover:scale-[1.02] cursor-pointer"
          :style="{
            backgroundColor: selectedTable?.status === 'occupied' ? 'rgba(245, 158, 11, 0.15)' : 'var(--card-inner-bg)',
            borderColor: selectedTable?.status === 'occupied' ? '#f59e0b' : 'var(--border-subtle)',
            color: 'var(--text-primary)'
          }"
        >
          <div class="text-left">
            <span class="text-[9px] uppercase tracking-wider text-slate-400 font-bold block leading-none">Table</span>
            <span class="text-xs font-bold leading-tight flex items-center gap-1.5">
              <span>{{ selectedTable?.tableNumber || 'Select Table' }}</span>
              <span
                class="text-[9px] px-1.5 py-0.2 rounded font-bold uppercase"
                :class="getTableStatusClass(selectedTable?.status)"
              >
                {{ selectedTable?.status || 'available' }}
              </span>
            </span>
          </div>
          <span class="text-xs text-amber-400 font-bold ml-1">▼</span>
        </button>

        <!-- Transfer Table Button -->
        <button
          v-if="selectedTable?.status === 'occupied'"
          @click="openTransferModal"
          class="p-2 rounded-lg border transition hover:scale-105 cursor-pointer text-slate-300 hover:text-white"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)'
          }"
          title="Transfer Table Order"
        >
          <ArrowRightLeft class="w-3.5 h-3.5 text-sky-400" />
        </button>
      </div>
    </div>

    <!-- MAIN TWO-PANE POS SCREEN -->
    <div class="flex-1 flex flex-col lg:flex-row gap-3 min-h-0 overflow-hidden relative">
      
      <!-- ==================================================================
           LEFT PANE: CATEGORIES & TOUCH FOOD MENU CATALOG (65% WIDE)
           ================================================================== -->
      <div
        class="flex-1 flex flex-col rounded-xl border overflow-hidden min-h-0"
        :style="{
          backgroundColor: 'var(--card-bg)',
          borderColor: 'var(--card-border)'
        }"
      >
        <!-- Search & Dietary Filter Bar -->
        <div
          class="p-2.5 sm:p-3 border-b flex flex-wrap items-center justify-between gap-2 shrink-0"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)'
          }"
        >
          <!-- Search input -->
          <div class="relative flex-1 min-w-[180px]">
            <Search class="w-4 h-4 absolute left-3 top-2.5 text-slate-400 pointer-events-none" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search dish (Soup, Locho, Paneer, Undhiyu, Naan)..."
              class="w-full pl-9 pr-3 py-1.5 rounded-lg text-xs border focus:outline-none"
              :style="{
                backgroundColor: 'var(--card-bg)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)'
              }"
            />
          </div>

          <!-- Jain & Special Filter Toggles -->
          <div class="flex items-center space-x-2">
            <button
              @click="filterJainOnly = !filterJainOnly"
              class="px-2.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border"
              :class="filterJainOnly ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm' : 'border-slate-700 opacity-80 hover:opacity-100'"
              :style="{ backgroundColor: !filterJainOnly ? 'var(--card-bg)' : '' }"
            >
              <span>🟡 Jain Friendly Only</span>
            </button>
          </div>
        </div>

        <!-- Horizontal Scrollable Category Chips -->
        <div
          class="px-3 py-2 border-b flex items-center space-x-2 overflow-x-auto shrink-0 select-none scrollbar-none"
          :style="{ borderColor: 'var(--border-subtle)' }"
        >
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectedCategory = cat"
            class="px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer border"
            :style="{
              backgroundColor: selectedCategory === cat ? 'var(--accent-color)' : 'var(--card-inner-bg)',
              color: selectedCategory === cat ? 'var(--accent-text)' : 'var(--text-secondary)',
              borderColor: selectedCategory === cat ? 'var(--accent-color)' : 'var(--border-subtle)'
            }"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Food Dishes Grid (Touch Targets for Tablets) -->
        <div class="flex-1 overflow-y-auto p-3 sm:p-4 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3">
          <div
            v-for="dish in filteredDishes"
            :key="dish.id"
            @click="addToCart(dish)"
            class="rounded-xl p-3 border transition-all cursor-pointer flex flex-col justify-between group active:scale-[0.98] shadow-sm hover:shadow"
            :style="{
              backgroundColor: 'var(--card-inner-bg)',
              borderColor: 'var(--border-subtle)'
            }"
          >
            <div>
              <div class="flex items-start justify-between gap-1">
                <span class="text-xs font-bold leading-tight group-hover:text-amber-400 transition line-clamp-1">
                  {{ dish.name }}
                </span>
                <span
                  v-if="dish.isJain"
                  class="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0 mt-0.5"
                  title="Jain Option Available"
                ></span>
              </div>
              <p class="text-[10px] opacity-75 line-clamp-2 mt-1 leading-relaxed">
                {{ dish.description }}
              </p>
            </div>

            <div class="mt-3 pt-2 border-t flex items-center justify-between" :style="{ borderColor: 'var(--border-subtle)' }">
              <span class="text-xs font-bold font-mono" :style="{ color: 'var(--accent-color)' }">
                ₹{{ dish.price }}
              </span>

              <div class="flex items-center space-x-1">
                <span
                  v-if="getItemCartQty(dish.id) > 0"
                  class="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-black text-[11px] flex items-center justify-center shadow-sm"
                >
                  {{ getItemCartQty(dish.id) }}
                </span>
                <span
                  v-else
                  class="text-[10px] px-2 py-0.5 rounded font-bold uppercase transition"
                  :style="{
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    color: 'var(--accent-color)'
                  }"
                >
                  + Add
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Mobile Floating Cart Pill (Visible on Phone / Tablet Portrait) -->
        <div
          v-if="cart.length > 0"
          class="lg:hidden p-2.5 border-t shrink-0 flex items-center justify-between shadow-lg"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)'
          }"
        >
          <div class="text-left">
            <span class="text-xs font-bold">{{ cartTotalCount }} Items Ordered</span>
            <span class="text-sm font-extrabold text-amber-400 block font-mono">₹{{ grandTotal }}</span>
          </div>
          <button
            @click="mobileCartOpen = !mobileCartOpen"
            class="px-4 py-2 rounded-lg text-xs font-bold text-slate-950 shadow-md"
            :style="{ background: 'var(--accent-gradient)' }"
          >
            {{ mobileCartOpen ? 'Hide Order' : 'Review & Fire KOT 🔥' }}
          </button>
        </div>
      </div>

      <!-- ==================================================================
           RIGHT PANE: RUNNING KOT CART & READY CUSTOMIZATIONS (35% WIDE)
           ================================================================== -->
      <div
        class="w-full lg:w-[410px] rounded-xl border flex flex-col overflow-hidden shrink-0 transition-all duration-200"
        :class="[
          mobileCartOpen ? 'fixed inset-x-3 bottom-3 top-20 z-40 lg:relative lg:inset-auto' : 'hidden lg:flex'
        ]"
        :style="{
          backgroundColor: 'var(--card-bg)',
          borderColor: 'var(--card-border)'
        }"
      >
        <!-- Cart Header -->
        <div
          class="p-3 border-b flex items-center justify-between shrink-0"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)'
          }"
        >
          <div>
            <div class="flex items-center space-x-1.5">
              <h3 class="text-sm font-extrabold flex items-center gap-1.5">
                <span>{{ selectedTable?.tableNumber || 'T-01' }}</span>
                <span class="text-xs opacity-75 font-normal">({{ selectedTable?.section || 'AC Dining Hall' }})</span>
              </h3>
              <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold">
                #{{ currentKotNumber }}
              </span>
            </div>
            
            <!-- Pax Selector -->
            <div class="flex items-center space-x-2 mt-1 text-[11px] opacity-80">
              <span>Pax:</span>
              <div class="flex items-center space-x-1">
                <button
                  v-for="p in [2, 4, 6, 8]"
                  :key="p"
                  @click="selectedPax = p"
                  class="px-1.5 py-0.2 rounded text-[10px] font-bold border"
                  :style="{
                    backgroundColor: selectedPax === p ? 'var(--accent-color)' : 'transparent',
                    color: selectedPax === p ? 'var(--accent-text)' : 'inherit',
                    borderColor: 'var(--border-subtle)'
                  }"
                >
                  {{ p }}
                </button>
              </div>
            </div>
          </div>

          <div class="flex items-center space-x-2">
            <button
              v-if="cart.length > 0"
              @click="clearCart"
              class="text-[11px] text-rose-400 hover:underline font-semibold"
            >
              Clear
            </button>
            <button
              v-if="mobileCartOpen"
              @click="mobileCartOpen = false"
              class="lg:hidden p-1 rounded text-slate-400 hover:text-white"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- Cart Items List with 1-TOUCH READY CUSTOMIZATION CONTROLS -->
        <div class="flex-1 overflow-y-auto p-2.5 sm:p-3 space-y-2.5 min-h-0">
          <div v-if="cart.length === 0" class="h-full flex flex-col items-center justify-center text-center p-6 opacity-60">
            <Tablet class="w-10 h-10 mb-2 opacity-40 text-amber-400" />
            <p class="font-bold text-xs">Table order ticket is empty</p>
            <p class="text-[11px] mt-1">Tap any dish on the left to add items to Table {{ selectedTable?.tableNumber }}.</p>
          </div>

          <div
            v-for="(item, idx) in cart"
            :key="idx"
            class="p-3 rounded-xl border text-xs space-y-2.5 transition shadow-sm"
            :style="{
              backgroundColor: 'var(--card-inner-bg)',
              borderColor: 'var(--border-subtle)'
            }"
          >
            <!-- Title, Quantity Stepper & Price -->
            <div class="flex items-start justify-between gap-2">
              <div class="flex-1">
                <span class="font-bold leading-tight block text-white">{{ item.name }}</span>
                <span class="text-[11px] opacity-75">₹{{ item.price }} / portion</span>
              </div>

              <!-- Quantity Stepper -->
              <div class="flex items-center space-x-1.5 font-bold shrink-0">
                <button
                  @click="updateQty(idx, -1)"
                  class="w-6 h-6 rounded-lg border flex items-center justify-center text-xs hover:bg-white/10 active:scale-95 transition cursor-pointer"
                  :style="{ borderColor: 'var(--border-subtle)' }"
                >
                  -
                </button>
                <span class="font-mono font-bold text-xs px-1.5 text-white">{{ item.quantity }}</span>
                <button
                  @click="updateQty(idx, 1)"
                  class="w-6 h-6 rounded-lg border flex items-center justify-center text-xs hover:bg-white/10 active:scale-95 transition cursor-pointer"
                  :style="{ borderColor: 'var(--border-subtle)' }"
                >
                  +
                </button>
                <button
                  @click="cart.splice(idx, 1)"
                  class="p-1 text-slate-500 hover:text-rose-400 transition ml-0.5"
                  title="Remove item"
                >
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
              </div>

              <span class="font-mono font-extrabold text-amber-400 shrink-0 text-right">
                ₹{{ item.price * item.quantity }}
              </span>
            </div>

            <!-- READY QUICK CONTROLS: Diet Prep & Spice Level Pills (1-Touch) -->
            <div class="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-white/5">
              <!-- Diet Toggle -->
              <div class="flex items-center space-x-1">
                <button
                  @click="setDiet(item, 'regular')"
                  class="px-2 py-0.5 rounded text-[10px] font-bold border transition"
                  :class="item.preference === 'regular' ? 'bg-slate-700 text-white border-slate-500 shadow-sm' : 'opacity-60 hover:opacity-100 border-transparent'"
                >
                  🟢 Regular
                </button>
                <button
                  @click="setDiet(item, 'jain')"
                  class="px-2 py-0.5 rounded text-[10px] font-bold border transition"
                  :class="item.preference === 'jain' ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm' : 'opacity-60 hover:opacity-100 border-transparent'"
                >
                  🟡 Jain
                </button>
                <button
                  @click="setDiet(item, 'swaminarayan')"
                  class="px-2 py-0.5 rounded text-[10px] font-bold border transition"
                  :class="item.preference === 'swaminarayan' ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 shadow-sm' : 'opacity-60 hover:opacity-100 border-transparent'"
                >
                  🧄 Swami
                </button>
              </div>

              <!-- Spice Level Quick Selector -->
              <div class="flex items-center space-x-1">
                <button
                  v-for="s in [
                    { id: 'mild', label: '🟢 Mild' },
                    { id: 'medium', label: '⚖️ Med' },
                    { id: 'spicy', label: '🌶️ Spicy' }
                  ]"
                  :key="s.id"
                  @click="item.spiceLevel = s.id"
                  class="px-1.5 py-0.5 rounded text-[10px] font-bold border transition"
                  :class="item.spiceLevel === s.id ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-sm' : 'opacity-60 hover:opacity-100 border-slate-700'"
                >
                  {{ s.label }}
                </button>
              </div>
            </div>

            <!-- READY TABLE BUTTON: Full Customization & Portion Split Button -->
            <div class="pt-1 flex items-center justify-between">
              <button
                @click="openCustomizationModal(item, idx)"
                class="w-full py-1.5 px-3 rounded-lg border text-[11px] font-bold transition flex items-center justify-between hover:border-amber-400 cursor-pointer shadow-sm"
                :style="{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  borderColor: (item.portionSplit || item.modifiers?.length) ? '#f59e0b' : 'var(--border-subtle)',
                  color: (item.portionSplit || item.modifiers?.length) ? '#f59e0b' : 'var(--text-primary)'
                }"
              >
                <span class="flex items-center gap-1.5">
                  <SlidersHorizontal class="w-3.5 h-3.5 text-amber-400" />
                  <span>{{ item.portionSplit ? `Portion: ${item.portionSplit}` : 'Select Customizations (1/2, 2/4, No Coriander...)' }}</span>
                </span>
                <span class="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded font-bold">
                  {{ (item.modifiers?.length || 0) + (item.portionSplit ? 1 : 0) }} active
                </span>
              </button>
            </div>

            <!-- ACTIVE MODIFIERS TAGS CHIPS (Visible right under item!) -->
            <div v-if="item.portionSplit || (item.modifiers && item.modifiers.length > 0)" class="flex flex-wrap gap-1 pt-1">
              <!-- Portion Split Chip -->
              <span
                v-if="item.portionSplit"
                class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40"
              >
                🥣 Split: {{ item.portionSplit }}
                <button @click="item.portionSplit = ''" class="hover:text-white font-bold ml-0.5">×</button>
              </span>

              <!-- Modifiers Chips -->
              <span
                v-for="mod in item.modifiers"
                :key="mod"
                class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40"
              >
                {{ mod }}
                <button @click="removeModifier(item, mod)" class="hover:text-white font-bold ml-0.5">×</button>
              </span>
            </div>

            <!-- Optional Specific Note -->
            <input
              v-model="item.notes"
              type="text"
              placeholder="Additional kitchen note..."
              class="w-full px-2.5 py-1 rounded-lg text-[10px] border focus:outline-none"
              :style="{
                backgroundColor: 'var(--card-bg)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)'
              }"
            />
          </div>
        </div>

        <!-- Bill & Tax Summary & Action Buttons -->
        <div
          class="p-3.5 border-t space-y-2 shrink-0 text-xs"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)'
          }"
        >
          <div class="flex justify-between opacity-80">
            <span>Item Subtotal:</span>
            <span class="font-mono font-semibold">₹{{ subtotal }}</span>
          </div>
          <div class="flex justify-between opacity-80">
            <span>GST (2.5% CGST + 2.5% SGST):</span>
            <span class="font-mono font-semibold">₹{{ gst }}</span>
          </div>
          <div
            class="flex justify-between text-base font-extrabold pt-2 border-t"
            :style="{ borderColor: 'var(--border-subtle)' }"
          >
            <span>Grand Total:</span>
            <span class="text-amber-400 font-mono">₹{{ grandTotal }}</span>
          </div>

          <!-- Main Actions: Fire KOT & Bill Settlement (Large Touch Buttons for Tablets) -->
          <div class="grid grid-cols-2 gap-2 pt-1">
            <!-- 🔥 Fire KOT to Kitchen -->
            <button
              :disabled="cart.length === 0 || firingKot"
              @click="fireKotToKitchen"
              class="h-11 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 hover:scale-[1.02] shadow-sm"
              :style="{
                backgroundColor: 'rgba(245, 158, 11, 0.15)',
                borderColor: 'rgba(245, 158, 11, 0.4)',
                color: '#f59e0b'
              }"
            >
              <Flame class="w-4 h-4 text-amber-400" />
              <span>{{ firingKot ? 'Sending...' : 'Fire KOT 🔥' }}</span>
            </button>

            <!-- 💳 Settle Bill / Payment -->
            <button
              :disabled="cart.length === 0 && selectedTable?.status !== 'occupied' && selectedTable?.status !== 'billed'"
              @click="openSettlementModal"
              class="h-11 rounded-xl text-xs font-bold text-slate-950 transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 hover:scale-[1.02] shadow-md"
              :style="{ background: 'var(--accent-gradient)' }"
            >
              <CreditCard class="w-4 h-4" />
              <span>Bill & Settle 💳</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ====================================================================
         MODAL: READY DISH CUSTOMIZATION TABLE (FOR SOUP SPLITS & INGREDIENT EXCLUSIONS)
         ==================================================================== -->
    <div
      v-if="showCustomModal && currentCustomItem"
      class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        class="w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in duration-200"
        :style="{
          backgroundColor: 'var(--card-bg)',
          borderColor: 'var(--card-border)',
          color: 'var(--text-primary)'
        }"
      >
        <!-- Modal Header -->
        <div
          class="px-5 py-3.5 border-b flex items-center justify-between shrink-0"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)'
          }"
        >
          <div>
            <div class="flex items-center space-x-2">
              <SlidersHorizontal class="w-4 h-4 text-amber-400" />
              <h3 class="font-bold text-sm text-white">Customize: {{ currentCustomItem.name }}</h3>
            </div>
            <p class="text-[11px] opacity-75 mt-0.5">
              1-Touch Ready Selection for Soups, Portions, Spice, Exclusions & Cooking Style
            </p>
          </div>
          <button @click="showCustomModal = false" class="p-1 opacity-70 hover:opacity-100">
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Modal Body (Scrollable Ready Tables) -->
        <div class="p-5 overflow-y-auto space-y-5 text-xs">
          
          <!-- SECTION 1: 🥣 PORTION SPLIT / SERVING RATIO (For Soups, Dal, Starters, Rice) -->
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-amber-400 text-xs flex items-center gap-1.5 uppercase tracking-wider">
                <span>🥣 Portion Split / Serving Ratio (Soups & Bowls)</span>
              </h4>
              <span class="text-[10px] opacity-75">Customer Sharing Demand</span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                v-for="split in [
                  { id: '', label: 'Full / Standard', desc: '1 Plate / 1 Bowl' },
                  { id: '1/2 (One by Two)', label: '1/2 (One by Two)', desc: '2 Bowls' },
                  { id: '2/3 (Two by Three)', label: '2/3 (Two by Three)', desc: '3 Bowls' },
                  { id: '2/4 (Two by Four)', label: '2/4 (Two by Four)', desc: '4 Bowls' },
                  { id: '3/5 (Three by Five)', label: '3/5 (Three by Five)', desc: '5 Bowls' },
                  { id: '3/6 (Three by Six)', label: '3/6 (Three by Six)', desc: '6 Bowls' },
                  { id: '4/8 (Four by Eight)', label: '4/8 (Four by Eight)', desc: '8 Bowls' },
                  { id: 'Individual Portions', label: 'Separately Plated', desc: 'Separate Plates' }
                ]"
                :key="split.id"
                @click="customForm.portionSplit = split.id"
                class="p-2.5 rounded-xl border text-left transition flex flex-col justify-between cursor-pointer"
                :style="{
                  backgroundColor: customForm.portionSplit === split.id ? 'rgba(245, 158, 11, 0.18)' : 'var(--card-inner-bg)',
                  borderColor: customForm.portionSplit === split.id ? '#f59e0b' : 'var(--border-subtle)',
                  color: customForm.portionSplit === split.id ? '#f59e0b' : 'inherit'
                }"
              >
                <div class="flex items-center justify-between">
                  <span class="font-extrabold text-xs leading-tight">{{ split.label }}</span>
                  <Check v-if="customForm.portionSplit === split.id" class="w-3.5 h-3.5 text-amber-400" />
                </div>
                <span class="text-[10px] opacity-70 mt-1 font-mono">{{ split.desc }}</span>
              </button>
            </div>
          </div>

          <!-- SECTION 2: 🌶️ SPICE & FLAVOR LEVEL -->
          <div class="space-y-2 pt-3 border-t" :style="{ borderColor: 'var(--border-subtle)' }">
            <h4 class="font-bold text-amber-400 text-xs flex items-center gap-1.5 uppercase tracking-wider">
              <span>🌶️ Spice & Flavor Profile</span>
            </h4>

            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <button
                v-for="spice in [
                  { id: 'mild', label: '🟢 Mild (મોળું)', desc: 'Zero Chili / Kids Friendly' },
                  { id: 'medium', label: '⚖️ Medium (મીડિયમ)', desc: 'Balanced Taste' },
                  { id: 'spicy', label: '🌶️ Spicy (તીખું)', desc: 'Chef Special Teekha' },
                  { id: 'extra_spicy', label: '🔥 Extra Spicy', desc: 'Kolhapuri Fire' },
                  { id: 'sweetish', label: '🍯 Sweet Touch', desc: 'Khat-Mithu Gujarati' }
                ]"
                :key="spice.id"
                @click="customForm.spiceLevel = spice.id"
                class="p-2.5 rounded-xl border text-left transition flex flex-col justify-between cursor-pointer"
                :style="{
                  backgroundColor: customForm.spiceLevel === spice.id ? 'rgba(245, 158, 11, 0.18)' : 'var(--card-inner-bg)',
                  borderColor: customForm.spiceLevel === spice.id ? '#f59e0b' : 'var(--border-subtle)',
                  color: customForm.spiceLevel === spice.id ? '#f59e0b' : 'inherit'
                }"
              >
                <div class="flex items-center justify-between">
                  <span class="font-bold text-xs leading-tight">{{ spice.label }}</span>
                  <Check v-if="customForm.spiceLevel === spice.id" class="w-3.5 h-3.5 text-amber-400" />
                </div>
                <span class="text-[10px] opacity-70 mt-1">{{ spice.desc }}</span>
              </button>
            </div>
          </div>

          <!-- SECTION 3: 🚫 INGREDIENT EXCLUSIONS ("No / Bina / વગર") -->
          <div class="space-y-2 pt-3 border-t" :style="{ borderColor: 'var(--border-subtle)' }">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-rose-400 text-xs flex items-center gap-1.5 uppercase tracking-wider">
                <span>🚫 Ready Ingredient Exclusions ("No / Bina / વગર")</span>
              </h4>
              <span class="text-[10px] opacity-75">Tap to exclude</span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                v-for="item in [
                  { id: 'No Coriander', label: '🚫 No Coriander (કોથમરી વગર)' },
                  { id: 'No Garlic', label: '🚫 No Garlic (લસણ વગર)' },
                  { id: 'No Onion', label: '🚫 No Onion (ડુંગળી વગર)' },
                  { id: 'No Green Chili', label: '🚫 No Green Chili (મરચાં વગર)' },
                  { id: 'No Ginger', label: '🚫 No Ginger (આદુ વગર)' },
                  { id: 'No Sugar', label: '🚫 No Sugar / No Sweetness' },
                  { id: 'No Cashew / Nut Allergy', label: '🚫 No Cashew (કાજુ વગર)' },
                  { id: 'No Cream / Dairy', label: '🚫 No Cream / Malai' }
                ]"
                :key="item.id"
                @click="toggleModifier(item.id)"
                class="p-2.5 rounded-xl border text-left transition flex items-center justify-between cursor-pointer"
                :style="{
                  backgroundColor: customForm.modifiers.includes(item.id) ? 'rgba(244, 63, 94, 0.18)' : 'var(--card-inner-bg)',
                  borderColor: customForm.modifiers.includes(item.id) ? '#f43f5e' : 'var(--border-subtle)',
                  color: customForm.modifiers.includes(item.id) ? '#f43f5e' : 'inherit'
                }"
              >
                <span class="font-bold text-xs">{{ item.label }}</span>
                <Check v-if="customForm.modifiers.includes(item.id)" class="w-3.5 h-3.5 text-rose-400 shrink-0" />
              </button>
            </div>
          </div>

          <!-- SECTION 4: 🧈 PREPARATION & COOKING STYLE -->
          <div class="space-y-2 pt-3 border-t" :style="{ borderColor: 'var(--border-subtle)' }">
            <h4 class="font-bold text-amber-400 text-xs flex items-center gap-1.5 uppercase tracking-wider">
              <span>🧈 Cooking Style & Texture</span>
            </h4>

            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button
                v-for="item in [
                  { id: 'Less Oil', label: '🫒 Less Oil (ઓછું તેલ)' },
                  { id: 'Extra Butter / Desi Ghee', label: '🧈 Extra Butter / Ghee (વધુ ઘી)' },
                  { id: 'Extra Crispy', label: '🔥 Extra Crispy / Karara (કડક)' },
                  { id: 'More Gravy', label: '🍲 More Gravy (વધુ ગ્રેવી)' },
                  { id: 'Dry Style', label: '🥣 Dry / Semi-Gravy' },
                  { id: 'Extra Grated Cheese', label: '🧀 Extra Grated Cheese' }
                ]"
                :key="item.id"
                @click="toggleModifier(item.id)"
                class="p-2.5 rounded-xl border text-left transition flex items-center justify-between cursor-pointer"
                :style="{
                  backgroundColor: customForm.modifiers.includes(item.id) ? 'rgba(245, 158, 11, 0.18)' : 'var(--card-inner-bg)',
                  borderColor: customForm.modifiers.includes(item.id) ? '#f59e0b' : 'var(--border-subtle)',
                  color: customForm.modifiers.includes(item.id) ? '#f59e0b' : 'inherit'
                }"
              >
                <span class="font-bold text-xs">{{ item.label }}</span>
                <Check v-if="customForm.modifiers.includes(item.id)" class="w-3.5 h-3.5 text-amber-400 shrink-0" />
              </button>
            </div>
          </div>

          <!-- SECTION 5: ⏱️ SERVING SEQUENCE -->
          <div class="space-y-2 pt-3 border-t" :style="{ borderColor: 'var(--border-subtle)' }">
            <h4 class="font-bold text-sky-400 text-xs flex items-center gap-1.5 uppercase tracking-wider">
              <span>⏱️ Serving Sequence Order</span>
            </h4>

            <div class="grid grid-cols-3 gap-2">
              <button
                v-for="timing in [
                  { id: 'Serve First (Starter / Soup)', label: '⏱️ Serve First' },
                  { id: 'Serve with Main Course', label: '🍽️ With Main Course' },
                  { id: 'Serve at End', label: '☕ Serve at End' }
                ]"
                :key="timing.id"
                @click="toggleModifier(timing.id)"
                class="p-2.5 rounded-xl border text-center transition font-bold text-xs cursor-pointer"
                :style="{
                  backgroundColor: customForm.modifiers.includes(timing.id) ? 'rgba(14, 165, 233, 0.18)' : 'var(--card-inner-bg)',
                  borderColor: customForm.modifiers.includes(timing.id) ? '#0ea5e9' : 'var(--border-subtle)',
                  color: customForm.modifiers.includes(timing.id) ? '#0ea5e9' : 'inherit'
                }"
              >
                {{ timing.label }}
              </button>
            </div>
          </div>

          <!-- Special Note Input -->
          <div class="pt-2">
            <label class="block font-semibold mb-1 opacity-75">Any other specific guest instructions (Optional):</label>
            <input
              v-model="customForm.notes"
              type="text"
              placeholder="e.g. Serve lemon wedges on side, Warm water..."
              class="w-full px-3 py-2 rounded-lg text-xs border focus:outline-none"
              :style="{
                backgroundColor: 'var(--card-inner-bg)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)'
              }"
            />
          </div>
        </div>

        <!-- Modal Footer Actions -->
        <div
          class="px-5 py-3 border-t flex items-center justify-between shrink-0"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)'
          }"
        >
          <button
            @click="clearItemCustomization"
            class="text-xs font-semibold text-rose-400 hover:underline"
          >
            Reset to Standard
          </button>

          <div class="flex items-center space-x-2">
            <button
              @click="showCustomModal = false"
              class="px-4 py-2 rounded-lg text-xs font-semibold opacity-75 hover:opacity-100"
            >
              Cancel
            </button>
            <button
              @click="applyCustomization"
              class="px-5 py-2 rounded-lg text-xs font-bold text-slate-950 shadow-md"
              :style="{ background: 'var(--accent-gradient)' }"
            >
              Apply to Order Ticket &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ====================================================================
         MODAL 1: INTERACTIVE TABLE PICKER (TOUCH GRID FOR TABLETS)
         ==================================================================== -->
    <div
      v-if="showTablePicker"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <div
        class="w-full max-w-3xl rounded-2xl border shadow-2xl p-5 space-y-4 max-h-[85vh] flex flex-col"
        :style="{
          backgroundColor: 'var(--card-bg)',
          borderColor: 'var(--card-border)'
        }"
      >
        <div class="flex items-center justify-between pb-3 border-b" :style="{ borderColor: 'var(--border-subtle)' }">
          <div>
            <h3 class="font-bold text-base flex items-center gap-2">
              <Tablet class="w-4 h-4 text-amber-400" />
              <span>Select Dining Table</span>
            </h3>
            <p class="text-xs opacity-75">15 Live Tables across AC Hall, Terrace & Lawn</p>
          </div>
          <button @click="showTablePicker = false" class="p-1 rounded opacity-70 hover:opacity-100">
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Section Filters -->
        <div class="flex items-center space-x-1.5 overflow-x-auto pb-1">
          <button
            v-for="sec in tableSections"
            :key="sec"
            @click="selectedTableSection = sec"
            class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition"
            :style="{
              backgroundColor: selectedTableSection === sec ? 'var(--accent-color)' : 'var(--card-inner-bg)',
              color: selectedTableSection === sec ? 'var(--accent-text)' : 'inherit',
              borderColor: 'var(--border-subtle)'
            }"
          >
            {{ sec }}
          </button>
        </div>

        <!-- Table Grid (Large Touch Cards) -->
        <div class="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 p-1">
          <div
            v-for="table in filteredTablesBySection"
            :key="table.id"
            @click="selectTable(table)"
            class="p-3.5 rounded-xl border cursor-pointer transition hover:scale-[1.02] flex flex-col justify-between"
            :class="[
              selectedTable?.id === table.id ? 'ring-2 ring-amber-400' : ''
            ]"
            :style="{
              backgroundColor: table.status === 'occupied' ? 'rgba(245, 158, 11, 0.12)' : 'var(--card-inner-bg)',
              borderColor: table.status === 'occupied' ? '#f59e0b' : 'var(--border-subtle)'
            }"
          >
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-sm">{{ table.tableNumber }}</span>
              <span
                class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded"
                :class="getTableStatusClass(table.status)"
              >
                {{ table.status }}
              </span>
            </div>

            <div class="my-2 space-y-0.5 text-xs">
              <p class="text-[11px] opacity-75">{{ table.section }}</p>
              <p v-if="table.status === 'occupied'" class="font-mono font-bold text-amber-400">
                ₹{{ table.orderAmount }} • {{ table.pax }} Pax
              </p>
              <p v-else class="text-[11px] opacity-60">
                Cap: {{ table.capacity }} guests
              </p>
            </div>

            <div class="pt-1.5 border-t text-[10px] flex items-center justify-between opacity-80" :style="{ borderColor: 'var(--border-subtle)' }">
              <span>{{ table.captain || 'Vacant' }}</span>
              <span class="font-bold text-amber-400">Select &rarr;</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ====================================================================
         MODAL 2: TABLE TRANSFER (TRANSFER ORDERS)
         ==================================================================== -->
    <div
      v-if="showTransferModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <div
        class="w-full max-w-md rounded-2xl border shadow-2xl p-5 space-y-4"
        :style="{
          backgroundColor: 'var(--card-bg)',
          borderColor: 'var(--card-border)'
        }"
      >
        <div class="flex items-center justify-between pb-3 border-b" :style="{ borderColor: 'var(--border-subtle)' }">
          <h3 class="font-bold text-sm flex items-center gap-1.5">
            <ArrowRightLeft class="w-4 h-4 text-sky-400" />
            <span>Transfer Table Order</span>
          </h3>
          <button @click="showTransferModal = false" class="p-1 opacity-70 hover:opacity-100">
            <X class="w-4 h-4" />
          </button>
        </div>

        <p class="text-xs opacity-80">
          Transfer active bill & KOT from <strong class="text-amber-400">{{ selectedTable?.tableNumber }}</strong> to another vacant table:
        </p>

        <div>
          <label class="block text-xs font-semibold mb-1">Select Destination Table:</label>
          <select
            v-model="targetTableNumber"
            class="w-full px-3 py-2 rounded-lg text-xs border focus:outline-none"
            :style="{
              backgroundColor: 'var(--card-inner-bg)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)'
            }"
          >
            <option v-for="t in vacantTables" :key="t.id" :value="t.tableNumber">
              {{ t.tableNumber }} ({{ t.section }}) - Capacity: {{ t.capacity }}
            </option>
          </select>
        </div>

        <div class="pt-3 border-t flex items-center justify-end space-x-2" :style="{ borderColor: 'var(--border-subtle)' }">
          <button
            @click="showTransferModal = false"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold opacity-75 hover:opacity-100"
          >
            Cancel
          </button>
          <button
            @click="executeTableTransfer"
            :disabled="!targetTableNumber"
            class="px-4 py-1.5 rounded-lg text-xs font-bold bg-sky-500 text-slate-950 shadow disabled:opacity-50"
          >
            Confirm Transfer
          </button>
        </div>
      </div>
    </div>

    <!-- ====================================================================
         MODAL 3: BILL SETTLEMENT & 80MM THERMAL RECEIPT
         ==================================================================== -->
    <div
      v-if="showSettlementModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <div
        class="w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        :style="{
          backgroundColor: 'var(--card-bg)',
          borderColor: 'var(--card-border)'
        }"
      >
        <!-- Modal Header -->
        <div
          class="px-5 py-3.5 border-b flex items-center justify-between"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)'
          }"
        >
          <div>
            <h3 class="font-extrabold text-sm flex items-center gap-1.5">
              <CreditCard class="w-4 h-4 text-emerald-400" />
              <span>Table Bill Settlement & POS Receipt</span>
            </h3>
            <p class="text-[11px] opacity-75">Table {{ selectedTable?.tableNumber }} • Grand Total: ₹{{ grandTotal }}</p>
          </div>
          <button @click="showSettlementModal = false" class="p-1 opacity-70 hover:opacity-100">
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- Body -->
        <div class="p-5 overflow-y-auto space-y-4 text-xs">
          <!-- Payment Mode Selection -->
          <div>
            <label class="block font-bold mb-2">Select Payment Method:</label>
            <div class="grid grid-cols-3 gap-2">
              <button
                v-for="mode in ['UPI / QR', 'Cash Counter', 'Credit / Debit Card']"
                :key="mode"
                @click="paymentMode = mode"
                class="p-2.5 rounded-xl border text-center transition font-bold text-xs cursor-pointer"
                :style="{
                  backgroundColor: paymentMode === mode ? 'var(--accent-color)' : 'var(--card-inner-bg)',
                  color: paymentMode === mode ? 'var(--accent-text)' : 'inherit',
                  borderColor: paymentMode === mode ? 'var(--accent-color)' : 'var(--border-subtle)'
                }"
              >
                {{ mode }}
              </button>
            </div>
          </div>

          <!-- UPI Dynamic QR Code Simulator -->
          <div
            v-if="paymentMode === 'UPI / QR'"
            class="p-4 rounded-xl border text-center space-y-2 bg-white text-slate-900"
          >
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-600">Scan to Pay via Any UPI App</p>
            <div class="w-36 h-36 mx-auto bg-slate-100 border border-slate-300 rounded-xl p-2 flex flex-col items-center justify-center">
              <QrCode class="w-28 h-28 text-slate-900" />
            </div>
            <p class="font-mono font-extrabold text-sm text-slate-900">₹{{ grandTotal }}.00</p>
            <p class="text-[10px] text-slate-500 font-mono">UPI ID: prayoshaprivilege@icici</p>
          </div>

          <!-- 80mm Thermal Receipt Preview Card -->
          <div class="p-4 rounded-xl border font-mono text-[11px] space-y-2 bg-slate-950 text-slate-200 border-slate-800">
            <div class="text-center pb-2 border-b border-dashed border-slate-700">
              <h4 class="font-black text-xs text-white">PRAYOSHA PRIVILEGE RESTAURANT</h4>
              <p class="text-[10px] text-slate-400">Dumas Road, Surat, Gujarat</p>
              <p class="text-[10px] text-slate-400">GSTIN: 24AAAFP1234F1Z8 • SAC: 996331</p>
            </div>

            <div class="flex justify-between text-[10px] text-slate-400">
              <span>Table: {{ selectedTable?.tableNumber }} ({{ selectedTable?.section }})</span>
              <span>Pax: {{ selectedPax }}</span>
            </div>
            <div class="flex justify-between text-[10px] text-slate-400">
              <span>Captain: {{ activeCaptain.name }}</span>
              <span>{{ new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }}</span>
            </div>

            <div class="py-1 border-t border-b border-dashed border-slate-700 space-y-1">
              <div v-for="item in cart" :key="item.id" class="space-y-0.5">
                <div class="flex justify-between font-bold">
                  <span>{{ item.quantity }}x {{ item.name }}</span>
                  <span>₹{{ item.price * item.quantity }}</span>
                </div>
                <div v-if="item.portionSplit || item.modifiers?.length" class="text-[9px] text-amber-300">
                  <span v-if="item.portionSplit">[{{ item.portionSplit }}] </span>
                  <span v-for="m in item.modifiers" :key="m">[{{ m }}] </span>
                </div>
              </div>
            </div>

            <div class="space-y-0.5 text-right pt-1">
              <div class="flex justify-between text-slate-400">
                <span>Subtotal:</span>
                <span>₹{{ subtotal }}</span>
              </div>
              <div class="flex justify-between text-slate-400">
                <span>CGST (2.5%):</span>
                <span>₹{{ (gst / 2).toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-slate-400">
                <span>SGST (2.5%):</span>
                <span>₹{{ (gst / 2).toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-white font-bold text-xs pt-1 border-t border-slate-700">
                <span>NET PAYABLE:</span>
                <span class="text-amber-400">₹{{ grandTotal }}</span>
              </div>
            </div>

            <div class="text-center pt-2 border-t border-dashed border-slate-700 text-[10px] text-slate-400">
              <p>🙏 Thank you! Visit Again</p>
              <p class="text-[9px]">પધારો • Prayosha Hospitality</p>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div
          class="px-5 py-3.5 border-t flex items-center justify-between shrink-0"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)'
          }"
        >
          <button
            @click="printThermalBill"
            class="px-3 py-2 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition"
            :style="{ borderColor: 'var(--border-subtle)' }"
          >
            <Printer class="w-3.5 h-3.5 text-amber-400" />
            <span>Print 80mm Slip</span>
          </button>

          <button
            @click="completeBillSettlement"
            :disabled="settling"
            class="px-5 py-2 rounded-lg text-xs font-bold text-slate-950 shadow-md transition disabled:opacity-50"
            :style="{ background: 'var(--accent-gradient)' }"
          >
            <span v-if="settling">Settling...</span>
            <span v-else>Confirm & Clear Table &rarr;</span>
          </button>
        </div>
      </div>
    </div>

    <!-- ====================================================================
         MODAL 4: 80MM THERMAL KOT TICKET POPUP (WITH BOLD MODIFIERS & SPLITS)
         ==================================================================== -->
    <div
      v-if="showKotReceiptModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        class="w-full max-w-sm rounded-2xl border shadow-2xl p-5 space-y-4"
        :style="{
          backgroundColor: 'var(--card-bg)',
          borderColor: 'var(--card-border)'
        }"
      >
        <div class="flex items-center justify-between pb-2 border-b" :style="{ borderColor: 'var(--border-subtle)' }">
          <div class="flex items-center space-x-1.5 text-amber-400 font-bold text-xs">
            <Flame class="w-4 h-4" />
            <span>KOT Dispatched to Kitchen!</span>
          </div>
          <button @click="showKotReceiptModal = false" class="p-1 opacity-70 hover:opacity-100">
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- Printable 80mm KOT Slip -->
        <div class="p-4 rounded-xl border font-mono text-[11px] space-y-2 bg-slate-950 text-slate-200 border-slate-800">
          <div class="text-center pb-2 border-b border-dashed border-slate-700">
            <h4 class="font-black text-xs text-white">*** KITCHEN ORDER TICKET (KOT) ***</h4>
            <p class="text-amber-400 font-bold text-sm mt-0.5">#{{ lastFiredKot?.kotNumber || currentKotNumber }}</p>
          </div>

          <div class="flex justify-between text-xs font-bold text-white">
            <span>TABLE: {{ lastFiredKot?.tableNumber || selectedTable?.tableNumber }}</span>
            <span>PAX: {{ lastFiredKot?.pax || selectedPax }}</span>
          </div>

          <div class="flex justify-between text-[10px] text-slate-400">
            <span>Section: {{ lastFiredKot?.section || selectedTable?.section }}</span>
            <span>Captain: {{ lastFiredKot?.captain || activeCaptain.name }}</span>
          </div>

          <div class="py-2 border-t border-b border-dashed border-slate-700 space-y-2.5">
            <div v-for="item in (lastFiredKot?.items || cart)" :key="item.name" class="space-y-1">
              <div class="flex justify-between text-xs font-bold text-white">
                <span>{{ item.quantity }} x {{ item.name }}</span>
                <span v-if="item.preference === 'jain'" class="text-amber-400 text-[10px] font-bold">[JAIN]</span>
              </div>
              
              <!-- Bold Customization Tags for Chefs -->
              <div v-if="item.portionSplit || (item.modifiers && item.modifiers.length > 0)" class="text-[10px] text-amber-300 font-bold space-x-1">
                <span v-if="item.portionSplit" class="bg-blue-900/60 text-blue-200 px-1 rounded">*** {{ item.portionSplit.toUpperCase() }} ***</span>
                <span v-for="m in item.modifiers" :key="m" class="bg-amber-950 text-amber-300 px-1 rounded border border-amber-800/60">
                  [{{ m.toUpperCase() }}]
                </span>
              </div>

              <p v-if="item.notes" class="text-[10px] text-slate-300 italic">
                * Note: {{ item.notes }}
              </p>
            </div>
          </div>

          <div class="text-center text-[10px] text-slate-500 pt-1">
            Sent to Central Production Kitchen • KDS Live
          </div>
        </div>

        <div class="flex items-center justify-end space-x-2 pt-2">
          <button
            @click="printThermalBill"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1"
            :style="{ borderColor: 'var(--border-subtle)' }"
          >
            <Printer class="w-3.5 h-3.5" /> Print KOT
          </button>
          <button
            @click="showKotReceiptModal = false"
            class="px-4 py-1.5 rounded-lg text-xs font-bold text-slate-950"
            :style="{ background: 'var(--accent-gradient)' }"
          >
            Done
          </button>
        </div>
      </div>
    </div>

    <!-- ====================================================================
         MODAL 5: CAPTAIN SHIFT SWITCH VIA QUICK-PIN (NUMPAD FOR TABLETS)
         ==================================================================== -->
    <div
      v-if="showCaptainPinModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div
        class="w-full max-w-sm rounded-3xl border-2 border-amber-500/40 shadow-2xl p-6 text-center space-y-4"
        :style="{
          backgroundColor: 'var(--card-bg)',
          borderColor: 'var(--card-border)'
        }"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <KeyRound class="w-4 h-4 text-amber-400" />
            <h3 class="text-xs font-bold uppercase tracking-wider">Switch Captain (Tablet POS)</h3>
          </div>
          <button @click="showCaptainPinModal = false" class="text-slate-400 hover:text-white">
            <X class="w-4 h-4" />
          </button>
        </div>

        <p class="text-xs opacity-75">
          Enter 4-digit Captain Quick-PIN to take over table ordering:
        </p>

        <!-- PIN Dots -->
        <div class="flex justify-center items-center space-x-3 py-2">
          <div
            v-for="i in 4"
            :key="i"
            class="w-4 h-4 rounded-full border-2 transition-all duration-200"
            :class="enteredPin.length >= i ? 'bg-amber-400 border-amber-400 scale-110 shadow-lg shadow-amber-400/50' : 'border-slate-600 bg-slate-950'"
          ></div>
        </div>

        <div v-if="pinErrorMessage" class="p-2 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-semibold">
          {{ pinErrorMessage }}
        </div>

        <!-- Touch Numpad (Min 52px Touch Targets for iPad/Tablet) -->
        <div class="grid grid-cols-3 gap-2 pt-1">
          <button
            v-for="num in [1, 2, 3, 4, 5, 6, 7, 8, 9]"
            :key="num"
            @click="pressPinKey(num)"
            class="h-12 rounded-2xl border text-xl font-bold transition cursor-pointer select-none"
            :style="{
              backgroundColor: 'var(--card-inner-bg)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)'
            }"
          >
            {{ num }}
          </button>
          <button
            @click="enteredPin = ''; pinErrorMessage = ''"
            class="h-12 rounded-2xl border text-rose-400 text-xs font-bold uppercase cursor-pointer"
            :style="{
              backgroundColor: 'var(--card-inner-bg)',
              borderColor: 'var(--border-subtle)'
            }"
          >
            Clear
          </button>
          <button
            @click="pressPinKey(0)"
            class="h-12 rounded-2xl border text-xl font-bold cursor-pointer"
            :style="{
              backgroundColor: 'var(--card-inner-bg)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)'
            }"
          >
            0
          </button>
          <button
            @click="enteredPin = enteredPin.slice(0, -1); pinErrorMessage = ''"
            class="h-12 rounded-2xl border text-slate-400 text-xs font-bold uppercase cursor-pointer"
            :style="{
              backgroundColor: 'var(--card-inner-bg)',
              borderColor: 'var(--border-subtle)'
            }"
          >
            ⌫
          </button>
        </div>

        <p class="text-[10px] opacity-60">
          Default: <span class="font-mono text-amber-400">1234</span> (Captain Ramesh) or <span class="font-mono text-amber-400">7788</span> (Captain Suresh)
        </p>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  Tablet,
  Search,
  Trash2,
  Flame,
  CreditCard,
  Printer,
  QrCode,
  ArrowRightLeft,
  X,
  KeyRound,
  SlidersHorizontal,
  Check
} from 'lucide-vue-next'
import { useErpStore } from '@/stores/erpStore'
import { restaurantApi } from '@/api/restaurantApi'
import { userApi } from '@/api/userApi'

const erpStore = useErpStore()

// Active Captain session on tablet
const activeCaptain = ref({
  name: 'Ramesh Patel',
  role: 'restaurant_captain',
  assignedSection: 'AC Dining Hall'
})

// Tables & Selection
const selectedTable = ref(null)
const selectedTableSection = ref('All')
const tableSections = ['All', 'AC Dining Hall', 'Family Lounge', 'Terrace Garden']
const showTablePicker = ref(false)
const selectedPax = ref(4)

// Food Menu & Filters
const searchQuery = ref('')
const filterJainOnly = ref(false)
const selectedCategory = ref('All')
const categories = [
  'All',
  'Soups & Shurba',
  'Surati Starters & Farsan',
  'Tandoor & Starters',
  'Paneer Specialties',
  'Gujarati Kathiyawadi Heritage',
  'Breads & Rice',
  'Desserts & Mithai',
  'Beverages & Mocktails'
]

// Running Cart
const cart = ref([])
const currentKotNumber = ref(`KOT-${Math.floor(1000 + Math.random() * 9000)}`)
const mobileCartOpen = ref(false)

// Modals
const showTransferModal = ref(false)
const targetTableNumber = ref('')
const showSettlementModal = ref(false)
const paymentMode = ref('UPI / QR')
const settling = ref(false)
const firingKot = ref(false)
const showKotReceiptModal = ref(false)
const lastFiredKot = ref(null)

// Captain PIN modal
const showCaptainPinModal = ref(false)
const enteredPin = ref('')
const pinErrorMessage = ref('')

// READY DISH CUSTOMIZATION MODAL STATE
const showCustomModal = ref(false)
const currentCustomItem = ref(null)
const currentCustomIndex = ref(-1)
const customForm = ref({
  portionSplit: '',
  spiceLevel: 'medium',
  preference: 'regular',
  modifiers: [],
  notes: ''
})

// Computed properties
const tables = computed(() => erpStore.tables)

const filteredTablesBySection = computed(() => {
  if (selectedTableSection.value === 'All') return tables.value
  return tables.value.filter(t => t.section === selectedTableSection.value)
})

const vacantTables = computed(() => {
  return tables.value.filter(t => t.status === 'available' && t.tableNumber !== selectedTable.value?.tableNumber)
})

const filteredDishes = computed(() => {
  return erpStore.menuItems.filter(item => {
    const matchCat = selectedCategory.value === 'All' || item.category === selectedCategory.value
    const matchSearch = item.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.value.toLowerCase()))
    const matchJain = !filterJainOnly.value || item.isJain
    return matchCat && matchSearch && matchJain
  })
})

const cartTotalCount = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0)
})

const subtotal = computed(() => {
  return cart.value.reduce((acc, i) => acc + (i.price * i.quantity), 0)
})

const gst = computed(() => {
  return Math.round(subtotal.value * 0.05)
})

const grandTotal = computed(() => {
  return subtotal.value + gst.value
})

const getItemCartQty = (dishId) => {
  const item = cart.value.find(i => i.id === dishId)
  return item ? item.quantity : 0
}

const getTableStatusClass = (status) => {
  switch (status) {
    case 'occupied': return 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
    case 'reserved': return 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
    case 'billed': return 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
    default: return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
  }
}

// Select Table
const selectTable = (table) => {
  selectedTable.value = table
  showTablePicker.value = false

  // If table already has active items, load them
  if (table.activeItems && table.activeItems.length > 0) {
    cart.value = JSON.parse(JSON.stringify(table.activeItems))
    selectedPax.value = table.pax || 4
  } else {
    cart.value = []
  }
}

// Add Dish to Cart
const addToCart = (dish) => {
  const existing = cart.value.find(i => i.id === dish.id && i.preference === 'regular' && !i.portionSplit)
  if (existing) {
    existing.quantity++
  } else {
    cart.value.push({
      ...dish,
      quantity: 1,
      preference: dish.isJain ? 'jain' : 'regular',
      portionSplit: '',
      spiceLevel: 'medium',
      modifiers: [],
      notes: ''
    })
  }
}

const setDiet = (item, pref) => {
  item.preference = pref
}

const updateQty = (idx, delta) => {
  cart.value[idx].quantity += delta
  if (cart.value[idx].quantity <= 0) {
    cart.value.splice(idx, 1)
  }
}

const clearCart = () => {
  if (confirm('Clear current order ticket?')) {
    cart.value = []
  }
}

// OPEN READY CUSTOMIZATION MODAL
const openCustomizationModal = (item, index) => {
  currentCustomItem.value = item
  currentCustomIndex.value = index
  customForm.value = {
    portionSplit: item.portionSplit || '',
    spiceLevel: item.spiceLevel || 'medium',
    preference: item.preference || 'regular',
    modifiers: item.modifiers ? [...item.modifiers] : [],
    notes: item.notes || ''
  }
  showCustomModal.value = true
}

const toggleModifier = (modName) => {
  const idx = customForm.value.modifiers.indexOf(modName)
  if (idx !== -1) {
    customForm.value.modifiers.splice(idx, 1)
  } else {
    customForm.value.modifiers.push(modName)
  }
}

const removeModifier = (item, modName) => {
  const idx = item.modifiers.indexOf(modName)
  if (idx !== -1) {
    item.modifiers.splice(idx, 1)
  }
}

const clearItemCustomization = () => {
  customForm.value.portionSplit = ''
  customForm.value.spiceLevel = 'medium'
  customForm.value.modifiers = []
  customForm.value.notes = ''
}

const applyCustomization = () => {
  if (currentCustomIndex.value >= 0 && cart.value[currentCustomIndex.value]) {
    const item = cart.value[currentCustomIndex.value]
    item.portionSplit = customForm.value.portionSplit
    item.spiceLevel = customForm.value.spiceLevel
    item.modifiers = [...customForm.value.modifiers]
    item.notes = customForm.value.notes
  }
  showCustomModal.value = false
}

// 🔥 Fire KOT to Kitchen & Save Table Order
const fireKotToKitchen = async () => {
  if (cart.value.length === 0 || !selectedTable.value) return

  firingKot.value = true
  try {
    const payload = {
      tableId: selectedTable.value.tableNumber || selectedTable.value.id,
      items: cart.value,
      captain: activeCaptain.value.name,
      pax: selectedPax.value,
      notes: 'Dispatched from Captain Tablet POS'
    }

    const res = await restaurantApi.placeOrder(payload)
    if (res.success) {
      selectedTable.value = res.table
      lastFiredKot.value = res.kot
      showKotReceiptModal.value = true
      currentKotNumber.value = `KOT-${Math.floor(1000 + Math.random() * 9000)}`

      // Refresh table list
      const tablesRes = await restaurantApi.getTables()
      if (tablesRes.success) erpStore.tables = tablesRes.data
    }
  } catch (err) {
    console.error('Failed to fire KOT:', err)
    alert('Error dispatching KOT to kitchen')
  } finally {
    firingKot.value = false
  }
}

// Table Transfer
const openTransferModal = () => {
  targetTableNumber.value = vacantTables.value.length > 0 ? vacantTables.value[0].tableNumber : ''
  showTransferModal.value = true
}

const executeTableTransfer = async () => {
  if (!selectedTable.value || !targetTableNumber.value) return

  try {
    const res = await restaurantApi.transferTable({
      fromTableNumber: selectedTable.value.tableNumber,
      toTableNumber: targetTableNumber.value
    })

    if (res.success) {
      showTransferModal.value = false
      selectedTable.value = res.toTable

      // Refresh table list
      const tablesRes = await restaurantApi.getTables()
      if (tablesRes.success) erpStore.tables = tablesRes.data

      alert(res.message)
    }
  } catch (err) {
    console.error('Failed to transfer table:', err)
    alert(err.response?.data?.message || 'Error transferring table')
  }
}

// Bill Settlement
const openSettlementModal = () => {
  showSettlementModal.value = true
}

const completeBillSettlement = async () => {
  if (!selectedTable.value) return

  settling.value = true
  try {
    const res = await restaurantApi.settleTable(selectedTable.value.tableNumber || selectedTable.value.id, {
      paymentMode: paymentMode.value,
      customerName: 'Walk-In Dining Guest',
      customerPhone: ''
    })

    if (res.success) {
      showSettlementModal.value = false
      cart.value = []
      selectedTable.value = res.table

      // Refresh table list
      const tablesRes = await restaurantApi.getTables()
      if (tablesRes.success) erpStore.tables = tablesRes.data

      alert(`✅ Table ${res.table.tableNumber} bill settled successfully via ${paymentMode.value}! Receipt generated.`)
    }
  } catch (err) {
    console.error('Failed to settle bill:', err)
    alert('Error settling table bill')
  } finally {
    settling.value = false
  }
}

const printThermalBill = () => {
  window.print()
}

// Captain PIN Numpad Key Press
const pressPinKey = async (num) => {
  if (enteredPin.value.length < 4) {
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
          showCaptainPinModal.value = false
          enteredPin.value = ''
          pinErrorMessage.value = ''
        } else {
          pinErrorMessage.value = 'Invalid 4-digit PIN'
          enteredPin.value = ''
        }
      } catch (err) {
        pinErrorMessage.value = 'Invalid PIN code'
        enteredPin.value = ''
      }
    }
  }
}

onMounted(async () => {
  await erpStore.fetchInitialData()
  if (erpStore.tables.length > 0) {
    selectedTable.value = erpStore.tables[0]
  }
})
</script>

<style scoped>
@media print {
  body * {
    visibility: hidden;
  }
  .print-area, .print-area * {
    visibility: visible;
  }
}
</style>
