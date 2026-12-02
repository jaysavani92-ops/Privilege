<template>
  <div class="space-y-6 max-w-7xl mx-auto">
    <!-- Header with Quick Action Buttons -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div class="flex items-center space-x-2">
          <h2 class="text-xl sm:text-2xl font-bold tracking-tight">Staff & User Management (RBAC)</h2>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-bold">
            Live Supabase Sync
          </span>
        </div>
        <p class="text-xs sm:text-sm text-slate-400 mt-1">
          Role-based permissions & Tablet Quick-PIN for Restaurant, 1,200-Pax Banquet, Lawn, Kitchen & Accounts
        </p>
      </div>

      <!-- Action Buttons -->
      <div class="flex items-center space-x-2 sm:space-x-3">
        <!-- Tablet Quick-PIN Tester Button -->
        <button
          @click="openPinModal = true"
          class="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-bold border transition hover:scale-[1.02] cursor-pointer"
          :style="{
            backgroundColor: 'var(--card-inner-bg)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)'
          }"
          title="Simulate Tablet POS Captain Login"
        >
          <Tablet class="w-4 h-4 text-amber-400" />
          <span class="hidden sm:inline">Tablet Quick-PIN Login</span>
          <span class="sm:hidden">PIN</span>
        </button>

        <!-- Add Staff Button -->
        <button
          @click="openAddModal"
          class="flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold text-slate-950 shadow-md transition hover:scale-[1.02] cursor-pointer"
          :style="{ background: 'var(--accent-gradient)' }"
        >
          <UserPlus class="w-4 h-4" />
          <span>+ Add Staff Member</span>
        </button>
      </div>
    </div>

    <!-- Quick Metrics (Responsive 4-Card Grid) -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <!-- Total Staff -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Staff</span>
          <span class="p-2 rounded-lg bg-blue-500/10 text-blue-400">
            <Users class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-2 flex items-baseline space-x-2">
          <span class="text-2xl sm:text-3xl font-extrabold text-white">{{ users.length }}</span>
          <span class="text-xs text-emerald-400 font-semibold">{{ activeUsersCount }} Active</span>
        </div>
        <p class="text-[11px] text-slate-400 mt-1">Across 9 hospitalities roles</p>
      </div>

      <!-- Tablet Captains -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tablet Captains</span>
          <span class="p-2 rounded-lg bg-amber-500/10 text-amber-400">
            <Tablet class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-2 flex items-baseline space-x-2">
          <span class="text-2xl sm:text-3xl font-extrabold text-white">{{ captainsCount }}</span>
          <span class="text-xs text-amber-400 font-semibold">POS Terminals</span>
        </div>
        <p class="text-[11px] text-slate-400 mt-1">4-digit Quick-PIN enabled</p>
      </div>

      <!-- Event & Banquet Leads -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Banquets & Lawn</span>
          <span class="p-2 rounded-lg bg-purple-500/10 text-purple-400">
            <CalendarDays class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-2 flex items-baseline space-x-2">
          <span class="text-2xl sm:text-3xl font-extrabold text-white">{{ banquetLeadsCount }}</span>
          <span class="text-xs text-purple-400 font-semibold">Coordinators</span>
        </div>
        <p class="text-[11px] text-slate-400 mt-1">1,200 Pax & 45K Sq.Ft</p>
      </div>

      <!-- Kitchen Production -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Kitchen & KDS</span>
          <span class="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <ChefHat class="w-4 h-4" />
          </span>
        </div>
        <div class="mt-2 flex items-baseline space-x-2">
          <span class="text-2xl sm:text-3xl font-extrabold text-white">{{ kitchenLeadsCount }}</span>
          <span class="text-xs text-emerald-400 font-semibold">Chefs & Store</span>
        </div>
        <p class="text-[11px] text-slate-400 mt-1">Live KDS & BOM Recipe</p>
      </div>
    </div>

    <!-- Search, Filter & View Controls -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
      <!-- Search Bar -->
      <div class="relative w-full sm:w-72">
        <Search class="w-4 h-4 absolute left-3 top-2.5 text-slate-400 pointer-events-none" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search staff name, email, phone..."
          class="w-full pl-9 pr-3 py-1.5 rounded-lg text-xs bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none"
        />
      </div>

      <!-- Filters & View Toggles -->
      <div class="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto">
        <!-- Role Filter -->
        <select
          v-model="selectedRoleFilter"
          class="px-2.5 py-1.5 rounded-lg text-xs bg-slate-950 border border-slate-800 text-slate-300 focus:outline-none cursor-pointer"
        >
          <option value="all">All Roles (9 Roles)</option>
          <option value="super_admin">Super Admin</option>
          <option value="banquet_manager">Banquet & Event Manager</option>
          <option value="lawn_coordinator">Party Plot Lawn Coordinator</option>
          <option value="restaurant_captain">Restaurant Captain / Steward</option>
          <option value="cashier">Cashier & Billing Counter</option>
          <option value="executive_chef">Executive Chef & Kitchen</option>
          <option value="store_manager">Store & Inventory Manager</option>
          <option value="accountant">Accountant & Finance</option>
          <option value="maintenance_lead">Campus Maintenance</option>
        </select>

        <!-- Status Filter -->
        <select
          v-model="selectedStatusFilter"
          class="px-2.5 py-1.5 rounded-lg text-xs bg-slate-950 border border-slate-800 text-slate-300 focus:outline-none cursor-pointer"
        >
          <option value="all">All Status</option>
          <option value="active">Active Only</option>
          <option value="inactive">Inactive Only</option>
        </select>

        <!-- View Mode Toggle (Desktop Table vs Touch Cards) -->
        <div class="flex items-center rounded-lg border border-slate-800 p-0.5 bg-slate-950 shrink-0">
          <button
            @click="viewMode = 'table'"
            class="px-2 py-1 rounded text-xs font-semibold transition"
            :class="viewMode === 'table' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'"
            title="Desktop Table View"
          >
            Table
          </button>
          <button
            @click="viewMode = 'cards'"
            class="px-2 py-1 rounded text-xs font-semibold transition"
            :class="viewMode === 'cards' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'"
            title="Touch Cards View (Tablet / Mobile)"
          >
            Cards
          </button>
        </div>
      </div>
    </div>

    <!-- Staff List: TABLE VIEW (Optimized for Desktop & Large Tablets) -->
    <div v-if="viewMode === 'table'" class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/70 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th class="py-3 px-4">Staff Member</th>
              <th class="py-3 px-4">Role & Hospitality Scope</th>
              <th class="py-3 px-4">Assigned Section</th>
              <th class="py-3 px-4">Tablet Quick-PIN</th>
              <th class="py-3 px-4">Permissions Matrix</th>
              <th class="py-3 px-4">Status</th>
              <th class="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="u in filteredUsers"
              :key="u.id"
              class="hover:bg-slate-950/40 transition"
            >
              <!-- Name & Contact -->
              <td class="py-3.5 px-4 font-semibold text-white">
                <div class="flex items-center space-x-2.5">
                  <div
                    class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
                    :style="{
                      backgroundColor: 'var(--card-inner-bg)',
                      borderColor: 'var(--border-subtle)',
                      borderWidth: '1px'
                    }"
                  >
                    {{ getInitials(u.name) }}
                  </div>
                  <div>
                    <p class="font-bold text-white text-xs leading-tight">{{ u.name }}</p>
                    <p class="text-[11px] text-slate-400 font-mono">{{ u.phone || 'No Phone' }}</p>
                    <p class="text-[10px] text-slate-500">{{ u.email }}</p>
                  </div>
                </div>
              </td>

              <!-- Role Badge -->
              <td class="py-3.5 px-4">
                <span
                  class="inline-flex items-center space-x-1 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border"
                  :class="getRoleBadgeClass(u.role)"
                >
                  <span>{{ formatRoleName(u.role) }}</span>
                </span>
              </td>

              <!-- Assigned Campus Section -->
              <td class="py-3.5 px-4">
                <div class="flex items-center space-x-1.5 text-xs text-slate-300">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  <span class="font-medium">{{ u.assignedSection || 'All Zones' }}</span>
                </div>
              </td>

              <!-- Tablet Quick-PIN -->
              <td class="py-3.5 px-4 font-mono">
                <div class="flex items-center space-x-1.5">
                  <span class="text-xs px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-amber-400 font-bold tracking-widest">
                    {{ showPins[u.id] ? (u.pinCode || '----') : '••••' }}
                  </span>
                  <button
                    @click="togglePinVisibility(u.id)"
                    class="p-1 text-slate-500 hover:text-slate-300 transition"
                    title="Toggle PIN Visibility"
                  >
                    <component :is="showPins[u.id] ? EyeOff : Eye" class="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>

              <!-- Permissions Matrix Chips -->
              <td class="py-3.5 px-4">
                <div class="flex flex-wrap gap-1 max-w-xs">
                  <span
                    v-if="u.permissions?.can_take_orders"
                    class="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-semibold"
                  >
                    POS Orders
                  </span>
                  <span
                    v-if="u.permissions?.can_void_kot"
                    class="text-[9px] px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 font-semibold"
                  >
                    Void KOT
                  </span>
                  <span
                    v-if="u.permissions?.can_settle_bills"
                    class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-semibold"
                  >
                    Billing
                  </span>
                  <span
                    v-if="u.permissions?.can_book_banquets"
                    class="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-semibold"
                  >
                    Banquet
                  </span>
                  <span
                    v-if="u.permissions?.can_access_kds"
                    class="text-[9px] px-1.5 py-0.5 rounded bg-teal-500/10 text-teal-300 border border-teal-500/20 font-semibold"
                  >
                    KDS
                  </span>
                  <span
                    v-if="u.permissions?.can_access_inventory"
                    class="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 font-semibold"
                  >
                    Stock
                  </span>
                </div>
              </td>

              <!-- Status -->
              <td class="py-3.5 px-4">
                <button
                  @click="toggleUserStatus(u)"
                  class="inline-flex items-center space-x-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full transition cursor-pointer"
                  :class="u.status === 'active' ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30' : 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30'"
                  :title="'Click to toggle ' + (u.status === 'active' ? 'Inactive' : 'Active')"
                >
                  <span class="w-1.5 h-1.5 rounded-full" :class="u.status === 'active' ? 'bg-emerald-400' : 'bg-rose-400'"></span>
                  <span>{{ u.status }}</span>
                </button>
              </td>

              <!-- Actions -->
              <td class="py-3.5 px-4 text-right">
                <div class="flex items-center justify-end space-x-1.5">
                  <button
                    @click="openEditModal(u)"
                    class="p-1.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:text-white hover:border-slate-500 transition cursor-pointer"
                    title="Edit Staff Member"
                  >
                    <Edit3 class="w-3.5 h-3.5" />
                  </button>
                  <button
                    @click="deactivateUser(u)"
                    class="p-1.5 rounded-lg border border-slate-800 text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                    title="Deactivate Account"
                  >
                    <Trash2 class="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>
            </tr>

            <tr v-if="filteredUsers.length === 0">
              <td colspan="7" class="py-8 text-center text-slate-400">
                <Users class="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p class="font-medium text-xs">No staff members match the selected search or filter.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Staff List: TOUCH CARDS VIEW (Optimized for Tablets & Mobile) -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="u in filteredUsers"
        :key="u.id"
        class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col justify-between space-y-4 hover:border-slate-700 transition shadow-sm"
      >
        <!-- Card Top: Avatar, Name, Role -->
        <div class="flex items-start justify-between">
          <div class="flex items-center space-x-3">
            <div
              class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 border"
              :style="{
                backgroundColor: 'var(--card-inner-bg)',
                borderColor: 'var(--border-subtle)'
              }"
            >
              {{ getInitials(u.name) }}
            </div>
            <div>
              <h3 class="font-bold text-white text-sm leading-tight">{{ u.name }}</h3>
              <p class="text-xs text-slate-400 font-mono">{{ u.phone || 'No Phone' }}</p>
              <span
                class="inline-block mt-1 text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border"
                :class="getRoleBadgeClass(u.role)"
              >
                {{ formatRoleName(u.role) }}
              </span>
            </div>
          </div>

          <!-- Status Pill -->
          <button
            @click="toggleUserStatus(u)"
            class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
            :class="u.status === 'active' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'"
          >
            {{ u.status }}
          </button>
        </div>

        <!-- Section & Quick-PIN Info -->
        <div class="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 space-y-1.5 text-xs">
          <div class="flex items-center justify-between">
            <span class="text-slate-400 text-[11px]">Assigned Section:</span>
            <span class="font-semibold text-white">{{ u.assignedSection || 'All Zones' }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-slate-400 text-[11px]">Tablet POS PIN:</span>
            <div class="flex items-center space-x-1 font-mono">
              <span class="text-amber-400 font-bold tracking-wider">
                {{ showPins[u.id] ? (u.pinCode || '----') : '••••' }}
              </span>
              <button @click="togglePinVisibility(u.id)" class="text-slate-500 hover:text-slate-300">
                <component :is="showPins[u.id] ? EyeOff : Eye" class="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        <!-- Permissions Tags -->
        <div class="flex flex-wrap gap-1">
          <span
            v-if="u.permissions?.can_take_orders"
            class="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-semibold"
          >
            POS Orders
          </span>
          <span
            v-if="u.permissions?.can_settle_bills"
            class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-semibold"
          >
            Billing
          </span>
          <span
            v-if="u.permissions?.can_book_banquets"
            class="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-semibold"
          >
            Banquet
          </span>
          <span
            v-if="u.permissions?.can_access_kds"
            class="text-[9px] px-1.5 py-0.5 rounded bg-teal-500/10 text-teal-300 border border-teal-500/20 font-semibold"
          >
            KDS
          </span>
        </div>

        <!-- Card Footer Actions (Large Touch Buttons for Tablets) -->
        <div class="pt-2 border-t border-slate-800 flex items-center justify-between">
          <button
            @click="openEditModal(u)"
            class="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition"
          >
            <Edit3 class="w-3.5 h-3.5" />
            <span>Edit Profile & PIN</span>
          </button>
          <button
            @click="testCaptainOnTablet(u)"
            class="text-xs text-amber-400 font-semibold hover:underline"
            title="Launch quick tablet test for this user"
          >
            Test on Tablet &rarr;
          </button>
        </div>
      </div>
    </div>

    <!-- ====================================================================
         MODAL 1: ADD / EDIT STAFF MEMBER & RBAC PERMISSIONS
         ==================================================================== -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <div
        class="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        <!-- Modal Header -->
        <div class="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 class="font-bold text-white text-base">
              {{ isEditing ? 'Edit Staff Profile & Permissions' : 'Add New Staff Member' }}
            </h3>
            <p class="text-xs text-slate-400 mt-0.5">
              Assign role, campus section, tablet POS PIN code, and access rights
            </p>
          </div>
          <button @click="showModal = false" class="text-slate-400 hover:text-white transition">
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Modal Body (Scrollable) -->
        <div class="p-6 overflow-y-auto space-y-5 text-xs">
          <!-- Basic Details -->
          <div class="space-y-3">
            <h4 class="text-xs font-bold text-amber-400 uppercase tracking-wider">1. Basic Staff Information</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-400 mb-1 font-semibold">Full Name *</label>
                <input
                  v-model="form.name"
                  type="text"
                  placeholder="e.g. Ramesh Patel"
                  class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none"
                  required
                />
              </div>
              <div>
                <label class="block text-slate-400 mb-1 font-semibold">Email Address *</label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="e.g. captain@prayosha.com"
                  class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none"
                  required
                />
              </div>
              <div>
                <label class="block text-slate-400 mb-1 font-semibold">Phone Number</label>
                <input
                  v-model="form.phone"
                  type="text"
                  placeholder="e.g. +91 98253 44000"
                  class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none"
                />
              </div>
              <div>
                <label class="block text-slate-400 mb-1 font-semibold">Role Selection *</label>
                <select
                  v-model="form.role"
                  @change="handleRoleChange"
                  class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none cursor-pointer"
                >
                  <option v-for="r in roles" :key="r.id" :value="r.id">
                    {{ r.name }}
                  </option>
                </select>
              </div>
            </div>
          </div>

          <!-- Tablet POS & Floor Allocation -->
          <div class="space-y-3 pt-3 border-t border-slate-800">
            <h4 class="text-xs font-bold text-amber-400 uppercase tracking-wider">2. Tablet POS & Floor Allocation</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-400 mb-1 font-semibold">Assigned Floor Section</label>
                <select
                  v-model="form.assignedSection"
                  class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none cursor-pointer"
                >
                  <option value="All Zones">All Campus Zones</option>
                  <option value="AC Dining Hall">AC Dining Hall (Restaurant)</option>
                  <option value="Garden Lawn Patio">Garden Lawn Patio (Outdoor)</option>
                  <option value="Grand Crystal Banquet Hall">Grand Crystal Banquet (1,200 Pax)</option>
                  <option value="The Royal Orchid Hall">The Royal Orchid Hall</option>
                  <option value="Prayosha Royal Green Lawn">Prayosha Royal Green Lawn (45K Sq.Ft)</option>
                  <option value="Central Production Mega-Kitchen">Central Production Mega-Kitchen</option>
                  <option value="Destination Hotel Rooms">Destination Hotel Rooms</option>
                </select>
              </div>

              <!-- Quick-PIN for Tablet -->
              <div>
                <div class="flex items-center justify-between mb-1">
                  <label class="text-slate-400 font-semibold">4-Digit Tablet PIN</label>
                  <button
                    type="button"
                    @click="generateRandomPin"
                    class="text-[10px] text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <RefreshCw class="w-3 h-3" /> Auto Generate
                  </button>
                </div>
                <input
                  v-model="form.pinCode"
                  type="text"
                  maxlength="4"
                  placeholder="e.g. 1234"
                  class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-amber-400 font-mono font-bold tracking-widest text-center focus:outline-none"
                />
              </div>
            </div>
          </div>

          <!-- RBAC Granular Permissions Matrix -->
          <div class="space-y-3 pt-3 border-t border-slate-800">
            <div class="flex items-center justify-between">
              <h4 class="text-xs font-bold text-amber-400 uppercase tracking-wider">3. Access Rights & Permissions Matrix</h4>
              <span class="text-[10px] text-slate-400">Customizable overrides</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label class="flex items-center space-x-2.5 p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer">
                <input v-model="form.permissions.can_take_orders" type="checkbox" class="rounded accent-amber-500 w-4 h-4" />
                <div>
                  <p class="font-semibold text-white">Take POS Orders & Fire KOT</p>
                  <p class="text-[10px] text-slate-400">Table ordering on tablets</p>
                </div>
              </label>

              <label class="flex items-center space-x-2.5 p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer">
                <input v-model="form.permissions.can_void_kot" type="checkbox" class="rounded accent-amber-500 w-4 h-4" />
                <div>
                  <p class="font-semibold text-white">Void / Cancel KOT Tickets</p>
                  <p class="text-[10px] text-slate-400">Cancel ordered items</p>
                </div>
              </label>

              <label class="flex items-center space-x-2.5 p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer">
                <input v-model="form.permissions.can_apply_discounts" type="checkbox" class="rounded accent-amber-500 w-4 h-4" />
                <div>
                  <p class="font-semibold text-white">Apply Custom Bill Discounts</p>
                  <p class="text-[10px] text-slate-400">Special manager discounts</p>
                </div>
              </label>

              <label class="flex items-center space-x-2.5 p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer">
                <input v-model="form.permissions.can_settle_bills" type="checkbox" class="rounded accent-amber-500 w-4 h-4" />
                <div>
                  <p class="font-semibold text-white">Settle Bills & Collect Cash/UPI</p>
                  <p class="text-[10px] text-slate-400">Billing counter access</p>
                </div>
              </label>

              <label class="flex items-center space-x-2.5 p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer">
                <input v-model="form.permissions.can_book_banquets" type="checkbox" class="rounded accent-amber-500 w-4 h-4" />
                <div>
                  <p class="font-semibold text-white">Book Banquets & 45K Lawns</p>
                  <p class="text-[10px] text-slate-400">Grand event reservations</p>
                </div>
              </label>

              <label class="flex items-center space-x-2.5 p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer">
                <input v-model="form.permissions.can_access_inventory" type="checkbox" class="rounded accent-amber-500 w-4 h-4" />
                <div>
                  <p class="font-semibold text-white">Manage Raw Material Stocks</p>
                  <p class="text-[10px] text-slate-400">Stock in/out & PO orders</p>
                </div>
              </label>

              <label class="flex items-center space-x-2.5 p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer">
                <input v-model="form.permissions.can_access_kds" type="checkbox" class="rounded accent-amber-500 w-4 h-4" />
                <div>
                  <p class="font-semibold text-white">Live Kitchen Display (KDS)</p>
                  <p class="text-[10px] text-slate-400">Chef prep timers & screen</p>
                </div>
              </label>

              <label class="flex items-center space-x-2.5 p-2 rounded-lg bg-slate-950 border border-slate-800/80 cursor-pointer">
                <input v-model="form.permissions.can_view_accounts" type="checkbox" class="rounded accent-amber-500 w-4 h-4" />
                <div>
                  <p class="font-semibold text-white">View Accounts & Cash Ledgers</p>
                  <p class="text-[10px] text-slate-400">Financial audits & revenue</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="px-6 py-4 border-t border-slate-800 bg-slate-950 flex items-center justify-end space-x-3">
          <button
            @click="showModal = false"
            class="px-4 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            Cancel
          </button>
          <button
            @click="saveUser"
            :disabled="saving"
            class="px-5 py-2 rounded-lg text-xs font-bold text-slate-950 shadow-md transition disabled:opacity-50"
            :style="{ background: 'var(--accent-gradient)' }"
          >
            <span v-if="saving">Saving to Database...</span>
            <span v-else>{{ isEditing ? 'Update Staff Member' : 'Create Staff Account' }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- ====================================================================
         MODAL 2: TABLET QUICK-PIN SIMULATOR (TOUCH FIRST FOR CAPTAINS)
         ==================================================================== -->
    <div
      v-if="openPinModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div
        class="w-full max-w-sm bg-slate-900 border-2 border-amber-500/40 rounded-3xl shadow-2xl p-6 text-center space-y-5"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <Tablet class="w-5 h-5 text-amber-400" />
            <h3 class="text-sm font-bold text-white tracking-tight">Prayosha Captain Tablet POS</h3>
          </div>
          <button @click="closePinModal" class="text-slate-400 hover:text-white">
            <X class="w-5 h-5" />
          </button>
        </div>

        <p class="text-xs text-slate-400">
          Enter 4-digit Captain Quick-PIN to unlock table ordering terminal:
        </p>

        <!-- 4 PIN Dots -->
        <div class="flex justify-center items-center space-x-4 py-2">
          <div
            v-for="i in 4"
            :key="i"
            class="w-4 h-4 rounded-full border-2 transition-all duration-200"
            :class="enteredPin.length >= i ? 'bg-amber-400 border-amber-400 scale-110 shadow-lg shadow-amber-400/50' : 'border-slate-600 bg-slate-950'"
          ></div>
        </div>

        <!-- Success or Error Feedback Alert -->
        <div
          v-if="pinResult"
          class="p-3 rounded-xl text-xs font-semibold"
          :class="pinResult.success ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'"
        >
          <div v-if="pinResult.success" class="space-y-1">
            <p class="font-bold flex items-center justify-center gap-1.5">
              <CheckCircle2 class="w-4 h-4 text-emerald-400" />
              Captain Authenticated!
            </p>
            <p class="text-[11px] opacity-90">
              Welcome, {{ pinResult.user.name }} ({{ pinResult.user.assignedSection }})
            </p>
            <router-link
              to="/pos"
              class="inline-block mt-2 px-3 py-1 bg-emerald-500 text-slate-950 font-bold rounded-lg text-xs"
            >
              Open POS Terminal &rarr;
            </router-link>
          </div>
          <div v-else class="flex items-center justify-center gap-1.5">
            <AlertCircle class="w-4 h-4 text-rose-400" />
            <span>{{ pinResult.message }}</span>
          </div>
        </div>

        <!-- Touch Numpad (Min 52px Touch Targets for iPad/Tablet) -->
        <div class="grid grid-cols-3 gap-2.5 pt-2">
          <button
            v-for="num in [1, 2, 3, 4, 5, 6, 7, 8, 9]"
            :key="num"
            @click="pressPinKey(num)"
            class="h-14 rounded-2xl bg-slate-950 border border-slate-800 text-white font-bold text-xl hover:bg-slate-800 active:bg-amber-500 active:text-slate-950 transition cursor-pointer select-none"
          >
            {{ num }}
          </button>
          <button
            @click="enteredPin = ''; pinResult = null"
            class="h-14 rounded-2xl bg-slate-950 border border-slate-800 text-rose-400 font-bold text-xs uppercase hover:bg-slate-800 transition cursor-pointer select-none"
          >
            Clear
          </button>
          <button
            @click="pressPinKey(0)"
            class="h-14 rounded-2xl bg-slate-950 border border-slate-800 text-white font-bold text-xl hover:bg-slate-800 active:bg-amber-500 active:text-slate-950 transition cursor-pointer select-none"
          >
            0
          </button>
          <button
            @click="enteredPin = enteredPin.slice(0, -1); pinResult = null"
            class="h-14 rounded-2xl bg-slate-950 border border-slate-800 text-slate-400 font-bold text-xs uppercase hover:bg-slate-800 transition cursor-pointer select-none"
          >
            ⌫
          </button>
        </div>

        <p class="text-[10px] text-slate-500 pt-1">
          💡 Try default PINs: <span class="font-mono text-amber-400">1234</span> (Captain Ramesh) or <span class="font-mono text-amber-400">9999</span> (Admin Devendra)
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  Users,
  UserPlus,
  Tablet,
  CalendarDays,
  ChefHat,
  Search,
  Edit3,
  Trash2,
  X,
  Eye,
  EyeOff,
  RefreshCw,
  CheckCircle2,
  AlertCircle
} from 'lucide-vue-next'
import { userApi } from '@/api/userApi'

const users = ref([])
const roles = ref([])
const searchQuery = ref('')
const selectedRoleFilter = ref('all')
const selectedStatusFilter = ref('all')
const viewMode = ref('table') // 'table' or 'cards'
const showPins = ref({})

// Modals
const showModal = ref(false)
const isEditing = ref(false)
const saving = ref(false)
const currentUserId = ref(null)

// Form State
const form = ref({
  name: '',
  email: '',
  phone: '',
  role: 'restaurant_captain',
  assignedSection: 'AC Dining Hall',
  pinCode: '1234',
  permissions: {
    can_take_orders: true,
    can_void_kot: false,
    can_apply_discounts: false,
    can_settle_bills: false,
    can_book_banquets: false,
    can_access_inventory: false,
    can_access_kds: false,
    can_view_accounts: false
  }
})

// PIN Modal State
const openPinModal = ref(false)
const enteredPin = ref('')
const pinResult = ref(null)

// Computed Metrics
const activeUsersCount = computed(() => users.value.filter(u => u.status === 'active').length)
const captainsCount = computed(() => users.value.filter(u => u.role === 'restaurant_captain').length)
const banquetLeadsCount = computed(() => users.value.filter(u => u.role === 'banquet_manager' || u.role === 'lawn_coordinator').length)
const kitchenLeadsCount = computed(() => users.value.filter(u => u.role === 'executive_chef' || u.role === 'store_manager').length)

// Filtered Users
const filteredUsers = computed(() => {
  return users.value.filter(u => {
    // Search query
    const query = searchQuery.value.toLowerCase()
    const matchesSearch = !query ||
      u.name.toLowerCase().includes(query) ||
      u.email.toLowerCase().includes(query) ||
      (u.phone && u.phone.toLowerCase().includes(query)) ||
      (u.assignedSection && u.assignedSection.toLowerCase().includes(query))

    // Role filter
    const matchesRole = selectedRoleFilter.value === 'all' || u.role === selectedRoleFilter.value

    // Status filter
    const matchesStatus = selectedStatusFilter.value === 'all' || u.status === selectedStatusFilter.value

    return matchesSearch && matchesRole && matchesStatus
  })
})

const loadData = async () => {
  try {
    const [usersRes, rolesRes] = await Promise.all([
      userApi.getUsers(),
      userApi.getRoles()
    ])
    if (usersRes.success) users.value = usersRes.data
    if (rolesRes.success) roles.value = rolesRes.data
  } catch (err) {
    console.error('Failed to load users data:', err)
  }
}

const togglePinVisibility = (id) => {
  showPins.value[id] = !showPins.value[id]
}

const getInitials = (name) => {
  if (!name) return 'PP'
  const parts = name.split(' ')
  return parts.length > 1
    ? (parts[0][0] + parts[1][0]).toUpperCase()
    : parts[0].slice(0, 2).toUpperCase()
}

const formatRoleName = (roleId) => {
  const role = roles.value.find(r => r.id === roleId)
  return role ? role.name : roleId.replace(/_/g, ' ')
}

const getRoleBadgeClass = (roleId) => {
  switch (roleId) {
    case 'super_admin': return 'bg-amber-500/20 text-amber-300 border-amber-500/30'
    case 'banquet_manager': return 'bg-purple-500/20 text-purple-300 border-purple-500/30'
    case 'lawn_coordinator': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
    case 'restaurant_captain': return 'bg-sky-500/20 text-sky-300 border-sky-500/30'
    case 'cashier': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
    case 'executive_chef': return 'bg-rose-500/20 text-rose-300 border-rose-500/30'
    case 'store_manager': return 'bg-blue-500/20 text-blue-300 border-blue-500/30'
    default: return 'bg-slate-800 text-slate-300 border-slate-700'
  }
}

// Open Add Modal
const openAddModal = () => {
  isEditing.value = false
  currentUserId.value = null
  form.value = {
    name: '',
    email: '',
    phone: '',
    role: 'restaurant_captain',
    assignedSection: 'AC Dining Hall',
    pinCode: Math.floor(1000 + Math.random() * 9000).toString(),
    permissions: {
      can_take_orders: true,
      can_void_kot: false,
      can_apply_discounts: false,
      can_settle_bills: false,
      can_book_banquets: false,
      can_access_inventory: false,
      can_access_kds: false,
      can_view_accounts: false
    }
  }
  showModal.value = true
}

// Open Edit Modal
const openEditModal = (user) => {
  isEditing.value = true
  currentUserId.value = user.id
  form.value = {
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    role: user.role,
    assignedSection: user.assignedSection || 'All Zones',
    pinCode: user.pinCode || '1234',
    permissions: {
      can_take_orders: user.permissions?.can_take_orders ?? false,
      can_void_kot: user.permissions?.can_void_kot ?? false,
      can_apply_discounts: user.permissions?.can_apply_discounts ?? false,
      can_settle_bills: user.permissions?.can_settle_bills ?? false,
      can_book_banquets: user.permissions?.can_book_banquets ?? false,
      can_access_inventory: user.permissions?.can_access_inventory ?? false,
      can_access_kds: user.permissions?.can_access_kds ?? false,
      can_view_accounts: user.permissions?.can_view_accounts ?? false
    }
  }
  showModal.value = true
}

const handleRoleChange = () => {
  const role = roles.value.find(r => r.id === form.value.role)
  if (role && role.defaultPermissions) {
    form.value.permissions = {
      ...form.value.permissions,
      ...role.defaultPermissions
    }
  }
}

const generateRandomPin = () => {
  form.value.pinCode = Math.floor(1000 + Math.random() * 9000).toString()
}

// Save User (Create or Update)
const saveUser = async () => {
  if (!form.value.name || !form.value.email) {
    alert('Please provide staff name and email')
    return
  }

  saving.value = true
  try {
    if (isEditing.value && currentUserId.value) {
      const res = await userApi.updateUser(currentUserId.value, form.value)
      if (res.success) {
        const idx = users.value.findIndex(u => u.id === currentUserId.value)
        if (idx !== -1) users.value[idx] = res.data
        showModal.value = false
      }
    } else {
      const res = await userApi.createUser(form.value)
      if (res.success) {
        users.value.unshift(res.data)
        showModal.value = false
      }
    }
  } catch (err) {
    console.error('Failed to save staff member:', err)
    alert(err.response?.data?.message || 'Error saving staff member')
  } finally {
    saving.value = false
  }
}

// Toggle Status
const toggleUserStatus = async (user) => {
  const newStatus = user.status === 'active' ? 'inactive' : 'active'
  try {
    const res = await userApi.updateUser(user.id, { status: newStatus })
    if (res.success) {
      user.status = newStatus
    }
  } catch (err) {
    console.error('Failed to toggle status:', err)
  }
}

const deactivateUser = async (user) => {
  if (!confirm(`Are you sure you want to deactivate ${user.name}'s account?`)) return
  try {
    const res = await userApi.deleteUser(user.id)
    if (res.success) {
      user.status = 'inactive'
    }
  } catch (err) {
    console.error('Failed to deactivate user:', err)
  }
}

// Tablet PIN Simulator Methods
const pressPinKey = async (num) => {
  if (enteredPin.value.length < 4) {
    enteredPin.value += num.toString()
    if (enteredPin.value.length === 4) {
      await verifyEnteredPin()
    }
  }
}

const verifyEnteredPin = async () => {
  try {
    const res = await userApi.verifyPin(enteredPin.value)
    if (res.success) {
      pinResult.value = { success: true, user: res.user }
    } else {
      pinResult.value = { success: false, message: res.message || 'Invalid PIN' }
    }
  } catch (err) {
    pinResult.value = {
      success: false,
      message: err.response?.data?.message || 'Invalid 4-digit PIN code'
    }
  }
}

const testCaptainOnTablet = (user) => {
  enteredPin.value = user.pinCode || '1234'
  openPinModal.value = true
  verifyEnteredPin()
}

const closePinModal = () => {
  openPinModal.value = false
  enteredPin.value = ''
  pinResult.value = null
}

onMounted(() => {
  loadData()
})
</script>
