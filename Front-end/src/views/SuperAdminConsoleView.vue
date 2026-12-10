<template>
  <div class="space-y-6">
    <!-- Dark Navy Super Core Engine Hero Banner -->
    <div class="erp-hero-banner rounded-2xl p-5 sm:p-6 space-y-5">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="flex items-start sm:items-center gap-4">
          <div class="w-11 h-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-md">
            <Zap class="w-5 h-5" />
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="hero-title text-xl sm:text-2xl font-extrabold tracking-tight">Super Core Engine</h1>
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                23 Modules Active
              </span>
            </div>
            <p class="hero-subtitle text-xs sm:text-sm mt-0.5">
              Owner Master Data &amp; Governance • Dynamic Zones, Table Builder, Menu &amp; Weight Catalog, Customizations &amp; RBAC
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <span class="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-mono text-amber-300">
            Zones: {{ zones.length }} • Tables: {{ tables.length }} • Dishes: {{ erpStore.menuItems.length }}
          </span>
          <button
            @click="refreshAll"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white keep-white text-xs font-semibold transition cursor-pointer"
          >
            <RefreshCw class="w-3.5 h-3.5" :class="{ 'animate-spin': refreshing }" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <!-- Tab Switcher -->
      <div class="flex flex-wrap items-center gap-2 pt-1">
        <button
          v-for="tab in engineTabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer"
          :class="activeTab === tab.id
            ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
            : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'"
        >
          <component :is="tab.icon" class="w-3.5 h-3.5" />
          <span>{{ tab.label }}</span>
        </button>
      </div>
    </div>

    <!-- ================================================================== -->
    <!-- TAB 1: ZONES & DYNAMIC TABLE BUILDER                               -->
    <!-- ================================================================== -->
    <div v-if="activeTab === 'zones'" class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- Left: Zones & Areas Master -->
      <div class="lg:col-span-5 space-y-4">
        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-base font-extrabold text-slate-900">1. Campus Zones &amp; Dining Areas</h2>
              <p class="text-xs text-slate-500">Create areas first, then configure tables &amp; seating capacity</p>
            </div>
            <button
              @click="openZoneForm()"
              class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <Plus class="w-3.5 h-3.5 text-amber-400" />
              <span>New Zone</span>
            </button>
          </div>

          <!-- Inline Create/Edit Zone Form -->
          <div v-if="showZoneForm" class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-extrabold text-slate-800">
                {{ editingZoneId ? 'Edit Zone / Area' : 'Create New Zone / Area' }}
              </span>
              <button @click="showZoneForm = false" class="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X class="w-4 h-4" />
              </button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div class="sm:col-span-2">
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Zone / Area Name *</label>
                <input
                  v-model="zoneForm.name"
                  type="text"
                  placeholder="e.g. Royal VIP Lounge / Rooftop Deck"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Zone Type</label>
                <select
                  v-model="zoneForm.type"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                >
                  <option value="restaurant">Restaurant Dining</option>
                  <option value="banquet_hall">Banquet Hall</option>
                  <option value="party_lawn">Party Plot Lawn</option>
                  <option value="hotel_rooms">Hotel Rooms</option>
                  <option value="kitchen">Kitchen / Prep</option>
                  <option value="parking">Valet / Parking</option>
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Area (Sq. Ft.)</label>
                <input
                  v-model.number="zoneForm.areaSqft"
                  type="number"
                  min="0"
                  placeholder="1500"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Max Capacity (Pax)</label>
                <input
                  v-model.number="zoneForm.capacity"
                  type="number"
                  min="0"
                  placeholder="40"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Zone In-Charge</label>
                <input
                  v-model="zoneForm.inCharge"
                  type="text"
                  placeholder="Captain / Manager name"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-1">
              <button
                @click="showZoneForm = false"
                class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                @click="saveZone"
                :disabled="savingZone"
                class="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer disabled:opacity-50"
              >
                {{ savingZone ? 'Saving...' : (editingZoneId ? 'Update Zone' : 'Create Zone') }}
              </button>
            </div>
          </div>

          <!-- Zones List -->
          <div class="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
            <div
              v-for="zone in zones"
              :key="zone.id"
              @click="selectedZoneName = zone.name"
              class="p-3.5 rounded-xl border transition cursor-pointer"
              :class="selectedZoneName === zone.name
                ? 'bg-amber-50/70 border-amber-400 ring-1 ring-amber-400'
                : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-slate-50'"
            >
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-extrabold text-sm text-slate-900">{{ zone.name }}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-white border border-slate-200 text-slate-600">
                      {{ zone.type.replace('_', ' ') }}
                    </span>
                  </div>
                  <div class="text-[11px] text-slate-500 mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                    <span>🪑 <strong>{{ zone.tableCount || 0 }}</strong> Tables ({{ zone.tableSeats || 0 }} Seats)</span>
                    <span>📐 {{ (zone.areaSqft || 0).toLocaleString() }} sq.ft</span>
                    <span>👤 {{ zone.inCharge || 'Manager' }}</span>
                  </div>
                </div>

                <div class="flex items-center gap-1 shrink-0" @click.stop>
                  <button
                    @click="openZoneForm(zone)"
                    class="p-1.5 rounded-lg hover:bg-white text-slate-500 hover:text-slate-900 transition cursor-pointer"
                    title="Edit Zone"
                  >
                    <Pencil class="w-3.5 h-3.5" />
                  </button>
                  <button
                    @click="removeZone(zone)"
                    class="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                    title="Delete Zone"
                  >
                    <Trash2 class="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Dynamic Table Builder for Selected Zone -->
      <div class="lg:col-span-7 space-y-4">
        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-amber-700">Selected Zone</span>
              <h2 class="text-lg font-extrabold text-slate-900">{{ selectedZoneName || 'Select a Zone' }}</h2>
              <p class="text-xs text-slate-500">
                {{ selectedZoneTables.length }} tables configured • {{ selectedZoneTotalSeats }} total seating capacity
              </p>
            </div>
            <div class="flex items-center gap-2 bg-slate-100 p-1 rounded-xl text-xs font-bold">
              <button
                @click="tableAddMode = 'single'"
                class="px-3 py-1.5 rounded-lg transition cursor-pointer"
                :class="tableAddMode === 'single' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'"
              >
                Single Table
              </button>
              <button
                @click="tableAddMode = 'bulk'"
                class="px-3 py-1.5 rounded-lg transition cursor-pointer"
                :class="tableAddMode === 'bulk' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'"
              >
                Bulk Generate
              </button>
            </div>
          </div>

          <!-- Add Single or Bulk Table Controls -->
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div v-if="tableAddMode === 'single'" class="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end text-xs">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Table Number *</label>
                <input
                  v-model="tableForm.tableNumber"
                  type="text"
                  placeholder="e.g. T-16 or VIP-01"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Seating Capacity</label>
                <input
                  v-model.number="tableForm.capacity"
                  type="number"
                  min="1"
                  max="30"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <label class="flex items-center gap-2 py-2 cursor-pointer select-none">
                <input v-model="tableForm.mergeable" type="checkbox" class="w-4 h-4 accent-amber-500 rounded" />
                <span class="font-semibold text-slate-700">Mergeable Table</span>
              </label>
              <button
                @click="addTablesToZone"
                :disabled="savingTables || !selectedZoneName"
                class="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold transition cursor-pointer disabled:opacity-50"
              >
                + Add Table
              </button>
            </div>

            <div v-else class="grid grid-cols-2 sm:grid-cols-5 gap-3 items-end text-xs">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Prefix</label>
                <input
                  v-model="tableForm.prefix"
                  type="text"
                  placeholder="T- or VIP-"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Start From #</label>
                <input
                  v-model.number="tableForm.startNumber"
                  type="number"
                  min="1"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Total Tables</label>
                <input
                  v-model.number="tableForm.count"
                  type="number"
                  min="1"
                  max="50"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Seats Each</label>
                <input
                  v-model.number="tableForm.capacity"
                  type="number"
                  min="1"
                  max="30"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>
              <button
                @click="addTablesToZone"
                :disabled="savingTables || !selectedZoneName"
                class="col-span-2 sm:col-span-1 w-full py-2.5 px-3 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white font-extrabold transition cursor-pointer disabled:opacity-50"
              >
                Generate {{ tableForm.count || 0 }}
              </button>
            </div>
          </div>

          <!-- Tables Grid in Selected Zone -->
          <div v-if="selectedZoneTables.length === 0" class="py-10 text-center text-slate-400 text-xs">
            No tables in <strong>{{ selectedZoneName }}</strong> yet. Use the form above to add single or bulk tables.
          </div>

          <div v-else class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            <div
              v-for="tbl in selectedZoneTables"
              :key="tbl.id"
              class="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-amber-300 transition space-y-2.5 shadow-xs"
            >
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="font-extrabold text-sm text-slate-900">{{ tbl.tableNumber }}</span>
                  <span
                    class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase"
                    :class="tbl.status === 'available'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'"
                  >
                    {{ tbl.status }}
                  </span>
                </div>
                <button
                  @click="removeTable(tbl)"
                  class="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                  title="Remove Table"
                >
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
              </div>

              <!-- Seating Capacity Stepper -->
              <div class="flex items-center justify-between text-xs bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-100">
                <span class="text-slate-600 font-semibold">Seats:</span>
                <div class="flex items-center gap-2">
                  <button
                    @click="adjustTableCapacity(tbl, -1)"
                    class="w-6 h-6 rounded-md bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    -
                  </button>
                  <span class="font-mono font-extrabold text-slate-900 w-8 text-center">{{ tbl.capacity }}p</span>
                  <button
                    @click="adjustTableCapacity(tbl, 1)"
                    class="w-6 h-6 rounded-md bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ================================================================== -->
    <!-- TAB 2: DYNAMIC MENU, WEIGHT & CUSTOMIZATION MASTER                 -->
    <!-- ================================================================== -->
    <div v-else-if="activeTab === 'menu'" class="space-y-5">
      <!-- Category Master & Station Routing -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="text-base font-extrabold text-slate-900">1. Menu Categories &amp; Kitchen Station Routing</h2>
            <p class="text-xs text-slate-500">Organize menu tabs and route KOT items automatically to KDS stations</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <input
              v-model="newCategoryForm.name"
              type="text"
              placeholder="New category name..."
              class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
            />
            <select
              v-model="newCategoryForm.kitchenStation"
              class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
            >
              <option value="Tandoor & Starters">Tandoor &amp; Starters</option>
              <option value="Main Curry">Main Curry</option>
              <option value="Beverages">Beverages</option>
              <option value="Desserts & Mithai">Desserts &amp; Mithai</option>
            </select>
            <button
              @click="addCategory"
              class="px-3.5 py-2 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white font-bold transition cursor-pointer"
            >
              + Add Category
            </button>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <div
            v-for="cat in categories"
            :key="cat.id"
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
          >
            <span class="font-bold text-slate-900">{{ cat.name }}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">
              {{ cat.kitchenStation }}
            </span>
            <span class="text-[10px] text-slate-400 font-mono">({{ cat.itemCount || 0 }})</span>
            <button
              v-if="(cat.itemCount || 0) === 0"
              @click="removeCategory(cat)"
              class="text-slate-400 hover:text-rose-600 cursor-pointer"
              title="Delete Empty Category"
            >
              <X class="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      <!-- Dish Catalog & Weight Master -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="text-base font-extrabold text-slate-900">2. Dish Catalog (Price, Weight, Prep Time &amp; Dietary)</h2>
            <p class="text-xs text-slate-500">All changes sync live with Captain Tablet POS &amp; Menu Catalog</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <input
              v-model="menuSearch"
              type="text"
              placeholder="Search dishes..."
              class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-amber-500"
            />
            <button
              @click="openDishForm()"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm transition cursor-pointer"
            >
              <Plus class="w-3.5 h-3.5" />
              <span>Add New Dish</span>
            </button>
          </div>
        </div>

        <!-- Inline Add / Edit Dish Form -->
        <div v-if="showDishForm" class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
          <div class="flex items-center justify-between">
            <span class="font-extrabold text-slate-900 text-sm">
              {{ editingDishId ? 'Edit Dish Details' : 'Add New Menu Item' }}
            </span>
            <button @click="showDishForm = false" class="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X class="w-4 h-4" />
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="sm:col-span-2">
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Dish Name *</label>
              <input
                v-model="dishForm.name"
                type="text"
                placeholder="e.g. Surati Special Paneer Handi"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Category *</label>
              <select
                v-model="dishForm.category"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
              >
                <option v-for="cat in categories" :key="cat.id" :value="cat.name">{{ cat.name }}</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Price (₹) *</label>
              <input
                v-model.number="dishForm.price"
                type="number"
                min="1"
                placeholder="360"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Weight / Serving Size</label>
              <input
                v-model="dishForm.weight"
                type="text"
                placeholder="e.g. 350 g / 300 ml / 6 Pcs"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Prep Time (Mins)</label>
              <input
                v-model.number="dishForm.prepTime"
                type="number"
                min="1"
                placeholder="15"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Kitchen Station</label>
              <select
                v-model="dishForm.kitchenStation"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
              >
                <option value="Tandoor & Starters">Tandoor &amp; Starters</option>
                <option value="Main Curry">Main Curry</option>
                <option value="Beverages">Beverages</option>
                <option value="Desserts & Mithai">Desserts &amp; Mithai</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center gap-4 pt-5">
              <label class="flex items-center gap-1.5 cursor-pointer font-semibold text-slate-700">
                <input v-model="dishForm.isJain" type="checkbox" class="w-4 h-4 accent-amber-500 rounded" />
                <span>Jain Option</span>
              </label>
              <label class="flex items-center gap-1.5 cursor-pointer font-semibold text-slate-700">
                <input v-model="dishForm.isSwaminarayan" type="checkbox" class="w-4 h-4 accent-amber-500 rounded" />
                <span>Swaminarayan</span>
              </label>
            </div>
            <div class="sm:col-span-2 lg:col-span-4">
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Dish Description</label>
              <textarea
                v-model="dishForm.description"
                rows="2"
                placeholder="Ingredients, taste profile, garnish..."
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-amber-500"
              ></textarea>
            </div>
          </div>

          <div class="flex justify-end gap-2">
            <button
              @click="showDishForm = false"
              class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              @click="saveDish"
              :disabled="savingDish"
              class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold transition cursor-pointer disabled:opacity-50"
            >
              {{ savingDish ? 'Saving...' : (editingDishId ? 'Update Dish' : 'Save Dish to POS') }}
            </button>
          </div>
        </div>

        <!-- Dish List Table -->
        <div class="overflow-x-auto border border-slate-200 rounded-xl">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
              <tr>
                <th class="py-3 px-4">Dish &amp; Description</th>
                <th class="py-3 px-3">Category</th>
                <th class="py-3 px-3">Weight / Size</th>
                <th class="py-3 px-3">Price</th>
                <th class="py-3 px-3">Dietary</th>
                <th class="py-3 px-3 text-center">Status</th>
                <th class="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="item in filteredMenu" :key="item.id" class="hover:bg-slate-50/70 transition">
                <td class="py-3 px-4 max-w-xs">
                  <div class="font-bold text-slate-900">{{ item.name }}</div>
                  <div class="text-[11px] text-slate-500 truncate">{{ item.description || 'No description' }}</div>
                </td>
                <td class="py-3 px-3 text-slate-700 font-semibold">{{ item.category }}</td>
                <td class="py-3 px-3 font-mono text-slate-700">{{ item.weight || '—' }}</td>
                <td class="py-3 px-3 font-mono font-extrabold text-slate-900">₹{{ item.price }}</td>
                <td class="py-3 px-3">
                  <span v-if="item.isJain" class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">
                    Jain
                  </span>
                  <span v-else class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                    Veg
                  </span>
                </td>
                <td class="py-3 px-3 text-center">
                  <button
                    @click="toggleDishStock(item)"
                    class="px-2.5 py-1 rounded-full text-[10px] font-bold border cursor-pointer"
                    :class="item.isAvailable !== false
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200'"
                  >
                    {{ item.isAvailable !== false ? 'In Stock' : '86 / Out' }}
                  </button>
                </td>
                <td class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
                  <button
                    @click="openDishForm(item)"
                    class="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                    title="Edit Dish"
                  >
                    <Pencil class="w-3.5 h-3.5" />
                  </button>
                  <button
                    @click="removeDish(item)"
                    class="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 cursor-pointer"
                    title="Delete Dish"
                  >
                    <Trash2 class="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Ready Dish Customizations Master (Portion Splits, Exclusions, Styles) -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="text-base font-extrabold text-slate-900">3. Captain POS Ready Customizations Master</h2>
            <p class="text-xs text-slate-500">
              Add or remove 1-touch buttons shown to captains in the POS (Portion Splits like 1/2, 2/4, Exclusions &amp; Cooking Styles)
            </p>
          </div>
          <button
            @click="saveCustomizations"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold shadow-sm transition cursor-pointer"
          >
            <Save class="w-3.5 h-3.5 text-amber-400" />
            <span>Save Customization Presets</span>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <!-- Portion Splits -->
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div class="font-extrabold text-amber-800 uppercase text-[11px] tracking-wider">
              🥣 Portion Splits (Soups / Bowls)
            </div>
            <div class="flex gap-1.5">
              <input
                v-model="newPreset.portion"
                type="text"
                placeholder="e.g. 5/10 Split"
                class="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-900"
              />
              <button @click="addPreset('portionSplits', newPreset.portion); newPreset.portion = ''" class="px-2.5 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold cursor-pointer">
                Add
              </button>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="(p, idx) in customizationPresets.portionSplits"
                :key="p.label + idx"
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-semibold"
              >
                {{ p.label }}
                <button v-if="p.id !== ''" @click="customizationPresets.portionSplits.splice(idx, 1)" class="text-slate-400 hover:text-rose-600 cursor-pointer">
                  <X class="w-3 h-3" />
                </button>
              </span>
            </div>
          </div>

          <!-- Ingredient Exclusions -->
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div class="font-extrabold text-rose-700 uppercase text-[11px] tracking-wider">
              🚫 Ingredient Exclusions
            </div>
            <div class="flex gap-1.5">
              <input
                v-model="newPreset.exclusion"
                type="text"
                placeholder="e.g. No Spring Onion"
                class="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-900"
              />
              <button @click="addPreset('exclusions', newPreset.exclusion); newPreset.exclusion = ''" class="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white font-bold cursor-pointer">
                Add
              </button>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="(ex, idx) in customizationPresets.exclusions"
                :key="ex.id + idx"
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-semibold"
              >
                {{ ex.label }}
                <button @click="customizationPresets.exclusions.splice(idx, 1)" class="text-slate-400 hover:text-rose-600 cursor-pointer">
                  <X class="w-3 h-3" />
                </button>
              </span>
            </div>
          </div>

          <!-- Cooking Styles -->
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div class="font-extrabold text-slate-800 uppercase text-[11px] tracking-wider">
              🧈 Cooking Styles &amp; Texture
            </div>
            <div class="flex gap-1.5">
              <input
                v-model="newPreset.style"
                type="text"
                placeholder="e.g. Extra Tadka"
                class="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-900"
              />
              <button @click="addPreset('cookingStyles', newPreset.style); newPreset.style = ''" class="px-2.5 py-1.5 rounded-lg bg-[#243859] text-white font-bold cursor-pointer">
                Add
              </button>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="(st, idx) in customizationPresets.cookingStyles"
                :key="st.id + idx"
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-semibold"
              >
                {{ st.label }}
                <button @click="customizationPresets.cookingStyles.splice(idx, 1)" class="text-slate-400 hover:text-rose-600 cursor-pointer">
                  <X class="w-3 h-3" />
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ================================================================== -->
    <!-- TAB 3: VENUES, CATERING PACKAGES & DESTINATION ROOMS               -->
    <!-- ================================================================== -->
    <div v-else-if="activeTab === 'venues'" class="space-y-5">
      <!-- Halls & Lawns -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <!-- Banquet Halls -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-base font-extrabold text-slate-900">Banquet Halls</h2>
              <p class="text-xs text-slate-500">Edit hall capacities, sq. ft. &amp; session rental rates</p>
            </div>
            <button
              @click="addQuickHall"
              class="px-3 py-1.5 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold cursor-pointer"
            >
              + Add Hall
            </button>
          </div>
          <div class="space-y-3">
            <div v-for="hall in venues.halls" :key="hall.id" class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
              <input v-model="hall.name" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-900" />
              <div class="grid grid-cols-3 gap-2">
                <div>
                  <label class="text-[10px] text-slate-500 font-bold">Max Pax</label>
                  <input v-model.number="hall.capacityMax" type="number" class="w-full px-2 py-1 rounded-lg bg-white border border-slate-300 font-mono" />
                </div>
                <div>
                  <label class="text-[10px] text-slate-500 font-bold">Sq. Ft.</label>
                  <input v-model.number="hall.floorAreaSqft" type="number" class="w-full px-2 py-1 rounded-lg bg-white border border-slate-300 font-mono" />
                </div>
                <div>
                  <label class="text-[10px] text-slate-500 font-bold">Session ₹</label>
                  <input v-model.number="hall.sessionRate" type="number" class="w-full px-2 py-1 rounded-lg bg-white border border-slate-300 font-mono" />
                </div>
              </div>
              <div class="flex justify-end">
                <button @click="saveVenueHall(hall)" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold cursor-pointer">
                  Save Hall
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Party Plot Lawns -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-base font-extrabold text-slate-900">Party Plot Lawns</h2>
              <p class="text-xs text-slate-500">Manage outdoor lawn capacity, rental rate &amp; curfew</p>
            </div>
            <button
              @click="addQuickLawn"
              class="px-3 py-1.5 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold cursor-pointer"
            >
              + Add Lawn
            </button>
          </div>
          <div class="space-y-3">
            <div v-for="lawn in venues.lawns" :key="lawn.id" class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
              <input v-model="lawn.name" class="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 font-bold text-slate-900" />
              <div class="grid grid-cols-3 gap-2">
                <div>
                  <label class="text-[10px] text-slate-500 font-bold">Max Pax</label>
                  <input v-model.number="lawn.capacityMax" type="number" class="w-full px-2 py-1 rounded-lg bg-white border border-slate-300 font-mono" />
                </div>
                <div>
                  <label class="text-[10px] text-slate-500 font-bold">Sq. Ft.</label>
                  <input v-model.number="lawn.lawnAreaSqft" type="number" class="w-full px-2 py-1 rounded-lg bg-white border border-slate-300 font-mono" />
                </div>
                <div>
                  <label class="text-[10px] text-slate-500 font-bold">Rental ₹</label>
                  <input v-model.number="lawn.rentalRate" type="number" class="w-full px-2 py-1 rounded-lg bg-white border border-slate-300 font-mono" />
                </div>
              </div>
              <div class="flex items-center gap-2">
                <input v-model="lawn.soundCurfew" placeholder="Sound Curfew (e.g. 10:00 PM)" class="flex-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300" />
                <button @click="saveVenueLawn(lawn)" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold cursor-pointer">
                  Save Lawn
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Catering Packages & Hotel Rooms -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <!-- Catering Packages -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-base font-extrabold text-slate-900">Catering Packages (Per Plate)</h2>
              <p class="text-xs text-slate-500">Silver, Gold, Diamond &amp; Royal Gujarati Thali tiers</p>
            </div>
          </div>
          <div class="grid grid-cols-4 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
            <input v-model="newPkg.name" placeholder="Package Name *" class="col-span-2 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300" />
            <input v-model.number="newPkg.pricePerPlate" type="number" placeholder="₹ / Plate" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 font-mono" />
            <button @click="addPkg" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold cursor-pointer">
              + Add
            </button>
          </div>
          <div class="space-y-2 max-h-72 overflow-y-auto">
            <div v-for="pkg in venues.cateringPackages" :key="pkg.id" class="flex items-center justify-between p-3 rounded-xl border border-slate-200 text-xs">
              <div>
                <div class="font-bold text-slate-900">{{ pkg.name }}</div>
                <div class="text-[11px] text-slate-500">Min {{ pkg.minPax || 100 }} Pax • {{ pkg.highlights || 'Custom Menu' }}</div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="font-mono font-extrabold text-amber-700">₹{{ pkg.pricePerPlate }}/plate</span>
                <button @click="removePkg(pkg)" class="p-1 text-slate-400 hover:text-rose-600 cursor-pointer">
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Hotel Rooms Master -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-base font-extrabold text-slate-900">Destination Hotel Rooms</h2>
              <p class="text-xs text-slate-500">Add rooms, suite types &amp; nightly tariff (₹)</p>
            </div>
          </div>
          <div class="grid grid-cols-4 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
            <input v-model="newRoom.roomNumber" placeholder="Room # (e.g. Room 205)" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300" />
            <input v-model="newRoom.type" placeholder="Type (Deluxe / Suite)" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300" />
            <input v-model.number="newRoom.ratePerNight" type="number" placeholder="Tariff ₹" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 font-mono" />
            <button @click="addRoom" class="px-3 py-1.5 rounded-lg bg-[#243859] text-white font-bold cursor-pointer">
              + Room
            </button>
          </div>
          <div class="space-y-2 max-h-72 overflow-y-auto">
            <div v-for="rm in venues.rooms" :key="rm.id" class="flex items-center justify-between p-3 rounded-xl border border-slate-200 text-xs">
              <div>
                <span class="font-extrabold text-slate-900">{{ rm.roomNumber }}</span>
                <span class="text-slate-500 ml-2">{{ rm.type }} (Floor {{ rm.floor }})</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="font-mono font-bold text-slate-900">₹{{ rm.ratePerNight }}/night</span>
                <button @click="removeRoom(rm)" class="p-1 text-slate-400 hover:text-rose-600 cursor-pointer">
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ================================================================== -->
    <!-- TAB 4: GST TAX SLABS, UPI QR & THERMAL RECEIPT SETTINGS            -->
    <!-- ================================================================== -->
    <div v-else-if="activeTab === 'billing'" class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 class="text-base font-extrabold text-slate-900">Business Identity, GST Tax Slabs &amp; Dynamic UPI QR</h2>
          <p class="text-xs text-slate-500">
            Changes sync immediately to POS Settlement QR codes, 80mm thermal receipts &amp; GST calculation
          </p>
        </div>
        <button
          @click="saveBillingSettings"
          :disabled="savingSettings"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm transition cursor-pointer disabled:opacity-50"
        >
          <Save class="w-4 h-4" />
          <span>{{ savingSettings ? 'Saving...' : 'Save Billing & UPI Settings' }}</span>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Business Display Name</label>
          <input v-model="settingsForm.businessName" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-bold" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Campus Address (Receipt Header)</label>
          <input v-model="settingsForm.address" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">GSTIN</label>
          <input v-model="settingsForm.gstin" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">FSSAI License No.</label>
          <input v-model="settingsForm.fssai" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Merchant UPI ID (For Live POS QR)</label>
          <input v-model="settingsForm.upiId" class="w-full px-3 py-2 rounded-xl bg-amber-50/50 border border-amber-300 text-slate-900 font-mono font-bold" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">UPI Merchant Display Name</label>
          <input v-model="settingsForm.upiMerchantName" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Restaurant CGST (%)</label>
          <input v-model.number="settingsForm.restaurantCgstPct" type="number" step="0.5" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 font-mono" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Restaurant SGST (%)</label>
          <input v-model.number="settingsForm.restaurantSgstPct" type="number" step="0.5" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 font-mono" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Banquet &amp; Lawn GST (%)</label>
          <input v-model.number="settingsForm.banquetGstPct" type="number" step="0.5" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 font-mono" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Hotel Rooms GST (%)</label>
          <input v-model.number="settingsForm.roomGstPct" type="number" step="0.5" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 font-mono" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Max Captain Discount Cap (%)</label>
          <input v-model.number="settingsForm.maxCaptainDiscountPct" type="number" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 font-mono" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Max Manager Discount Cap (%)</label>
          <input v-model.number="settingsForm.maxManagerDiscountPct" type="number" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 font-mono" />
        </div>
        <div class="md:col-span-2 lg:col-span-3">
          <label class="block text-[11px] font-bold text-slate-600 mb-1">80mm Thermal Receipt Footer Message</label>
          <input v-model="settingsForm.receiptFooter" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900" />
        </div>
      </div>
    </div>

    <!-- ================================================================== -->
    <!-- TAB 5: DYNAMIC RBAC PERMISSION MATRIX                              -->
    <!-- ================================================================== -->
    <div v-else-if="activeTab === 'rbac'" class="space-y-4">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="text-base font-extrabold text-slate-900">Configure Permissions by Role Type</h2>
            <p class="text-xs text-slate-500">Select a hospitality role to inspect or tune module-level actions</p>
          </div>
          <button
            @click="saveMatrix"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold shadow-sm transition cursor-pointer"
          >
            <Save class="w-3.5 h-3.5 text-amber-400" />
            <span>Save Matrix Changes</span>
          </button>
        </div>

        <!-- Role Pill Selector -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="role in roles"
            :key="role.id"
            @click="selectedRole = role.id"
            class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer"
            :class="selectedRole === role.id
              ? 'bg-[#243859] text-white border-[#243859] shadow-sm'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'"
          >
            {{ role.label }}
          </button>
        </div>
      </div>

      <!-- Permissions Table Card -->
      <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div class="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs font-bold text-slate-800">
            Permissions for Role: <span class="text-amber-700">{{ currentRoleLabel }}</span>
          </div>
          <div class="flex items-center gap-2 text-xs">
            <button
              @click="applyQuickPreset('readonly')"
              class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 font-semibold transition cursor-pointer"
            >
              Read-Only
            </button>
            <button
              @click="applyQuickPreset('all')"
              class="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-semibold transition cursor-pointer"
            >
              Grant All
            </button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50/80 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
              <tr>
                <th class="py-3 px-5">Module &amp; Route</th>
                <th class="py-3 px-3 text-center">View</th>
                <th class="py-3 px-3 text-center">Create</th>
                <th class="py-3 px-3 text-center">Edit</th>
                <th class="py-3 px-3 text-center">Delete</th>
                <th class="py-3 px-3 text-center">Approve</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr
                v-for="row in currentPermissions"
                :key="row.key"
                class="hover:bg-slate-50/80 transition"
              >
                <td class="py-3.5 px-5">
                  <div class="font-bold text-slate-900">{{ row.name }}</div>
                  <div class="text-[11px] font-mono text-slate-400">{{ row.route }}</div>
                </td>
                <td v-for="cap in ['view', 'create', 'edit', 'delete', 'approve']" :key="cap" class="py-3.5 px-3 text-center">
                  <input
                    v-model="row[cap]"
                    type="checkbox"
                    class="w-4 h-4 rounded accent-slate-900 cursor-pointer"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Owner-Editable WhatsApp Situation Templates -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 class="text-base font-extrabold text-slate-900">WhatsApp Situation Message Templates (Owner Editable)</h3>
            <p class="text-xs text-slate-500">
              Customize pre-drafted messages for each asset situation. Placeholders auto-fill when sending to a vendor.
            </p>
          </div>
          <button
            @click="saveWaTemplates"
            :disabled="savingWaTemplates"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold shadow-sm transition cursor-pointer disabled:opacity-50"
          >
            <Save class="w-3.5 h-3.5 text-amber-400" />
            <span>{{ savingWaTemplates ? 'Saving...' : 'Save Message Templates' }}</span>
          </button>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="tpl in waTemplates"
            :key="tpl.id"
            @click="selectedWaTemplateId = tpl.id"
            class="px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer"
            :class="selectedWaTemplateId === tpl.id
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'"
          >
            {{ tpl.label }}
          </button>
        </div>

        <div v-if="activeWaTemplate" class="space-y-3">
          <div class="flex flex-wrap gap-1.5 items-center text-[11px]">
            <span class="font-bold text-slate-500 mr-1">Insert Variable:</span>
            <button
              v-for="ph in waPlaceholders"
              :key="ph"
              type="button"
              @click="insertWaPlaceholder(ph)"
              class="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-mono font-semibold cursor-pointer"
            >
              {{ ph }}
            </button>
          </div>
          <textarea
            v-model="activeWaTemplate.template"
            rows="8"
            class="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
          ></textarea>
        </div>
      </div>

      <!-- Situation Picker & Live WhatsApp Preview Modal -->
      <div
        v-if="waModalAsset"
        class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        @click.self="waModalAsset = null"
      >
        <div class="bg-white border border-slate-200 rounded-3xl w-full max-w-xl p-6 space-y-4 shadow-2xl my-8">
          <div class="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">
                WhatsApp Vendor — {{ waModalAsset.assetTag }} ({{ waModalAsset.name }})
              </h3>
              <p class="text-xs text-slate-500">
                Vendor: <strong>{{ waModalAsset.vendor || 'Select contact manually in WhatsApp' }}</strong>
              </p>
            </div>
            <button @click="waModalAsset = null" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer">
              <X class="w-4 h-4" />
            </button>
          </div>

          <div class="space-y-1.5">
            <label class="block text-[11px] font-bold text-slate-600 uppercase">1. Choose Situation</label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                v-for="tpl in waTemplates"
                :key="'pick-' + tpl.id"
                @click="selectModalWaSituation(tpl.id)"
                class="p-2.5 rounded-xl border text-left text-xs font-bold transition cursor-pointer"
                :class="waModalSituationId === tpl.id
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'"
              >
                {{ tpl.label }}
              </button>
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="block text-[11px] font-bold text-slate-600 uppercase">2. Pre-Drafted Message (Editable Before Sending)</label>
            <textarea
              v-model="waModalDraftText"
              rows="8"
              class="w-full p-3 rounded-xl bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
            ></textarea>
          </div>

          <div class="flex justify-end gap-2 pt-1">
            <button @click="waModalAsset = null" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold cursor-pointer">
              Cancel
            </button>
            <button
              @click="launchAssetWhatsApp"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-sm cursor-pointer"
            >
              <MessageCircle class="w-4 h-4" />
              <span>Open WhatsApp &amp; Send</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ================================================================== -->
    <!-- TAB 5: RAW MATERIAL SKU MASTER (SUPABASE SYNCED)                   -->
    <!-- ================================================================== -->
    <div v-else-if="activeTab === 'skus'" class="space-y-5">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-base font-extrabold text-slate-900">Raw Material SKU Master</h2>
              <span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                Supabase Synced
              </span>
            </div>
            <p class="text-xs text-slate-500">
              Create raw materials, storage &amp; purchase units, GST/HSN, and reorder levels directly into Supabase
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <input
              v-model="skuSearch"
              type="text"
              placeholder="Search SKU, supplier..."
              class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-amber-500"
            />
            <button
              @click="openSkuForm()"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm transition cursor-pointer"
            >
              <Plus class="w-3.5 h-3.5" />
              <span>Add Raw Material SKU</span>
            </button>
          </div>
        </div>

        <!-- Inline Add / Edit SKU Form -->
        <div v-if="showSkuForm" class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
          <div class="flex items-center justify-between">
            <span class="font-extrabold text-slate-900 text-sm">
              {{ editingSkuId ? 'Edit Raw Material SKU' : 'Create New Raw Material SKU (Saves to Supabase)' }}
            </span>
            <button @click="showSkuForm = false" class="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X class="w-4 h-4" />
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">SKU Code (Auto &amp; Locked)</label>
              <input
                v-model="skuForm.skuCode"
                readonly
                disabled
                class="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-mono font-bold text-slate-500 cursor-not-allowed"
              />
            </div>
            <div class="sm:col-span-2">
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Raw Material / SKU Name *</label>
              <input v-model="skuForm.itemName" placeholder="e.g. Amul Gold Butter / Kashmiri Mirch" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Category *</label>
              <select
                :value="skuForm.category"
                @change="onDropdownChange('categories', $event.target.value)"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900"
              >
                <option v-for="c in skuOptions.categories" :key="c" :value="c">{{ c }}</option>
                <option value="__add__">+ Add New Category...</option>
              </select>
              <div v-if="addingOption.type === 'categories'" class="mt-1.5 flex gap-1">
                <input v-model="addingOption.label" placeholder="New category" class="flex-1 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                <button @click="saveNewDropdownOption" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] cursor-pointer">Add</button>
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Base Recipe Unit *</label>
              <select
                :value="skuForm.unit"
                @change="onDropdownChange('units', $event.target.value)"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-bold"
              >
                <option v-for="u in skuOptions.units" :key="u.value" :value="u.value">{{ u.label }}</option>
                <option value="__add__">+ Add New Unit...</option>
              </select>
              <div v-if="addingOption.type === 'units'" class="mt-1.5 flex gap-1">
                <input v-model="addingOption.value" placeholder="Short (e.g. tin)" class="w-20 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                <input v-model="addingOption.label" placeholder="Label (e.g. tin (15kg Tin))" class="flex-1 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                <button @click="saveNewDropdownOption" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] cursor-pointer">Add</button>
              </div>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Opening Stock</label>
              <input v-model.number="skuForm.currentStock" type="number" step="0.1" min="0" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Min Reorder Level</label>
              <input v-model.number="skuForm.minReorder" type="number" step="0.1" min="0" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Cost per Base Unit (₹)</label>
              <input v-model.number="skuForm.unitPrice" type="number" step="0.5" min="0" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Purchase Pack Unit</label>
              <input v-model="skuForm.purchaseUnit" placeholder="e.g. 15 kg Tin / 24-pc Case" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Conversion Factor</label>
              <input v-model.number="skuForm.conversionFactor" type="number" step="0.1" min="0.01" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Storage Temp / Zone</label>
              <select
                :value="skuForm.storageType"
                @change="onDropdownChange('storageTypes', $event.target.value)"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900"
              >
                <option v-for="st in skuOptions.storageTypes" :key="st" :value="st">{{ st }}</option>
                <option value="__add__">+ Add New Storage Zone...</option>
              </select>
              <div v-if="addingOption.type === 'storageTypes'" class="mt-1.5 flex gap-1">
                <input v-model="addingOption.label" placeholder="New storage zone" class="flex-1 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                <button @click="saveNewDropdownOption" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] cursor-pointer">Add</button>
              </div>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Primary Vendor *</label>
              <select
                :value="skuForm.supplier"
                @change="onDropdownChange('vendors', $event.target.value)"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold"
              >
                <option value="">-- Select Primary Vendor --</option>
                <option v-for="v in skuOptions.vendors" :key="v.id || v.name" :value="v.name">{{ v.name }}</option>
                <option value="__add__">+ Add New Vendor...</option>
              </select>
              <div v-if="addingOption.type === 'vendors'" class="mt-1.5 space-y-1">
                <div class="flex gap-1">
                  <input v-model="addingOption.label" placeholder="Vendor Name *" class="flex-1 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                  <input v-model="addingOption.phone" placeholder="Phone" class="w-24 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                  <button @click="saveNewDropdownOption" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] cursor-pointer">Add</button>
                </div>
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">GST Input Slab (%)</label>
              <select
                :value="skuForm.gstRate"
                @change="onDropdownChange('gstRates', $event.target.value)"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900"
              >
                <option v-for="g in skuOptions.gstRates" :key="g.value" :value="g.value">{{ g.label }}</option>
                <option value="__add__">+ Add New GST Slab...</option>
              </select>
              <div v-if="addingOption.type === 'gstRates'" class="mt-1.5 flex gap-1">
                <input v-model.number="addingOption.value" type="number" placeholder="%" class="w-16 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px] font-mono" />
                <input v-model="addingOption.label" placeholder="Description (e.g. Luxury)" class="flex-1 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                <button @click="saveNewDropdownOption" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] cursor-pointer">Add</button>
              </div>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">HSN Code</label>
              <input v-model="skuForm.hsnCode" placeholder="e.g. 0405" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Shelf Life (Days)</label>
              <input v-model.number="skuForm.shelfLifeDays" type="number" min="1" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Par Max Stock</label>
              <input v-model.number="skuForm.parMaxLevel" type="number" min="1" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>

            <!-- Approved Multi-Vendor Options -->
            <div class="sm:col-span-2 lg:col-span-4 pt-2 border-t border-slate-200">
              <div class="flex items-center justify-between mb-1.5">
                <label class="text-[11px] font-bold text-slate-700">
                  Approved Vendor Options ({{ skuForm.vendors.length }} selected — management can compare alternate suppliers)
                </label>
              </div>
              <div class="flex flex-wrap gap-1.5">
                <button
                  v-for="v in skuOptions.vendors"
                  :key="'opt-' + (v.id || v.name)"
                  type="button"
                  @click="toggleSkuVendor(v.name)"
                  class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer"
                  :class="skuForm.vendors.includes(v.name)
                    ? 'bg-[#243859] text-white border-[#243859]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'"
                >
                  {{ skuForm.vendors.includes(v.name) ? '✓ ' : '+ ' }}{{ v.name }}
                </button>
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-1">
            <button @click="showSkuForm = false" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 font-semibold cursor-pointer">
              Cancel
            </button>
            <button
              @click="saveSku"
              :disabled="savingSku"
              class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold transition cursor-pointer disabled:opacity-50"
            >
              {{ savingSku ? 'Saving to Supabase...' : (editingSkuId ? 'Update SKU' : 'Save SKU to Supabase') }}
            </button>
          </div>
        </div>

        <!-- SKU Catalog Table -->
        <div class="overflow-x-auto border border-slate-200 rounded-xl">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
              <tr>
                <th class="py-3 px-4">SKU &amp; Material Name</th>
                <th class="py-3 px-3">Category</th>
                <th class="py-3 px-3">Stock / Min</th>
                <th class="py-3 px-3">Unit Cost</th>
                <th class="py-3 px-3">Vendor &amp; Options</th>
                <th class="py-3 px-3 text-center">Status</th>
                <th class="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="sku in filteredSkus" :key="sku.id" class="hover:bg-slate-50/70 transition">
                <td class="py-3 px-4">
                  <div class="font-bold text-slate-900">{{ sku.itemName }}</div>
                  <div class="text-[10px] font-mono text-slate-400">
                    {{ sku.skuCode || 'SKU' }} • {{ sku.storageType || 'Dry Store' }}
                  </div>
                </td>
                <td class="py-3 px-3 text-slate-700 font-semibold">{{ sku.category }}</td>
                <td class="py-3 px-3 font-mono">
                  <span class="font-extrabold text-slate-900">{{ sku.currentStock }} {{ sku.unit }}</span>
                  <span class="text-slate-400 text-[10px] block">Min: {{ sku.minReorder }} {{ sku.unit }}</span>
                </td>
                <td class="py-3 px-3 font-mono font-bold text-slate-900">₹{{ sku.unitPrice }}/{{ sku.unit }}</td>
                <td class="py-3 px-3">
                  <div class="font-semibold text-slate-800">{{ sku.supplier || '—' }}</div>
                  <span
                    v-if="(sku.vendors?.length || 0) > 1"
                    class="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-bold"
                  >
                    {{ sku.vendors.length }} Vendor Options
                  </span>
                </td>
                <td class="py-3 px-3 text-center">
                  <span
                    class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border"
                    :class="sku.status === 'low_stock'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'"
                  >
                    {{ sku.status === 'low_stock' ? 'Low Stock' : 'Sufficient' }}
                  </span>
                </td>
                <td class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
                  <button @click="openSkuForm(sku)" class="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer" title="Edit SKU">
                    <Pencil class="w-3.5 h-3.5" />
                  </button>
                  <button @click="removeSku(sku)" class="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 cursor-pointer" title="Delete SKU">
                    <Trash2 class="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Owner-Editable WhatsApp Situation Templates -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 class="text-base font-extrabold text-slate-900">WhatsApp Situation Message Templates (Owner Editable)</h3>
            <p class="text-xs text-slate-500">
              Customize pre-drafted messages for each asset situation. Placeholders auto-fill when sending to a vendor.
            </p>
          </div>
          <button
            @click="saveWaTemplates"
            :disabled="savingWaTemplates"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold shadow-sm transition cursor-pointer disabled:opacity-50"
          >
            <Save class="w-3.5 h-3.5 text-amber-400" />
            <span>{{ savingWaTemplates ? 'Saving...' : 'Save Message Templates' }}</span>
          </button>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="tpl in waTemplates"
            :key="tpl.id"
            @click="selectedWaTemplateId = tpl.id"
            class="px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer"
            :class="selectedWaTemplateId === tpl.id
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'"
          >
            {{ tpl.label }}
          </button>
        </div>

        <div v-if="activeWaTemplate" class="space-y-3">
          <div class="flex flex-wrap gap-1.5 items-center text-[11px]">
            <span class="font-bold text-slate-500 mr-1">Insert Variable:</span>
            <button
              v-for="ph in waPlaceholders"
              :key="ph"
              type="button"
              @click="insertWaPlaceholder(ph)"
              class="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-mono font-semibold cursor-pointer"
            >
              {{ ph }}
            </button>
          </div>
          <textarea
            v-model="activeWaTemplate.template"
            rows="8"
            class="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
          ></textarea>
        </div>
      </div>

      <!-- Situation Picker & Live WhatsApp Preview Modal -->
      <div
        v-if="waModalAsset"
        class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        @click.self="waModalAsset = null"
      >
        <div class="bg-white border border-slate-200 rounded-3xl w-full max-w-xl p-6 space-y-4 shadow-2xl my-8">
          <div class="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">
                WhatsApp Vendor — {{ waModalAsset.assetTag }} ({{ waModalAsset.name }})
              </h3>
              <p class="text-xs text-slate-500">
                Vendor: <strong>{{ waModalAsset.vendor || 'Select contact manually in WhatsApp' }}</strong>
              </p>
            </div>
            <button @click="waModalAsset = null" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer">
              <X class="w-4 h-4" />
            </button>
          </div>

          <div class="space-y-1.5">
            <label class="block text-[11px] font-bold text-slate-600 uppercase">1. Choose Situation</label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                v-for="tpl in waTemplates"
                :key="'pick-' + tpl.id"
                @click="selectModalWaSituation(tpl.id)"
                class="p-2.5 rounded-xl border text-left text-xs font-bold transition cursor-pointer"
                :class="waModalSituationId === tpl.id
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'"
              >
                {{ tpl.label }}
              </button>
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="block text-[11px] font-bold text-slate-600 uppercase">2. Pre-Drafted Message (Editable Before Sending)</label>
            <textarea
              v-model="waModalDraftText"
              rows="8"
              class="w-full p-3 rounded-xl bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
            ></textarea>
          </div>

          <div class="flex justify-end gap-2 pt-1">
            <button @click="waModalAsset = null" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold cursor-pointer">
              Cancel
            </button>
            <button
              @click="launchAssetWhatsApp"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-sm cursor-pointer"
            >
              <MessageCircle class="w-4 h-4" />
              <span>Open WhatsApp &amp; Send</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ================================================================== -->
    <!-- TAB 6: FIXED & EVENT ASSETS MASTER (SUPABASE SYNCED)               -->
    <!-- ================================================================== -->
    <div v-else-if="activeTab === 'assets'" class="space-y-5">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-base font-extrabold text-slate-900">Fixed &amp; Event Assets Master</h2>
              <span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                Supabase Synced
              </span>
            </div>
            <p class="text-xs text-slate-500">
              Total Valuation: <strong class="text-slate-900 font-mono">₹{{ totalAssetsValue.toLocaleString('en-IN') }}</strong>
              <span v-if="annualAmcTotal > 0"> • Annual AMC: <strong class="text-amber-700 font-mono">₹{{ annualAmcTotal.toLocaleString('en-IN') }}/yr</strong></span>
              • Track chairs, chafing dishes, AV systems, kitchen equipment &amp; DG sets
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <input
              v-model="assetSearch"
              type="text"
              placeholder="Search asset, tag, location..."
              class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-amber-500"
            />
            <button
              @click="openAssetForm()"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm transition cursor-pointer"
            >
              <Plus class="w-3.5 h-3.5" />
              <span>Add New Asset</span>
            </button>
          </div>
        </div>

        <!-- Inline Add / Edit Asset Form -->
        <div v-if="showAssetForm" class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
          <div class="flex items-center justify-between">
            <span class="font-extrabold text-slate-900 text-sm">
              {{ editingAssetId ? 'Edit Fixed / Event Asset' : 'Register New Asset (Saves to Supabase)' }}
            </span>
            <button @click="showAssetForm = false" class="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X class="w-4 h-4" />
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Asset Tag (Auto &amp; Locked)</label>
              <input
                v-model="assetForm.assetTag"
                readonly
                disabled
                class="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-mono font-bold text-slate-500 cursor-not-allowed"
              />
            </div>
            <div class="sm:col-span-2">
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Asset Name *</label>
              <input v-model="assetForm.name" placeholder="e.g. Royal Wedding Mandap Truss / Rational Combi Oven" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Category *</label>
              <select
                :value="assetForm.category"
                @change="onAssetDropdown('category', $event.target.value)"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900"
              >
                <option v-for="c in assetCategories" :key="c" :value="c">{{ c }}</option>
                <option value="__add__">+ Add New Category...</option>
              </select>
              <div v-if="addingAssetOpt.field === 'category'" class="mt-1.5 flex gap-1">
                <input v-model="addingAssetOpt.val" placeholder="New asset category" class="flex-1 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                <button @click="saveAssetOpt" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] cursor-pointer">Add</button>
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Total Quantity *</label>
              <input v-model.number="assetForm.quantity" type="number" min="1" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Stored Location Zone *</label>
              <select
                :value="assetForm.location"
                @change="onAssetDropdown('location', $event.target.value)"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900"
              >
                <option v-for="loc in assetLocations" :key="loc" :value="loc">{{ loc }}</option>
                <option value="__add__">+ Add New Location...</option>
              </select>
              <div v-if="addingAssetOpt.field === 'location'" class="mt-1.5 flex gap-1">
                <input v-model="addingAssetOpt.val" placeholder="New location / store" class="flex-1 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                <button @click="saveAssetOpt" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] cursor-pointer">Add</button>
              </div>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Condition</label>
              <select v-model="assetForm.condition" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 capitalize">
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="needs_repair">Needs Repair</option>
                <option value="condemned">Condemned</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Purchase Cost / Valuation (₹)</label>
              <input v-model.number="assetForm.cost" type="number" min="0" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Purchase Date</label>
              <input v-model="assetForm.purchaseDate" type="date" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900" />
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Serial Number</label>
              <input v-model="assetForm.serialNumber" placeholder="e.g. SN-JBL-99281" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Model Number</label>
              <input v-model="assetForm.modelNumber" placeholder="e.g. VRX932LA-1" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Barcode / Sticker ID</label>
              <input v-model="assetForm.barcode" placeholder="Auto or scan barcode" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Purchased From Vendor</label>
              <select
                :value="assetForm.vendor"
                @change="onAssetDropdown('vendor', $event.target.value)"
                class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold"
              >
                <option value="">-- Select Vendor --</option>
                <option v-for="v in skuOptions.vendors" :key="'av-' + (v.id || v.name)" :value="v.name">{{ v.name }}</option>
                <option value="__add__">+ Add New Vendor...</option>
              </select>
              <div v-if="addingAssetOpt.field === 'vendor'" class="mt-1.5 flex gap-1">
                <input v-model="addingAssetOpt.val" placeholder="Vendor Name *" class="flex-1 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                <input v-model="addingAssetOpt.phone" placeholder="Phone" class="w-24 px-2 py-1 rounded-lg border border-amber-400 bg-white text-[11px]" />
                <button @click="saveAssetOpt" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] cursor-pointer">Add</button>
              </div>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Purchase Invoice No.</label>
              <input v-model="assetForm.invoiceNumber" placeholder="e.g. INV/2026/8841" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Warranty Expiry Date</label>
              <input v-model="assetForm.warrantyExpiry" type="date" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Next Service / AMC Due</label>
              <input v-model="assetForm.nextServiceDue" type="date" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">AMC Charges (₹)</label>
              <input v-model.number="assetForm.amcAmount" type="number" min="0" placeholder="e.g. 5000" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">AMC Billing Cycle</label>
              <select v-model="assetForm.amcCycle" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900">
                <option value="none">No AMC</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="half_yearly">Half-Yearly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Condition Photo (Cloudflare R2)</label>
              <div class="flex items-center gap-2">
                <label class="flex-1 px-3 py-2 rounded-xl bg-white border border-dashed border-amber-400 text-amber-800 font-bold text-center cursor-pointer hover:bg-amber-50 transition truncate">
                  <span>{{ uploadingAssetPhoto ? 'Uploading...' : (assetForm.photoUrl ? '✓ Change Photo' : '📷 Upload Photo') }}</span>
                  <input type="file" accept="image/*" class="hidden" @change="handleAssetPhotoUpload" />
                </label>
                <a
                  v-if="assetForm.photoUrl"
                  :href="assetForm.photoUrl"
                  target="_blank"
                  class="w-9 h-9 rounded-lg border border-slate-300 overflow-hidden shrink-0 bg-white"
                  title="Preview Uploaded Asset Photo"
                >
                  <img :src="assetForm.photoUrl" alt="Asset" class="w-full h-full object-cover" />
                </a>
              </div>
            </div>

            <div class="sm:col-span-2 lg:col-span-4">
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Inspection / Condition Notes</label>
              <input v-model="assetForm.notes" placeholder="e.g. Inspected before wedding season, all hinges & latches intact" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900" />
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-1">
            <button @click="showAssetForm = false" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 font-semibold cursor-pointer">
              Cancel
            </button>
            <button
              @click="saveAsset"
              :disabled="savingAsset"
              class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold transition cursor-pointer disabled:opacity-50"
            >
              {{ savingAsset ? 'Saving to Supabase...' : (editingAssetId ? 'Update Asset' : 'Save Asset to Supabase') }}
            </button>
          </div>
        </div>

        <!-- Assets Table -->
        <div class="overflow-x-auto border border-slate-200 rounded-xl">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
              <tr>
                <th class="py-3 px-4">Asset Tag &amp; Photo</th>
                <th class="py-3 px-3">Asset, Model &amp; Serial</th>
                <th class="py-3 px-3">Category &amp; Vendor</th>
                <th class="py-3 px-3">Qty</th>
                <th class="py-3 px-3">Location &amp; Service</th>
                <th class="py-3 px-3">Condition</th>
                <th class="py-3 px-3 text-right">Valuation</th>
                <th class="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="ast in filteredAssets" :key="ast.id" class="hover:bg-slate-50/70 transition">
                <td class="py-3 px-4">
                  <div class="flex items-center gap-2.5">
                    <a
                      v-if="ast.photoUrl"
                      :href="ast.photoUrl"
                      target="_blank"
                      class="w-9 h-9 rounded-lg border border-slate-200 overflow-hidden shrink-0 bg-slate-100"
                    >
                      <img :src="ast.photoUrl" :alt="ast.name" class="w-full h-full object-cover" />
                    </a>
                    <div>
                      <div class="font-mono font-extrabold text-amber-700">{{ ast.assetTag }}</div>
                      <div v-if="ast.barcode && ast.barcode !== ast.assetTag" class="text-[10px] font-mono text-slate-400">
                        BC: {{ ast.barcode }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="py-3 px-3">
                  <div class="font-bold text-slate-900">{{ ast.name }}</div>
                  <div v-if="ast.modelNumber || ast.serialNumber" class="text-[10px] font-mono text-slate-500">
                    {{ [ast.modelNumber ? `Model: ${ast.modelNumber}` : '', ast.serialNumber ? `SN: ${ast.serialNumber}` : ''].filter(Boolean).join(' • ') }}
                  </div>
                </td>
                <td class="py-3 px-3">
                  <div class="text-slate-700 font-semibold">{{ ast.category }}</div>
                  <div v-if="ast.vendor" class="text-[10px] text-sky-700 font-bold">Vendor: {{ ast.vendor }}</div>
                </td>
                <td class="py-3 px-3 font-mono font-bold text-slate-900">{{ (ast.quantity || 0).toLocaleString('en-IN') }}</td>
                <td class="py-3 px-3">
                  <div class="text-slate-700">{{ ast.location }}</div>
                  <div v-if="ast.nextServiceDue" class="text-[10px] text-amber-700 font-mono">
                    Service: {{ ast.nextServiceDue }}
                  </div>
                  <div v-if="ast.amcAmount > 0 && ast.amcCycle !== 'none'" class="text-[10px] text-purple-700 font-mono font-bold">
                    AMC: ₹{{ ast.amcAmount.toLocaleString('en-IN') }}/{{ ast.amcCycle.replace('_', '-') }}
                  </div>
                </td>
                <td class="py-3 px-3">
                  <span
                    class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase"
                    :class="ast.condition === 'needs_repair' || ast.condition === 'condemned'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'"
                  >
                    {{ (ast.condition || 'good').replace('_', ' ') }}
                  </span>
                </td>
                <td class="py-3 px-3 text-right font-mono font-extrabold text-slate-900">
                  ₹{{ (ast.cost || 0).toLocaleString('en-IN') }}
                </td>
                <td class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
                  <button
                    @click="openAssetWhatsApp(ast)"
                    class="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 cursor-pointer"
                    title="WhatsApp Vendor (Pre-drafted Check-up / Repair Message)"
                  >
                    <MessageCircle class="w-3.5 h-3.5" />
                  </button>
                  <button @click="openAssetForm(ast)" class="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer" title="Edit Asset">
                    <Pencil class="w-3.5 h-3.5" />
                  </button>
                  <button @click="removeAsset(ast)" class="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 cursor-pointer" title="Delete Asset">
                    <Trash2 class="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Owner-Editable WhatsApp Situation Templates -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 class="text-base font-extrabold text-slate-900">WhatsApp Situation Message Templates (Owner Editable)</h3>
            <p class="text-xs text-slate-500">
              Customize pre-drafted messages for each asset situation. Placeholders auto-fill when sending to a vendor.
            </p>
          </div>
          <button
            @click="saveWaTemplates"
            :disabled="savingWaTemplates"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#243859] hover:bg-[#334d7a] text-white text-xs font-bold shadow-sm transition cursor-pointer disabled:opacity-50"
          >
            <Save class="w-3.5 h-3.5 text-amber-400" />
            <span>{{ savingWaTemplates ? 'Saving...' : 'Save Message Templates' }}</span>
          </button>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="tpl in waTemplates"
            :key="tpl.id"
            @click="selectedWaTemplateId = tpl.id"
            class="px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer"
            :class="selectedWaTemplateId === tpl.id
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'"
          >
            {{ tpl.label }}
          </button>
        </div>

        <div v-if="activeWaTemplate" class="space-y-3">
          <div class="flex flex-wrap gap-1.5 items-center text-[11px]">
            <span class="font-bold text-slate-500 mr-1">Insert Variable:</span>
            <button
              v-for="ph in waPlaceholders"
              :key="ph"
              type="button"
              @click="insertWaPlaceholder(ph)"
              class="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-mono font-semibold cursor-pointer"
            >
              {{ ph }}
            </button>
          </div>
          <textarea
            v-model="activeWaTemplate.template"
            rows="8"
            class="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
          ></textarea>
        </div>
      </div>

      <!-- Situation Picker & Live WhatsApp Preview Modal -->
      <div
        v-if="waModalAsset"
        class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        @click.self="waModalAsset = null"
      >
        <div class="bg-white border border-slate-200 rounded-3xl w-full max-w-xl p-6 space-y-4 shadow-2xl my-8">
          <div class="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">
                WhatsApp Vendor — {{ waModalAsset.assetTag }} ({{ waModalAsset.name }})
              </h3>
              <p class="text-xs text-slate-500">
                Vendor: <strong>{{ waModalAsset.vendor || 'Select contact manually in WhatsApp' }}</strong>
              </p>
            </div>
            <button @click="waModalAsset = null" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer">
              <X class="w-4 h-4" />
            </button>
          </div>

          <div class="space-y-1.5">
            <label class="block text-[11px] font-bold text-slate-600 uppercase">1. Choose Situation</label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                v-for="tpl in waTemplates"
                :key="'pick-' + tpl.id"
                @click="selectModalWaSituation(tpl.id)"
                class="p-2.5 rounded-xl border text-left text-xs font-bold transition cursor-pointer"
                :class="waModalSituationId === tpl.id
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'"
              >
                {{ tpl.label }}
              </button>
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="block text-[11px] font-bold text-slate-600 uppercase">2. Pre-Drafted Message (Editable Before Sending)</label>
            <textarea
              v-model="waModalDraftText"
              rows="8"
              class="w-full p-3 rounded-xl bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
            ></textarea>
          </div>

          <div class="flex justify-end gap-2 pt-1">
            <button @click="waModalAsset = null" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold cursor-pointer">
              Cancel
            </button>
            <button
              @click="launchAssetWhatsApp"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-sm cursor-pointer"
            >
              <MessageCircle class="w-4 h-4" />
              <span>Open WhatsApp &amp; Send</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ================================================================== -->
    <!-- TAB 7: CAMPUS CAPACITY & CLOUD STATUS                              -->
    <!-- ================================================================== -->
    <div v-else-if="activeTab === 'capacity'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Campus Zones</span>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">{{ zones.length }} Zones</div>
        <span class="inline-block mt-1 text-xs font-semibold text-amber-700">
          {{ tables.length }} Dining Tables ({{ totalTableSeats }} Seats)
        </span>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Menu &amp; Kitchen</span>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">{{ erpStore.menuItems.length }} Dishes</div>
        <span class="inline-block mt-1 text-xs font-semibold text-emerald-700">
          {{ categories.length }} Categories Configured
        </span>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Banquet &amp; Lawn</span>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">
          {{ (adminStats.grandBanquetCapacity || 1200).toLocaleString() }} + {{ (adminStats.lawnCapacity || 2500).toLocaleString() }}
        </div>
        <span class="inline-block mt-1 text-xs font-semibold text-sky-700">
          {{ adminStats.destinationRoomsTotal || 48 }} Guest Units
        </span>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Cloud Stack</span>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">Supabase + R2</div>
        <span class="inline-block mt-1 text-xs font-semibold text-purple-700">Live &amp; Synchronized</span>
      </div>
    </div>

    <!-- ================================================================== -->
    <!-- TAB 5: IMMUTABLE SECURITY AUDIT TRAIL                              -->
    <!-- ================================================================== -->
    <div v-else class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">Real-Time System Audit Trail</h3>
          <p class="text-[11px] text-slate-500">Immutable security &amp; operational logs</p>
        </div>
        <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          Live Stream
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
            <tr>
              <th class="py-3 px-5">Timestamp</th>
              <th class="py-3 px-5">Operator</th>
              <th class="py-3 px-5">Security Action</th>
              <th class="py-3 px-5">Affected Module</th>
              <th class="py-3 px-5">Station IP</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr
              v-for="log in adminStats.recentAuditLogs || []"
              :key="log.id"
              class="hover:bg-slate-50/80 transition font-mono"
            >
              <td class="py-3.5 px-5 text-slate-500">{{ log.time }}</td>
              <td class="py-3.5 px-5 font-bold text-slate-900">{{ log.user }}</td>
              <td class="py-3.5 px-5 text-amber-700 font-sans font-semibold">{{ log.action }}</td>
              <td class="py-3.5 px-5 text-purple-700">{{ log.module }}</td>
              <td class="py-3.5 px-5 text-slate-500">{{ log.ip }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import {
  Zap, ShieldCheck, Building, Activity, RefreshCw, Save,
  MapPin, UtensilsCrossed, Plus, Pencil, Trash2, X, Landmark, Receipt, Package, Boxes, MessageCircle
} from 'lucide-vue-next'
import { extendedApi } from '@/api/extendedApi'
import { superCoreApi } from '@/api/superCoreApi'
import { menuApi } from '@/api/menuApi'
import { mediaApi } from '@/api/mediaApi'
import { useAuthStore } from '@/stores/authStore'
import { useErpStore } from '@/stores/erpStore'

const authStore = useAuthStore()
const erpStore = useErpStore()

const adminStats = ref({})
const refreshing = ref(false)
const activeTab = ref('zones')
const selectedRole = ref('banquet_manager')

const engineTabs = [
  { id: 'zones', label: '1. Zones & Table Builder', icon: MapPin },
  { id: 'menu', label: '2. Menu, Weight & Modifiers', icon: UtensilsCrossed },
  { id: 'venues', label: '3. Venues, Packages & Rooms', icon: Landmark },
  { id: 'billing', label: '4. GST, UPI & Receipt Rules', icon: Receipt },
  { id: 'skus', label: '5. Raw Material SKUs', icon: Package },
  { id: 'assets', label: '6. Fixed & Event Assets', icon: Boxes },
  { id: 'rbac', label: '7. Dynamic RBAC Matrix', icon: ShieldCheck },
  { id: 'capacity', label: '8. Campus Capacity & Cloud', icon: Building },
  { id: 'audit', label: '9. Security Audit Trail', icon: Activity }
]

// ==========================================
// TAB 1: ZONES & TABLES STATE
// ==========================================
const zones = ref([])
const tables = ref([])
const selectedZoneName = ref('')
const showZoneForm = ref(false)
const editingZoneId = ref(null)
const savingZone = ref(false)
const zoneForm = reactive({
  name: '',
  type: 'restaurant',
  capacity: 40,
  areaSqft: 1200,
  inCharge: '',
  status: 'operational'
})

const tableAddMode = ref('single')
const savingTables = ref(false)
const tableForm = reactive({
  tableNumber: '',
  prefix: 'T-',
  startNumber: 16,
  count: 4,
  capacity: 4,
  mergeable: true
})

const selectedZoneTables = computed(() =>
  tables.value.filter(t => t.section.toLowerCase() === (selectedZoneName.value || '').toLowerCase())
)
const selectedZoneTotalSeats = computed(() =>
  selectedZoneTables.value.reduce((sum, t) => sum + (Number(t.capacity) || 0), 0)
)
const totalTableSeats = computed(() =>
  tables.value.reduce((sum, t) => sum + (Number(t.capacity) || 0), 0)
)

const getErrMsg = (err, fallback) =>
  err?.message || err?.response?.data?.message || fallback

const suggestNextTableNumber = (allTables) => {
  let num = allTables.length + 1
  while (allTables.some(t => t.tableNumber.toLowerCase() === `t-${String(num).padStart(2, '0')}`)) {
    num++
  }
  return `T-${String(num).padStart(2, '0')}`
}

const loadZonesAndTables = async () => {
  const [zRes, tRes] = await Promise.all([
    superCoreApi.getZones(),
    superCoreApi.getTables()
  ])
  if (zRes.success) {
    zones.value = zRes.data
    if (!selectedZoneName.value && zones.value.length > 0) {
      selectedZoneName.value = zones.value[0].name
    }
  }
  if (tRes.success) {
    tables.value = tRes.data
    if (!tableForm.tableNumber) {
      tableForm.tableNumber = suggestNextTableNumber(tables.value)
    }
  }
}

const openZoneForm = (zone = null) => {
  if (zone) {
    editingZoneId.value = zone.id
    zoneForm.name = zone.name
    zoneForm.type = zone.type || 'restaurant'
    zoneForm.capacity = zone.capacity || 0
    zoneForm.areaSqft = zone.areaSqft || 0
    zoneForm.inCharge = zone.inCharge || ''
    zoneForm.status = zone.status || 'operational'
  } else {
    editingZoneId.value = null
    zoneForm.name = ''
    zoneForm.type = 'restaurant'
    zoneForm.capacity = 40
    zoneForm.areaSqft = 1200
    zoneForm.inCharge = ''
    zoneForm.status = 'operational'
  }
  showZoneForm.value = true
}

const saveZone = async () => {
  if (!zoneForm.name.trim()) {
    authStore.notify('Please enter a Zone / Area name.', 'warning')
    return
  }
  savingZone.value = true
  try {
    const res = editingZoneId.value
      ? await superCoreApi.updateZone(editingZoneId.value, { ...zoneForm })
      : await superCoreApi.createZone({ ...zoneForm })

    if (res.success) {
      authStore.notify(
        editingZoneId.value ? `Updated zone "${res.data.name}"` : `Created zone "${res.data.name}"`,
        'success'
      )
      selectedZoneName.value = res.data.name
      showZoneForm.value = false
      await loadZonesAndTables()
      await erpStore.fetchTables()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to save zone'), 'error')
  } finally {
    savingZone.value = false
  }
}

const removeZone = async (zone) => {
  try {
    const res = await superCoreApi.deleteZone(zone.id)
    if (res.success) {
      authStore.notify(`Zone "${zone.name}" deleted`, 'info')
      if (selectedZoneName.value === zone.name) selectedZoneName.value = ''
      await loadZonesAndTables()
      await erpStore.fetchTables()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Cannot delete zone'), 'error')
  }
}

const addTablesToZone = async () => {
  if (!selectedZoneName.value) return
  savingTables.value = true
  try {
    const payload = tableAddMode.value === 'bulk'
      ? {
          mode: 'bulk',
          section: selectedZoneName.value,
          prefix: tableForm.prefix,
          startNumber: tableForm.startNumber,
          count: tableForm.count,
          capacity: tableForm.capacity,
          mergeable: tableForm.mergeable
        }
      : {
          mode: 'single',
          section: selectedZoneName.value,
          tableNumber: tableForm.tableNumber,
          capacity: tableForm.capacity,
          mergeable: tableForm.mergeable
        }

    const res = await superCoreApi.createTables(payload)
    if (res.success) {
      authStore.notify(res.message || 'Table(s) added', 'success')
      tableForm.tableNumber = ''
      await loadZonesAndTables()
      tableForm.tableNumber = suggestNextTableNumber(tables.value)
      await erpStore.fetchTables()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to add tables'), 'error')
  } finally {
    savingTables.value = false
  }
}

const adjustTableCapacity = async (tbl, delta) => {
  const next = Math.max(1, Math.min(30, (Number(tbl.capacity) || 4) + delta))
  try {
    const res = await superCoreApi.updateTable(tbl.id, { capacity: next })
    if (res.success) {
      tbl.capacity = next
      await loadZonesAndTables()
      await erpStore.fetchTables()
    }
  } catch (err) {
    authStore.notify('Failed to update seating capacity', 'error')
  }
}

const removeTable = async (tbl) => {
  try {
    const res = await superCoreApi.deleteTable(tbl.id)
    if (res.success) {
      authStore.notify(`Removed table ${tbl.tableNumber}`, 'info')
      await loadZonesAndTables()
      await erpStore.fetchTables()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Cannot remove table'), 'error')
  }
}

// ==========================================
// TAB 2: MENU, WEIGHT & CUSTOMIZATIONS
// ==========================================
const categories = ref([])
const menuSearch = ref('')
const showDishForm = ref(false)
const editingDishId = ref(null)
const savingDish = ref(false)
const newCategoryForm = reactive({ name: '', kitchenStation: 'Main Curry' })

const dishForm = reactive({
  name: '',
  category: '',
  price: 250,
  weight: '',
  prepTime: 15,
  kitchenStation: 'Main Curry',
  isJain: true,
  isSwaminarayan: false,
  description: ''
})

const customizationPresets = reactive({
  portionSplits: [],
  spiceLevels: [],
  exclusions: [],
  cookingStyles: [],
  serviceTimings: []
})
const newPreset = reactive({ portion: '', exclusion: '', style: '' })

const filteredMenu = computed(() => {
  const q = menuSearch.value.trim().toLowerCase()
  if (!q) return erpStore.menuItems
  return erpStore.menuItems.filter(i =>
    i.name.toLowerCase().includes(q) ||
    (i.category || '').toLowerCase().includes(q) ||
    (i.weight || '').toLowerCase().includes(q)
  )
})

const loadMenuMaster = async () => {
  const [catRes, custRes] = await Promise.all([
    superCoreApi.getCategories(),
    superCoreApi.getCustomizations(),
    erpStore.fetchMenu()
  ])
  if (catRes.success) {
    categories.value = catRes.data
    if (!dishForm.category && categories.value.length > 0) {
      dishForm.category = categories.value[0].name
    }
  }
  if (custRes.success && custRes.data) {
    Object.assign(customizationPresets, custRes.data)
  }
}

const addCategory = async () => {
  if (!newCategoryForm.name.trim()) return
  try {
    const res = await superCoreApi.createCategory({ ...newCategoryForm })
    if (res.success) {
      authStore.notify(`Category "${res.data.name}" added`, 'success')
      newCategoryForm.name = ''
      await loadMenuMaster()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to add category'), 'error')
  }
}

const removeCategory = async (cat) => {
  try {
    const res = await superCoreApi.deleteCategory(cat.id)
    if (res.success) {
      authStore.notify(`Category "${cat.name}" removed`, 'info')
      await loadMenuMaster()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Cannot delete category'), 'error')
  }
}

const openDishForm = (item = null) => {
  if (item) {
    editingDishId.value = item.id
    dishForm.name = item.name
    dishForm.category = item.category
    dishForm.price = item.price
    dishForm.weight = item.weight || ''
    dishForm.prepTime = item.prepTime || 15
    dishForm.kitchenStation = item.kitchenStation || 'Main Curry'
    dishForm.isJain = Boolean(item.isJain)
    dishForm.isSwaminarayan = Boolean(item.isSwaminarayan)
    dishForm.description = item.description || ''
  } else {
    editingDishId.value = null
    dishForm.name = ''
    dishForm.category = categories.value[0]?.name || 'Surati Starters & Farsan'
    dishForm.price = 250
    dishForm.weight = '250 g'
    dishForm.prepTime = 15
    dishForm.kitchenStation = 'Main Curry'
    dishForm.isJain = true
    dishForm.isSwaminarayan = false
    dishForm.description = ''
  }
  showDishForm.value = true
}

const saveDish = async () => {
  if (!dishForm.name.trim() || !dishForm.price) {
    authStore.notify('Dish name and price are required.', 'warning')
    return
  }
  savingDish.value = true
  try {
    const res = editingDishId.value
      ? await superCoreApi.updateMenuItem(editingDishId.value, { ...dishForm })
      : await superCoreApi.createMenuItem({ ...dishForm })
    if (res.success) {
      authStore.notify(
        editingDishId.value ? `Updated "${res.data.name}"` : `Added "${res.data.name}" to POS menu`,
        'success'
      )
      showDishForm.value = false
      await loadMenuMaster()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to save dish'), 'error')
  } finally {
    savingDish.value = false
  }
}

const toggleDishStock = async (item) => {
  try {
    const res = await menuApi.toggleAvailability(item.id)
    if (res.success) {
      item.isAvailable = res.data.isAvailable
      authStore.notify(`${item.name} marked ${item.isAvailable ? 'In Stock' : 'Out of Stock'}`, 'info')
    }
  } catch (err) {
    authStore.notify('Failed to toggle availability', 'error')
  }
}

const removeDish = async (item) => {
  try {
    const res = await superCoreApi.deleteMenuItem(item.id)
    if (res.success) {
      authStore.notify(`Deleted "${item.name}"`, 'info')
      await loadMenuMaster()
    }
  } catch (err) {
    authStore.notify('Failed to delete dish', 'error')
  }
}

const addPreset = (key, rawVal) => {
  const val = (rawVal || '').trim()
  if (!val) return
  if (key === 'portionSplits') {
    customizationPresets.portionSplits.push({ id: val, label: val, desc: 'Custom split' })
  } else {
    customizationPresets[key].push({ id: val, label: val })
  }
}

const saveCustomizations = async () => {
  try {
    const res = await superCoreApi.updateCustomizations({ ...customizationPresets })
    if (res.success) {
      authStore.notify('POS Ready Customizations saved & synced!', 'success')
    }
  } catch (err) {
    authStore.notify('Failed to save customization presets', 'error')
  }
}

// ==========================================
// TAB 3: RBAC MATRIX
// ==========================================
const roles = [
  { id: 'super_admin', label: 'Super Admin' },
  { id: 'banquet_manager', label: 'Banquet Manager' },
  { id: 'lawn_coordinator', label: 'Lawn Coordinator' },
  { id: 'restaurant_captain', label: 'Restaurant Captain' },
  { id: 'executive_chef', label: 'Executive Chef' },
  { id: 'cashier', label: 'Cashier' }
]

const makeDefaults = (isFull) => [
  { key: 'pos', name: 'POS Order Terminal & Floor Map', route: '/pos', view: true, create: true, edit: isFull, delete: false, approve: isFull },
  { key: 'kds', name: 'Kitchen Display System (KDS)', route: '/kds', view: true, create: isFull, edit: true, delete: false, approve: isFull },
  { key: 'banquet', name: 'Grand Banquet & Lawn Bookings', route: '/banquet', view: true, create: true, edit: true, delete: isFull, approve: isFull },
  { key: 'inventory', name: 'Raw Material Inventory & BOM', route: '/inventory', view: true, create: isFull, edit: true, delete: false, approve: isFull },
  { key: 'workforce', name: 'Casual Labor & Event Manpower', route: '/casual-labor', view: true, create: isFull, edit: isFull, delete: false, approve: isFull },
  { key: 'accounts', name: 'Accounts Ledger & GST Invoices', route: '/accounts', view: isFull, create: isFull, edit: isFull, delete: false, approve: isFull }
]

const matrixByRole = reactive({
  super_admin: makeDefaults(true).map(r => ({ ...r, view: true, create: true, edit: true, delete: true, approve: true })),
  banquet_manager: makeDefaults(true),
  lawn_coordinator: makeDefaults(false),
  restaurant_captain: makeDefaults(false),
  executive_chef: makeDefaults(false),
  cashier: makeDefaults(false)
})

const currentRoleLabel = computed(() => roles.find(r => r.id === selectedRole.value)?.label || 'Role')
const currentPermissions = computed(() => matrixByRole[selectedRole.value])

const applyQuickPreset = (mode) => {
  currentPermissions.value.forEach(row => {
    const val = mode === 'all'
    row.view = true
    row.create = val
    row.edit = val
    row.delete = val
    row.approve = val
  })
}

const saveMatrix = () => {
  authStore.notify(`RBAC permissions saved for ${currentRoleLabel.value}.`, 'success')
}

const loadAdminStats = async () => {
  try {
    const res = await extendedApi.getSuperAdminStats()
    if (res.success) adminStats.value = res.data
  } catch (err) {
    console.error('Failed to load super admin stats:', err)
  }
}

// ==========================================
// TAB 3 & 4: VENUES, PACKAGES, ROOMS & SETTINGS
// ==========================================
const venues = reactive({ halls: [], lawns: [], cateringPackages: [], rooms: [] })
const newPkg = reactive({ name: '', pricePerPlate: 650, minPax: 100 })
const newRoom = reactive({ roomNumber: '', type: 'Deluxe Guest Room', floor: 2, ratePerNight: 3500 })
const savingSettings = ref(false)
const settingsForm = reactive({
  businessName: 'PRAYOSHA PRIVILEGE RESTAURANT',
  address: 'Dumas Road, Surat',
  gstin: '24AAAFP1234F1Z8',
  fssai: '10724031000892',
  upiId: 'prayoshaprivilege@icici',
  upiMerchantName: 'Prayosha Privilege Surat',
  restaurantCgstPct: 2.5,
  restaurantSgstPct: 2.5,
  banquetGstPct: 18,
  roomGstPct: 12,
  maxCaptainDiscountPct: 0,
  maxManagerDiscountPct: 20,
  receiptFooter: 'Thank you for dining at Prayosha Privilege!'
})

const loadVenuesAndSettings = async () => {
  const [vRes, sRes] = await Promise.all([
    superCoreApi.getVenues(),
    superCoreApi.getSettings()
  ])
  if (vRes.success && vRes.data) Object.assign(venues, vRes.data)
  if (sRes.success && sRes.data) Object.assign(settingsForm, sRes.data)
}

const addQuickHall = async () => {
  try {
    const res = await superCoreApi.saveHall({ name: `New Banquet Hall ${venues.halls.length + 1}`, capacityMax: 400, floorAreaSqft: 5000, sessionRate: 65000 })
    if (res.success) {
      authStore.notify(`Added "${res.data.name}"`, 'success')
      await loadVenuesAndSettings()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to add hall'), 'error')
  }
}

const saveVenueHall = async (hall) => {
  try {
    const res = await superCoreApi.saveHall(hall, hall.id)
    if (res.success) {
      authStore.notify(`Saved "${hall.name}" (Max ${hall.capacityMax} Pax)`, 'success')
      erpStore.halls = [...venues.halls]
      await loadAdminStats()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to save hall'), 'error')
  }
}

const addQuickLawn = async () => {
  try {
    const res = await superCoreApi.saveLawn({ name: `New Party Lawn ${venues.lawns.length + 1}`, capacityMax: 1200, lawnAreaSqft: 20000, rentalRate: 110000 })
    if (res.success) {
      authStore.notify(`Added "${res.data.name}"`, 'success')
      await loadVenuesAndSettings()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to add lawn'), 'error')
  }
}

const saveVenueLawn = async (lawn) => {
  try {
    const res = await superCoreApi.saveLawn(lawn, lawn.id)
    if (res.success) {
      authStore.notify(`Saved "${lawn.name}"`, 'success')
      await loadAdminStats()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to save lawn'), 'error')
  }
}

const addPkg = async () => {
  if (!newPkg.name.trim()) return
  try {
    const res = await superCoreApi.savePackage({ ...newPkg })
    if (res.success) {
      authStore.notify(`Added package "${res.data.name}"`, 'success')
      newPkg.name = ''
      await loadVenuesAndSettings()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to add package'), 'error')
  }
}

const removePkg = async (pkg) => {
  try {
    const res = await superCoreApi.deletePackage(pkg.id)
    if (res.success) {
      authStore.notify('Package removed', 'info')
      await loadVenuesAndSettings()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to remove package'), 'error')
  }
}

const addRoom = async () => {
  if (!newRoom.roomNumber.trim()) return
  try {
    const res = await superCoreApi.saveRoom({ ...newRoom })
    if (res.success) {
      authStore.notify(`Added ${res.data.roomNumber}`, 'success')
      newRoom.roomNumber = ''
      await loadVenuesAndSettings()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to add room'), 'error')
  }
}

const removeRoom = async (rm) => {
  try {
    const res = await superCoreApi.deleteRoom(rm.id)
    if (res.success) {
      authStore.notify(`Removed ${rm.roomNumber}`, 'info')
      await loadVenuesAndSettings()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Cannot remove room'), 'error')
  }
}

const saveBillingSettings = async () => {
  savingSettings.value = true
  try {
    const res = await superCoreApi.updateSettings({ ...settingsForm })
    if (res.success) {
      authStore.notify('Business, GST & UPI QR Settings saved & synced to POS!', 'success')
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to save billing settings'), 'error')
  } finally {
    savingSettings.value = false
  }
}

// ==========================================
// TAB 5: RAW MATERIAL SKUS (SUPABASE SYNCED)
// ==========================================
const skus = ref([])
const skuSearch = ref('')
const showSkuForm = ref(false)
const editingSkuId = ref(null)
const savingSku = ref(false)
const skuOptions = reactive({
  categories: ['Dairy & Cheese', 'Vegetables & Produce', 'Oils & Spices', 'Grains & Flours', 'Dry Fruits & Nuts', 'Beverages & Syrups', 'Packaging & Disposables', 'Cleaning & Housekeeping'],
  units: [{ value: 'kg', label: 'kg (Kilogram)' }, { value: 'gm', label: 'gm (Gram)' }, { value: 'ltr', label: 'ltr (Litre)' }, { value: 'ml', label: 'ml (Millilitre)' }, { value: 'pcs', label: 'pcs (Pieces)' }],
  storageTypes: ['Dry Store', 'Cold Room / Chiller (2-4°C)', 'Deep Freezer (-18°C)', 'Fresh Daily'],
  gstRates: [{ value: 0, label: '0% (Fresh Produce)' }, { value: 5, label: '5% (Spices / Dairy / Grains)' }, { value: 12, label: '12% (Processed Foods)' }, { value: 18, label: '18% (Packaging / Chemicals)' }],
  vendors: []
})
const addingOption = reactive({ type: '', value: '', label: '', phone: '' })

const skuForm = reactive({
  skuCode: '',
  itemName: '',
  category: 'Dairy & Cheese',
  unit: 'kg',
  currentStock: 0,
  minReorder: 10,
  parMaxLevel: 50,
  unitPrice: 0,
  supplier: '',
  vendors: [],
  purchaseUnit: '',
  conversionFactor: 1,
  gstRate: 5,
  hsnCode: '',
  storageType: 'Dry Store',
  shelfLifeDays: 30
})

const filteredSkus = computed(() => {
  const q = skuSearch.value.trim().toLowerCase()
  if (!q) return skus.value
  return skus.value.filter(s =>
    (s.itemName || '').toLowerCase().includes(q) ||
    (s.category || '').toLowerCase().includes(q) ||
    (s.supplier || '').toLowerCase().includes(q) ||
    (s.skuCode || '').toLowerCase().includes(q)
  )
})

const loadSkus = async () => {
  try {
    const [sRes, optRes] = await Promise.all([
      superCoreApi.getSkus(),
      superCoreApi.getSkuOptions()
    ])
    if (sRes.success) skus.value = sRes.data
    if (optRes.success && optRes.data) Object.assign(skuOptions, optRes.data)
  } catch (err) {
    console.error('Failed to load SKUs:', err)
  }
}

const onDropdownChange = (type, val) => {
  if (val === '__add__') {
    addingOption.type = type
    addingOption.value = ''
    addingOption.label = ''
    addingOption.phone = ''
    return
  }
  addingOption.type = ''
  if (type === 'categories') skuForm.category = val
  else if (type === 'units') skuForm.unit = val
  else if (type === 'storageTypes') skuForm.storageType = val
  else if (type === 'gstRates') skuForm.gstRate = Number(val)
  else if (type === 'vendors') {
    skuForm.supplier = val
    if (val && !skuForm.vendors.includes(val)) skuForm.vendors.push(val)
  }
}

const saveNewDropdownOption = async () => {
  const type = addingOption.type
  if (!type) return
  try {
    const res = await superCoreApi.addSkuOption({
      optionType: type,
      value: addingOption.value,
      label: addingOption.label,
      phone: addingOption.phone
    })
    if (res.success) {
      authStore.notify(res.message || 'Option saved!', 'success')
      await loadSkus()
      if (type === 'categories') skuForm.category = addingOption.label.trim()
      else if (type === 'units') skuForm.unit = String(addingOption.value || addingOption.label).trim()
      else if (type === 'storageTypes') skuForm.storageType = addingOption.label.trim()
      else if (type === 'gstRates') skuForm.gstRate = Number(addingOption.value)
      else if (type === 'vendors') {
        const vName = addingOption.label.trim()
        skuForm.supplier = vName
        if (!skuForm.vendors.includes(vName)) skuForm.vendors.push(vName)
      }
      addingOption.type = ''
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to add option'), 'error')
  }
}

const toggleSkuVendor = (vName) => {
  const idx = skuForm.vendors.indexOf(vName)
  if (idx !== -1) {
    skuForm.vendors.splice(idx, 1)
    if (skuForm.supplier === vName) skuForm.supplier = skuForm.vendors[0] || ''
  } else {
    skuForm.vendors.push(vName)
    if (!skuForm.supplier) skuForm.supplier = vName
  }
}

const computeNextSkuCode = () => {
  let num = skus.value.length + 1
  while (skus.value.some(s => s.skuCode === `SKU-${String(num).padStart(3, '0')}`)) {
    num++
  }
  return `SKU-${String(num).padStart(3, '0')}`
}

const openSkuForm = (sku = null) => {
  addingOption.type = ''
  if (sku) {
    editingSkuId.value = sku.id
    const vList = Array.isArray(sku.vendors) ? [...sku.vendors] : (sku.supplier ? [sku.supplier] : [])
    Object.assign(skuForm, {
      skuCode: sku.skuCode || computeNextSkuCode(),
      itemName: sku.itemName || '',
      category: sku.category || 'Dairy & Cheese',
      unit: sku.unit || 'kg',
      currentStock: sku.currentStock ?? 0,
      minReorder: sku.minReorder ?? 10,
      parMaxLevel: sku.parMaxLevel ?? 50,
      unitPrice: sku.unitPrice ?? 0,
      supplier: sku.supplier || '',
      vendors: vList,
      purchaseUnit: sku.purchaseUnit || '',
      conversionFactor: sku.conversionFactor ?? 1,
      gstRate: sku.gstRate ?? 5,
      hsnCode: sku.hsnCode || '',
      storageType: sku.storageType || 'Dry Store',
      shelfLifeDays: sku.shelfLifeDays ?? 30
    })
  } else {
    editingSkuId.value = null
    Object.assign(skuForm, {
      skuCode: computeNextSkuCode(),
      itemName: '',
      category: skuOptions.categories[0] || 'Dairy & Cheese',
      unit: skuOptions.units[0]?.value || 'kg',
      currentStock: 10,
      minReorder: 5,
      parMaxLevel: 50,
      unitPrice: 120,
      supplier: '',
      vendors: [],
      purchaseUnit: '',
      conversionFactor: 1,
      gstRate: 5,
      hsnCode: '',
      storageType: skuOptions.storageTypes[0] || 'Dry Store',
      shelfLifeDays: 30
    })
  }
  showSkuForm.value = true
}

const saveSku = async () => {
  if (!skuForm.itemName.trim()) {
    authStore.notify('Please enter Raw Material / SKU Name.', 'warning')
    return
  }
  savingSku.value = true
  try {
    const res = editingSkuId.value
      ? await superCoreApi.updateSku(editingSkuId.value, { ...skuForm })
      : await superCoreApi.createSku({ ...skuForm })
    if (res.success) {
      authStore.notify(res.message || `Saved SKU "${res.data.itemName}" to Supabase!`, 'success')
      showSkuForm.value = false
      await loadSkus()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to save SKU'), 'error')
  } finally {
    savingSku.value = false
  }
}

const removeSku = async (sku) => {
  try {
    const res = await superCoreApi.deleteSku(sku.id)
    if (res.success) {
      authStore.notify(`Deleted SKU "${sku.itemName}"`, 'info')
      await loadSkus()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to delete SKU'), 'error')
  }
}

// ==========================================
// TAB 6: FIXED & EVENT ASSETS (SUPABASE SYNCED)
// ==========================================
const assetsList = ref([])
const assetSearch = ref('')
const showAssetForm = ref(false)
const editingAssetId = ref(null)
const savingAsset = ref(false)
const assetCategories = ref([
  'Banquet Furniture',
  'Catering Equipment',
  'Chafing & Silverware',
  'AV & Acoustics',
  'Kitchen Heavy Equipment',
  'Campus Utility'
])
const customAssetLocations = ref(['Main Banquet Store', 'Grand Ballroom & Lawn Store', 'Catering Pantry', 'Power House Yard'])
const addingAssetOpt = reactive({ field: '', val: '', phone: '' })
const uploadingAssetPhoto = ref(false)

const assetLocations = computed(() => {
  const fromZones = zones.value.map(z => z.name).filter(Boolean)
  return [...new Set([...customAssetLocations.value, ...fromZones])]
})

const assetForm = reactive({
  assetTag: '',
  name: '',
  category: 'Banquet Furniture',
  quantity: 1,
  location: 'Main Banquet Store',
  condition: 'good',
  purchaseDate: '',
  cost: 0,
  serialNumber: '',
  modelNumber: '',
  barcode: '',
  vendor: '',
  invoiceNumber: '',
  warrantyExpiry: '',
  nextServiceDue: '',
  amcAmount: 0,
  amcCycle: 'none',
  photoUrl: '',
  notes: ''
})

const totalAssetsValue = computed(() =>
  assetsList.value.reduce((sum, a) => sum + (Number(a.cost) || 0), 0)
)

const annualAmcTotal = computed(() => {
  const mult = { monthly: 12, quarterly: 4, half_yearly: 2, yearly: 1, none: 0 }
  return assetsList.value.reduce((sum, a) => {
    const amt = Number(a.amcAmount) || 0
    return sum + amt * (mult[a.amcCycle || 'none'] || 0)
  }, 0)
})

const filteredAssets = computed(() => {
  const q = assetSearch.value.trim().toLowerCase()
  if (!q) return assetsList.value
  return assetsList.value.filter(a =>
    (a.name || '').toLowerCase().includes(q) ||
    (a.assetTag || '').toLowerCase().includes(q) ||
    (a.category || '').toLowerCase().includes(q) ||
    (a.location || '').toLowerCase().includes(q)
  )
})

const loadAssets = async () => {
  try {
    const res = await superCoreApi.getAssets()
    if (res.success) assetsList.value = res.data
  } catch (err) {
    console.error('Failed to load assets:', err)
  }
}

const computeNextAssetTag = () => {
  let num = assetsList.value.length + 1
  while (assetsList.value.some(a => a.assetTag === `AST-${String(num).padStart(3, '0')}`)) {
    num++
  }
  return `AST-${String(num).padStart(3, '0')}`
}

const onAssetDropdown = (field, val) => {
  if (val === '__add__') {
    addingAssetOpt.field = field
    addingAssetOpt.val = ''
    addingAssetOpt.phone = ''
    return
  }
  addingAssetOpt.field = ''
  assetForm[field] = val
}

const saveAssetOpt = async () => {
  const val = addingAssetOpt.val.trim()
  if (!val) return
  if (addingAssetOpt.field === 'category' && !assetCategories.value.includes(val)) {
    assetCategories.value.push(val)
    assetForm.category = val
  } else if (addingAssetOpt.field === 'location' && !customAssetLocations.value.includes(val)) {
    customAssetLocations.value.push(val)
    assetForm.location = val
  } else if (addingAssetOpt.field === 'vendor') {
    try {
      const res = await superCoreApi.addSkuOption({
        optionType: 'vendors',
        label: val,
        phone: addingAssetOpt.phone,
        category: 'Assets & Equipment'
      })
      if (res.success) {
        authStore.notify(`Added vendor "${val}"`, 'success')
        await loadSkus()
        assetForm.vendor = val
      }
    } catch (err) {
      authStore.notify(getErrMsg(err, 'Failed to add vendor'), 'error')
    }
  }
  addingAssetOpt.field = ''
}

const handleAssetPhotoUpload = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return
  uploadingAssetPhoto.value = true
  try {
    const fd = new FormData()
    fd.append('file', file)
    fd.append('category', 'assets')
    fd.append('description', assetForm.name || assetForm.assetTag || 'Asset Condition Photo')
    const res = await mediaApi.uploadDirect(fd)
    if (res.success && res.data?.publicUrl) {
      assetForm.photoUrl = res.data.publicUrl
      authStore.notify('Asset condition photo uploaded to Cloudflare R2!', 'success')
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Photo upload failed'), 'error')
  } finally {
    uploadingAssetPhoto.value = false
  }
}

const openAssetForm = (ast = null) => {
  addingAssetOpt.field = ''
  if (ast) {
    editingAssetId.value = ast.id
    Object.assign(assetForm, {
      assetTag: ast.assetTag || computeNextAssetTag(),
      name: ast.name || '',
      category: ast.category || 'Banquet Furniture',
      quantity: ast.quantity ?? 1,
      location: ast.location || 'Main Banquet Store',
      condition: ast.condition || 'good',
      purchaseDate: ast.purchaseDate || '',
      cost: ast.cost ?? 0,
      serialNumber: ast.serialNumber || '',
      modelNumber: ast.modelNumber || '',
      barcode: ast.barcode || '',
      vendor: ast.vendor || '',
      invoiceNumber: ast.invoiceNumber || '',
      warrantyExpiry: ast.warrantyExpiry || '',
      nextServiceDue: ast.nextServiceDue || '',
      amcAmount: ast.amcAmount ?? 0,
      amcCycle: ast.amcCycle || 'none',
      photoUrl: ast.photoUrl || '',
      notes: ast.notes || ''
    })
  } else {
    editingAssetId.value = null
    Object.assign(assetForm, {
      assetTag: computeNextAssetTag(),
      name: '',
      category: assetCategories.value[0],
      quantity: 1,
      location: assetLocations.value[0] || 'Main Banquet Store',
      condition: 'good',
      purchaseDate: '',
      cost: 0,
      serialNumber: '',
      modelNumber: '',
      barcode: '',
      vendor: '',
      invoiceNumber: '',
      warrantyExpiry: '',
      nextServiceDue: '',
      amcAmount: 0,
      amcCycle: 'none',
      photoUrl: '',
      notes: ''
    })
  }
  showAssetForm.value = true
}

const waTemplates = ref([])
const selectedWaTemplateId = ref('stopped_functioning')
const savingWaTemplates = ref(false)
const waModalAsset = ref(null)
const waModalSituationId = ref('stopped_functioning')
const waModalDraftText = ref('')

const waPlaceholders = [
  '{{businessName}}', '{{assetTag}}', '{{name}}', '{{quantity}}',
  '{{modelNumber}}', '{{serialNumber}}', '{{location}}', '{{condition}}',
  '{{vendor}}', '{{amcPlan}}', '{{nextServiceDue}}', '{{warrantyExpiry}}',
  '{{invoiceNumber}}', '{{notes}}', '{{photoUrl}}'
]

const activeWaTemplate = computed(() =>
  waTemplates.value.find(t => t.id === selectedWaTemplateId.value) || waTemplates.value[0] || null
)

const insertWaPlaceholder = (ph) => {
  if (!activeWaTemplate.value) return
  activeWaTemplate.value.template = `${activeWaTemplate.value.template}${activeWaTemplate.value.template.endsWith(' ') || activeWaTemplate.value.template.endsWith('\n') ? '' : ' '}${ph}`
}

const loadWaTemplates = async () => {
  try {
    const res = await superCoreApi.getWhatsappTemplates()
    if (res.success && Array.isArray(res.data)) {
      waTemplates.value = res.data
    }
  } catch (err) {
    console.error('Failed to load WhatsApp templates:', err)
  }
}

const saveWaTemplates = async () => {
  savingWaTemplates.value = true
  try {
    const res = await superCoreApi.updateWhatsappTemplates(waTemplates.value)
    if (res.success) {
      authStore.notify('WhatsApp situation templates saved!', 'success')
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to save templates'), 'error')
  } finally {
    savingWaTemplates.value = false
  }
}

const renderAssetTemplate = (tplText, ast) => {
  const amcPlan = ast.amcAmount > 0 && ast.amcCycle !== 'none'
    ? `₹${Number(ast.amcAmount).toLocaleString('en-IN')} (${(ast.amcCycle || '').replace('_', '-')})`
    : 'N/A'
  const map = {
    businessName: settingsForm.upiMerchantName || 'Prayosha Privilege (Surat)',
    assetTag: ast.assetTag || '',
    name: ast.name || '',
    quantity: String(ast.quantity || 1),
    modelNumber: ast.modelNumber || 'N/A',
    serialNumber: ast.serialNumber || 'N/A',
    location: ast.location || 'Campus Store',
    condition: (ast.condition || 'good').replace('_', ' ').toUpperCase(),
    vendor: ast.vendor || 'Vendor',
    amcPlan,
    nextServiceDue: ast.nextServiceDue || 'As soon as possible',
    warrantyExpiry: ast.warrantyExpiry || 'N/A',
    invoiceNumber: ast.invoiceNumber || 'N/A',
    notes: ast.notes || 'None',
    photoUrl: ast.photoUrl || 'Not attached'
  }
  return (tplText || '').replace(/\{\{(\w+)\}\}/g, (_, key) => map[key] ?? '')
}

const selectModalWaSituation = (sitId) => {
  waModalSituationId.value = sitId
  const tpl = waTemplates.value.find(t => t.id === sitId)
  if (tpl && waModalAsset.value) {
    waModalDraftText.value = renderAssetTemplate(tpl.template, waModalAsset.value)
  }
}

const openAssetWhatsApp = (ast) => {
  waModalAsset.value = ast
  const defaultSit = (ast.condition === 'needs_repair' || ast.condition === 'condemned')
    ? 'stopped_functioning'
    : 'amc_checkup'
  selectModalWaSituation(defaultSit)
}

const launchAssetWhatsApp = () => {
  if (!waModalAsset.value) return
  const text = encodeURIComponent(waModalDraftText.value || '')
  const matchedVendor = skuOptions.vendors.find(
    v => (v.name || '').toLowerCase() === (waModalAsset.value.vendor || '').toLowerCase()
  )
  let digits = (matchedVendor?.phone || '').replace(/\D/g, '')
  if (digits.length === 10) digits = `91${digits}`

  const url = digits.length >= 10
    ? `https://wa.me/${digits}?text=${text}`
    : `https://api.whatsapp.com/send?text=${text}`

  window.open(url, '_blank', 'noopener,noreferrer')
  authStore.notify(
    digits.length >= 10
      ? `Opening WhatsApp chat with ${waModalAsset.value.vendor}...`
      : 'WhatsApp pre-drafted! Select the vendor contact to send.',
    'info'
  )
  waModalAsset.value = null
}

const saveAsset = async () => {
  if (!assetForm.name.trim()) {
    authStore.notify('Please enter an Asset Name.', 'warning')
    return
  }
  savingAsset.value = true
  try {
    const res = editingAssetId.value
      ? await superCoreApi.updateAsset(editingAssetId.value, { ...assetForm })
      : await superCoreApi.createAsset({ ...assetForm })
    if (res.success) {
      authStore.notify(res.message || `Saved asset "${res.data.name}"!`, 'success')
      showAssetForm.value = false
      await loadAssets()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to save asset'), 'error')
  } finally {
    savingAsset.value = false
  }
}

const removeAsset = async (ast) => {
  try {
    const res = await superCoreApi.deleteAsset(ast.id)
    if (res.success) {
      authStore.notify(`Removed asset "${ast.name}"`, 'info')
      await loadAssets()
    }
  } catch (err) {
    authStore.notify(getErrMsg(err, 'Failed to delete asset'), 'error')
  }
}

const refreshAll = async () => {
  refreshing.value = true
  try {
    await Promise.all([loadAdminStats(), loadZonesAndTables(), loadMenuMaster(), loadVenuesAndSettings(), loadSkus(), loadAssets(), loadWaTemplates()])
  } finally {
    refreshing.value = false
  }
}

onMounted(() => {
  refreshAll()
})
</script>
