<template>
  <aside class="theme-nav-sidebar w-64 border-r flex flex-col shrink-0 select-none">
    <!-- Brand Header -->
    <div class="h-16 px-4 border-b flex items-center justify-between" :style="{ borderColor: 'var(--nav-border)' }">
      <div class="flex items-center space-x-2.5">
        <div
          class="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm shadow-md"
          :style="{
            background: 'var(--accent-gradient)',
            color: 'var(--accent-text)'
          }"
        >
          PP
        </div>
        <div>
          <h1 class="text-xs font-bold tracking-tight leading-tight" :style="{ color: 'var(--nav-text)' }">
            Prayosha Privilege
          </h1>
          <p class="text-[10px] font-semibold" :style="{ color: 'var(--accent-color)' }">Surat ERP • 23 Modules</p>
        </div>
      </div>
      <span
        class="text-[9px] px-1.5 py-0.5 rounded font-mono font-bold"
        :style="{
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          color: 'var(--accent-color)',
          border: '1px solid var(--nav-border)'
        }"
      >23M</span>
    </div>

    <!-- Navigation Scroll Area with 5 Functional Groups -->
    <div class="flex-1 py-3 px-2 overflow-y-auto space-y-4">
      
      <!-- Executive Core -->
      <div>
        <router-link
          to="/"
          class="flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition"
          :class="$route.path === '/' ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30' : 'text-slate-300 hover:bg-slate-900'"
        >
          <LayoutDashboard class="w-4 h-4 shrink-0 text-brand-400" />
          <span>Executive Overview</span>
        </router-link>
      </div>

      <!-- Group 1: Dining & Kitchen (POS, Tables, KDS, Waiting, Menu) -->
      <div class="space-y-1">
        <div class="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          🍽️ Dining & Kitchen (M7, 14, 17, 22)
        </div>
        <router-link
          to="/pos"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/pos' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Smartphone class="w-3.5 h-3.5 shrink-0 text-amber-400" />
          <span>POS Order Terminal</span>
          <span class="ml-auto text-[9px] bg-amber-500/20 text-amber-300 px-1 rounded font-bold">M17</span>
        </router-link>
        <router-link
          to="/kds"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/kds' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Tv class="w-3.5 h-3.5 shrink-0 text-emerald-400" />
          <span>Kitchen Display (KDS)</span>
          <span class="ml-auto text-[9px] bg-emerald-950 text-emerald-400 px-1 rounded">M22</span>
        </router-link>
        <router-link
          to="/restaurant"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/restaurant' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Utensils class="w-3.5 h-3.5 shrink-0" />
          <span>Floor Table Map</span>
        </router-link>
        <router-link
          to="/waiting-queue"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/waiting-queue' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Users class="w-3.5 h-3.5 shrink-0" />
          <span>Customers Waiting Queue</span>
        </router-link>
        <router-link
          to="/menu"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/menu' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <BookOpen class="w-3.5 h-3.5 shrink-0" />
          <span>Menu & Food Catalog</span>
        </router-link>
      </div>

      <!-- Group 2: Banquet, Lawn & Destination Resort -->
      <div class="space-y-1">
        <div class="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          🏛️ Events & Rooms (M5, 6, 9, 10, 13, 21)
        </div>
        <router-link
          to="/banquet"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/banquet' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <CalendarDays class="w-3.5 h-3.5 shrink-0 text-brand-400" />
          <span>Banquet Hall (1,200 Pax)</span>
        </router-link>
        <router-link
          to="/lawn"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/lawn' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <TreePine class="w-3.5 h-3.5 shrink-0 text-emerald-400" />
          <span>Party Plot Lawn (Outdoor)</span>
        </router-link>
        <router-link
          to="/rooms"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/rooms' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <BedDouble class="w-3.5 h-3.5 shrink-0 text-sky-400" />
          <span>Destination Hotel Rooms</span>
        </router-link>
        <router-link
          to="/housekeeping-linen"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/housekeeping-linen' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Shirt class="w-3.5 h-3.5 shrink-0 text-amber-300" />
          <span>Housekeeping & Linen</span>
          <span class="ml-auto text-[9px] bg-slate-800 text-slate-300 px-1 rounded">M21</span>
        </router-link>
        <router-link
          to="/campus"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/campus' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <MapPin class="w-3.5 h-3.5 shrink-0" />
          <span>Campus Zones & Layout</span>
        </router-link>
        <router-link
          to="/inquiries"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/inquiries' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <PhoneCall class="w-3.5 h-3.5 shrink-0 text-amber-400" />
          <span>Inquiries & Leads CRM</span>
        </router-link>
      </div>

      <!-- Group 3: Event Manpower & External Vendors -->
      <div class="space-y-1">
        <div class="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          🤝 Manpower & Vendors (M19, 20)
        </div>
        <router-link
          to="/casual-labor"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/casual-labor' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <UserCheck class="w-3.5 h-3.5 shrink-0 text-sky-400" />
          <span>Casual Labor & Staff</span>
          <span class="ml-auto text-[9px] bg-sky-950 text-sky-300 px-1 rounded">M19</span>
        </router-link>
        <router-link
          to="/external-vendors"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/external-vendors' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Truck class="w-3.5 h-3.5 shrink-0 text-purple-400" />
          <span>Vendors & Gate Passes</span>
          <span class="ml-auto text-[9px] bg-purple-950 text-purple-300 px-1 rounded">M20</span>
        </router-link>
      </div>

      <!-- Group 4: Kitchen Production, Supply & Maintenance -->
      <div class="space-y-1">
        <div class="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          📦 Kitchen & Supply (M2, 3, 4, 12, 15, 16)
        </div>
        <router-link
          to="/recipes"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/recipes' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <ChefHat class="w-3.5 h-3.5 shrink-0" />
          <span>Recipe Management (BOM)</span>
        </router-link>
        <router-link
          to="/inventory"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/inventory' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Boxes class="w-3.5 h-3.5 shrink-0" />
          <span>Raw Material Inventory</span>
        </router-link>
        <router-link
          to="/purchases"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/purchases' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <ShoppingBag class="w-3.5 h-3.5 shrink-0" />
          <span>Purchases & PO Orders</span>
        </router-link>
        <router-link
          to="/waste"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/waste' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Trash2 class="w-3.5 h-3.5 shrink-0 text-rose-400" />
          <span>Waste Logs & Audits</span>
        </router-link>
        <router-link
          to="/assets"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/assets' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <ShieldAlert class="w-3.5 h-3.5 shrink-0" />
          <span>Asset Management</span>
        </router-link>
        <router-link
          to="/maintenance"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/maintenance' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Wrench class="w-3.5 h-3.5 shrink-0 text-amber-400" />
          <span>Maintenance Tickets</span>
        </router-link>
      </div>

      <!-- Group 5: Finance, Loyalty & Messaging -->
      <div class="space-y-1">
        <div class="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          💰 Finance & CRM (M8, 11, 23)
        </div>
        <router-link
          to="/accounts"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/accounts' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <IndianRupee class="w-3.5 h-3.5 shrink-0 text-emerald-400" />
          <span>Accounts & Cash Ledger</span>
        </router-link>
        <router-link
          to="/invoices"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/invoices' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Receipt class="w-3.5 h-3.5 shrink-0" />
          <span>GST Tax Invoices</span>
        </router-link>
        <router-link
          to="/loyalty"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/loyalty' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Crown class="w-3.5 h-3.5 shrink-0 text-amber-400" />
          <span>Privilege Royalty Program</span>
        </router-link>
        <router-link
          to="/communication-gateway"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/communication-gateway' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <MessageSquare class="w-3.5 h-3.5 shrink-0 text-emerald-400" />
          <span>WhatsApp & SMS Gateway</span>
          <span class="ml-auto text-[9px] bg-emerald-950 text-emerald-300 px-1 rounded">M23</span>
        </router-link>
      </div>

      <!-- Group 6: Administration & Cloud -->
      <div class="space-y-1">
        <div class="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          ⚙️ Admin (M1, 18)
        </div>
        <router-link
          to="/admin-console"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/admin-console' ? 'bg-purple-950/60 text-purple-300 border border-purple-800' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Sliders class="w-3.5 h-3.5 shrink-0 text-purple-400" />
          <span>Super Admin Console</span>
          <span class="ml-auto text-[9px] bg-purple-900 text-purple-300 px-1 rounded">M18</span>
        </router-link>
        <router-link
          to="/users"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/users' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <UserCog class="w-3.5 h-3.5 shrink-0" />
          <span>User Management & Roles</span>
        </router-link>
        <router-link
          to="/media"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/media' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Image class="w-3.5 h-3.5 shrink-0 text-sky-400" />
          <span>Cloudflare R2 Media Vault</span>
        </router-link>
        <router-link
          to="/settings"
          class="flex items-center space-x-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="$route.path === '/settings' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'"
        >
          <Settings class="w-3.5 h-3.5 shrink-0 text-emerald-400" />
          <span>Cloud & DB Connections</span>
        </router-link>
      </div>

    </div>

    <!-- Campus Footer -->
    <div class="p-2.5 border-t border-slate-800 bg-slate-900/60 text-[11px] text-slate-400 flex items-center justify-between">
      <span>Campus State:</span>
      <span class="text-emerald-400 font-medium flex items-center gap-1">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        23 Modules Active
      </span>
    </div>
  </aside>
</template>

<script setup>
import {
  LayoutDashboard,
  Smartphone,
  Tv,
  Utensils,
  Users,
  BookOpen,
  CalendarDays,
  TreePine,
  BedDouble,
  Shirt,
  UserCheck,
  Truck,
  MapPin,
  PhoneCall,
  ChefHat,
  Boxes,
  ShoppingBag,
  Trash2,
  IndianRupee,
  Receipt,
  Crown,
  MessageSquare,
  ShieldAlert,
  Wrench,
  Sliders,
  UserCog,
  Image,
  Settings
} from 'lucide-vue-next'
</script>
