# Prayosha Privilege ERP & POS Suite

**Enterprise Resource Planning (ERP), POS & Campus Operations Platform**  
*Location: Dumas Road, Surat, Gujarat, India*

---

## 🌟 Executive Overview

**Prayosha Privilege** is a premier hospitality and destination event complex in Surat featuring:
- **Fine-Dining Restaurant**: AC dining hall, family lounge, and terrace garden.
- **Grand Crystal Ballroom**: Pillar-less indoor luxury banquet hall with central AC and capacity for **up to 1,200 guests**.
- **Prayosha Royal Green Lawn**: 45,000 Sq. Ft. landscaped open party plot for outdoor weddings & sangeet gatherings of **up to 2,500 guests**.
- **Destination Wedding Hotel Rooms (Phase 2)**: Dedicated accommodations including bridal suites, family suites, and guest rooms for destination wedding celebrations.
- **Central Mega-Kitchen**: High-volume production kitchen serving both the restaurant and banquet catering lines.

---

## 🏛️ Complete 23 Modules Breakdown

| # | Module Name | Description & Capabilities |
|---|---|---|
| **1** | **User Management (RBAC)** | Role-Based Access Control for Super Admin, Banquet Manager, Lawn Coordinator, Captain, Cashier, Executive Chef, Storekeeper, and Maintenance. |
| **2** | **Inventory Management** | Real-time stock tracking (dairy, grains, spices, oils, banquet packaging) with automated reorder alerts. |
| **3** | **Recipe Management (BOM)** | Standardized dish recipes, portion costing, kitchen yields, and automatic raw material deduction on KOT order placement. |
| **4** | **Purchase Management** | Vendor management, purchase requisitions, Purchase Orders (PO), Goods Received Notes (GRN), and vendor ledgers. |
| **5** | **Banquet Management** | Grand Banquet Hall (up to 1,200 Pax) reservation calendar, session rates, catering packages (Silver, Gold, Platinum), and contract tracking. |
| **6** | **Banquet Room Management** | Destination wedding guest room inventory, bridal suite allocations, check-in/out status, room service ordering, and housekeeping. |
| **7** | **Customers Waiting Management** | Restaurant walk-in waiting queue, token number generation, SMS/WhatsApp notification when table is ready, and seating dispatch. |
| **8** | **Royalty Program Management** | Customer loyalty tiers (*Silver, Gold, Platinum, VIP Royal*), reward points credit/redemption, and lifetime spend tracking. |
| **9** | **Campus Management** | Multi-facility master mapping of all zones: Restaurant, Grand Banquet, Party Plot Lawn, Rooms Building, Production Kitchen, and Valet Grounds. |
| **10** | **Inquiry Management (CRM)** | Event leads capture, proposed date/pax/budget tracking, site visit scheduler, quotation builder, and conversion tracking. |
| **11** | **Accounts Management** | Income and expense voucher ledger, shift cash drawers, bank deposits, banquet advances, vendor payments, and cashflow reports. |
| **12** | **Maintenance Management** | Preventive maintenance ticketing for HVAC chillers, 250 KVA DG sets, lawn high-mast floodlights, kitchen equipment, and room repairs. |
| **13** | **Open Party Plot Lawn Management** | 45,000 Sq. Ft. outdoor lawn booking, elevated RCC mandap staging, DJ power backup, weather contingencies, and Surat sound curfew management (10:30 PM). |
| **14** | **Menu Management** | Food & beverage catalog with Surat specialties, Gujarati farsan, pure veg indicators, Jain preparation flags, and pricing. |
| **15** | **Waste Management** | Kitchen prep trim audit, banquet leftover tracking, spoilage logs, cost leakage analysis, and organic campus composting. |
| **16** | **Asset Management** | Tracking of fixed and event assets (1,200+ Chiavari chairs, brass/steel chafing dishes, JBL VRX sound systems, silent DG generators). |
| **17** | **POS / Order Taking Management** | Touch & mobile-friendly waiter/captain order taking, table layout map, Kitchen Order Tickets (KOT), Jain customization, and instant billing. |
| **18** | **Super Admin Engine Console** | Master control panel for company-wide settings, module switches, cloud integration health, and real-time immutable security audit trail. |
| **19** | **Temporary / Casual Labor & Event Staff** | Event-based stewards, valet drivers, kitchen helpers, agency contracts, daily wage payouts, and shift muster rolls for 1,200-Pax banquets and lawn events. |
| **20** | **External Vendor & Contractor Management** | Third-party Mandap decorators, line-array DJ setups, florist crews, vehicle staging gate passes, safety checklist clearance, and sound curfew compliance. |
| **21** | **Housekeeping & Linen Laundry Management** | Room cleaning & inspection workflows for bridal suites and guest accommodations, plus tracking 1,200+ chair covers, table skirts, damask napkins, and steam laundry cycles. |
| **22** | **Kitchen Display System (KDS)** | Live touchscreen kitchen order display for Executive Chef and station line cooks (Tandoor, Main Curry, Chaat/Farsan, Beverages) with real-time prep timers and bump bar. |
| **23** | **WhatsApp & SMS Communication Gateway** | Automated dispatch of table ready alerts, banquet booking contracts & advance receipts, room Wi-Fi welcome cards, and digital GST bill links. |

---

## 📁 Directory Structure

```text
Prayosha Privilege/
├── Front-end/                          # Vue 3 + Vite + Tailwind CSS + Pinia
│   ├── src/
│   │   ├── api/                        # REST API clients (Axios)
│   │   ├── components/layout/          # Responsive Sidebar, Topbar, Layout
│   │   ├── router/index.js             # 23-Module Routing configuration
│   │   ├── stores/erpStore.js          # Centralized State Management
│   │   └── views/                      # 23 Full Vue Views for all modules
│   └── package.json
│
└── Back-end/                           # Node.js + Express REST API
    ├── db/
    │   ├── schema.sql                  # Complete Supabase PostgreSQL DDL (23 Modules)
    │   └── seed.sql                    # Surat seed data
    ├── src/
    │   ├── config/                     # Supabase & Cloudflare R2 configurations
    │   ├── controllers/                # Business logic controllers
    │   ├── data/mockDb.js              # Comprehensive 23-module mock database
    │   ├── routes/index.js             # API route definitions
    │   └── server.js                   # Express server entrypoint
    └── package.json
```

---

## 🚀 How to Run the ERP

### 1. Start the Back-end (Port 5000)
```powershell
cd "d:\Prayosha Privilege\Back-end"
npm run dev
```
* **API Health Check**: `http://localhost:5000/api/health`

### 2. Start the Front-end (Port 3000)
```powershell
cd "d:\Prayosha Privilege\Front-end"
npm run dev
```
* **Open in Browser**: `http://localhost:3000`
* Use `/pos` for Captain food ordering, `/kds` for the Kitchen Chef screen, or browse the left sidebar for all 23 modules.

---

## ☁️ Connecting Supabase & Cloudflare R2

When your client provides the account details:
1. **Supabase**: Open SQL Editor in your Supabase project, execute `Back-end/db/schema.sql`, then put your `SUPABASE_URL` and keys in `Back-end/.env`.
2. **Cloudflare R2**: Create your bucket and API token in Cloudflare dashboard, then put your `CLOUDFLARE_R2_ACCOUNT_ID` and keys in `Back-end/.env`.
3. Restart the backend service. The application will detect the keys and connect automatically!
