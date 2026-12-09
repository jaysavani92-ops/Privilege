export const MODULE_GROUPS = [
  {
    id: 'dining-pos',
    column: 'left',
    heading: 'DINING, POS & KITCHEN',
    items: [
      {
        title: 'Executive Overview',
        subtitle: 'Live revenue, campus occupancy & event pulse',
        path: '/',
        icon: 'LayoutDashboard',
        badge: 'CORE',
        tone: 'amber'
      },
      {
        title: 'POS Order Terminal',
        subtitle: 'Touch captain ordering, Jain flags & KOT firing',
        path: '/pos',
        icon: 'Smartphone',
        badge: 'M17',
        tone: 'amber'
      },
      {
        title: 'Kitchen Display (KDS)',
        subtitle: 'Live station prep timers & chef bump screen',
        path: '/kds',
        icon: 'Tv',
        badge: 'M22',
        tone: 'emerald'
      },
      {
        title: 'Floor Table Map',
        subtitle: 'Live AC dining, lounge & terrace table layout',
        path: '/restaurant',
        icon: 'Utensils',
        badge: 'POS',
        tone: 'sky'
      },
      {
        title: 'Customers Waiting Queue',
        subtitle: 'Walk-in token queue & table-ready alerts',
        path: '/waiting-queue',
        icon: 'Users',
        badge: 'M7',
        tone: 'indigo'
      },
      {
        title: 'Menu & Food Catalog',
        subtitle: 'Surat specialties, farsan, Jain & pricing control',
        path: '/menu',
        icon: 'BookOpen',
        badge: 'M14',
        tone: 'amber'
      }
    ]
  },
  {
    id: 'events-rooms',
    column: 'left',
    heading: 'EVENTS, BANQUET & ROOMS',
    items: [
      {
        title: 'Banquet Hall (1,200 Pax)',
        subtitle: 'Grand Crystal Ballroom reservations & contracts',
        path: '/banquet',
        icon: 'CalendarDays',
        badge: 'M5',
        tone: 'amber'
      },
      {
        title: 'Event Slot Calendar',
        subtitle: 'Day/evening session calendar across halls',
        path: '/banquet-calendar',
        icon: 'CalendarRange',
        badge: 'CAL',
        tone: 'sky'
      },
      {
        title: 'Party Plot Lawn (45K Sq.Ft)',
        subtitle: 'Outdoor weddings, mandap & 10:30 PM sound curfew',
        path: '/lawn',
        icon: 'TreePine',
        badge: 'M13',
        tone: 'emerald'
      },
      {
        title: 'Destination Wedding Rooms',
        subtitle: 'Bridal suites, family suites & guest check-ins',
        path: '/rooms',
        icon: 'BedDouble',
        badge: 'M6',
        tone: 'sky'
      },
      {
        title: 'Housekeeping & Linen',
        subtitle: 'Room turnaround, 1,200+ chair covers & steam laundry',
        path: '/housekeeping-linen',
        icon: 'Shirt',
        badge: 'M21',
        tone: 'purple'
      },
      {
        title: 'Campus Zones & Facilities',
        subtitle: 'Master zone capacity, kitchen & valet grounds',
        path: '/campus',
        icon: 'MapPin',
        badge: 'M9',
        tone: 'slate'
      },
      {
        title: 'Inquiries & Leads CRM',
        subtitle: 'Event leads, site visits & package quotations',
        path: '/inquiries',
        icon: 'PhoneCall',
        badge: 'M10',
        tone: 'amber'
      }
    ]
  },
  {
    id: 'kitchen-supply',
    column: 'right',
    heading: 'INVENTORY, KITCHEN & SUPPLY',
    items: [
      {
        title: 'Raw Material Inventory',
        subtitle: 'Dairy, spices, grains & automated reorder alerts',
        path: '/inventory',
        icon: 'Boxes',
        badge: 'M2',
        tone: 'emerald'
      },
      {
        title: 'Recipe Management (BOM)',
        subtitle: 'Standardized recipes, portion costing & yield',
        path: '/recipes',
        icon: 'ChefHat',
        badge: 'M3',
        tone: 'amber'
      },
      {
        title: 'Purchases & PO Orders',
        subtitle: 'Vendor master, purchase orders & GRN receipts',
        path: '/purchases',
        icon: 'ShoppingBag',
        badge: 'M4',
        tone: 'sky'
      },
      {
        title: 'Waste Logs & Audits',
        subtitle: 'Prep trim audit, spoilage logs & cost leakage',
        path: '/waste',
        icon: 'Trash2',
        badge: 'M15',
        tone: 'rose'
      },
      {
        title: 'Fixed & Event Assets',
        subtitle: 'Chiavari chairs, chafing dishes, sound & DG sets',
        path: '/assets',
        icon: 'ShieldAlert',
        badge: 'M16',
        tone: 'indigo'
      },
      {
        title: 'Maintenance Tickets',
        subtitle: 'HVAC chillers, 250 KVA DG sets & room repairs',
        path: '/maintenance',
        icon: 'Wrench',
        badge: 'M12',
        tone: 'amber'
      }
    ]
  },
  {
    id: 'workforce-finance',
    column: 'right',
    heading: 'WORKFORCE, FINANCE & SUPER CORE',
    items: [
      {
        title: 'Casual Labor & Event Staff',
        subtitle: 'Stewards, valet drivers, agency wages & muster rolls',
        path: '/casual-labor',
        icon: 'UserCheck',
        badge: 'M19',
        tone: 'sky'
      },
      {
        title: 'External Vendors & Gate Passes',
        subtitle: 'Decorators, DJ crews, staging passes & compliance',
        path: '/external-vendors',
        icon: 'Truck',
        badge: 'M20',
        tone: 'purple'
      },
      {
        title: 'Accounts & Cash Ledger',
        subtitle: 'Income/expense vouchers, advances & shift cash',
        path: '/accounts',
        icon: 'IndianRupee',
        badge: 'M11',
        tone: 'emerald'
      },
      {
        title: 'GST Billing & Invoices',
        subtitle: 'CGST/SGST tax invoices & banquet receipts',
        path: '/invoices',
        icon: 'Receipt',
        badge: 'GST',
        tone: 'slate'
      },
      {
        title: 'Privilege Royalty Program',
        subtitle: 'Silver, Gold, Platinum & VIP Royal reward points',
        path: '/loyalty',
        icon: 'Crown',
        badge: 'M8',
        tone: 'amber'
      },
      {
        title: 'WhatsApp & SMS Gateway',
        subtitle: 'Automated table alerts, contracts & digital bills',
        path: '/communication-gateway',
        icon: 'MessageSquare',
        badge: 'M23',
        tone: 'emerald'
      },
      {
        title: 'Super Core Engine Console',
        subtitle: 'Dynamic RBAC matrix, limits & security audit log',
        path: '/admin-console',
        icon: 'Zap',
        badge: 'M18',
        tone: 'purple'
      },
      {
        title: 'User Management & Roles',
        subtitle: 'Staff directory, 9 roles & 4-digit Quick-PINs',
        path: '/users',
        icon: 'UserCog',
        badge: 'M1',
        tone: 'indigo'
      },
      {
        title: 'Cloudflare R2 Media Vault',
        subtitle: 'Event photos, banquet floorplans & media assets',
        path: '/media',
        icon: 'Image',
        badge: 'R2',
        tone: 'sky'
      },
      {
        title: 'Cloud & DB Connections',
        subtitle: 'Supabase PostgreSQL & Cloudflare R2 health',
        path: '/settings',
        icon: 'Settings',
        badge: 'SYS',
        tone: 'slate'
      }
    ]
  }
]

export const ALL_MODULES = MODULE_GROUPS.flatMap(g =>
  g.items.map(item => ({ ...item, groupHeading: g.heading }))
)
