-- ====================================================================
-- PRAYOSHA PRIVILEGE - RESTAURANT, BANQUET & DESTINATION RESORT ERP
-- Complete 18-Module Database Schema for Supabase (PostgreSQL)
-- Location: Surat, Gujarat, India
-- ====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- MODULE 1: USER MANAGEMENT & ROLE-BASED ACCESS CONTROL (RBAC)
CREATE TYPE user_role AS ENUM (
  'super_admin',
  'banquet_manager',
  'lawn_coordinator',
  'restaurant_captain',
  'cashier',
  'executive_chef',
  'store_manager',
  'accountant',
  'maintenance_lead'
);

CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  auth_user_id UUID UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  phone VARCHAR(20),
  role user_role DEFAULT 'restaurant_captain',
  permissions JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 9: CAMPUS MANAGEMENT (Zones & Layouts)
CREATE TABLE IF NOT EXISTS campus_zones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  zone_name VARCHAR(100) NOT NULL,
  zone_type VARCHAR(50) NOT NULL, -- 'restaurant', 'banquet_hall', 'party_lawn', 'hotel_rooms', 'parking', 'kitchen'
  capacity INT DEFAULT 0,
  area_sqft INT DEFAULT 0,
  description TEXT,
  is_operational BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 17: RESTAURANT & POS MANAGEMENT
CREATE TYPE table_status AS ENUM ('available', 'occupied', 'reserved', 'billed', 'maintenance');

CREATE TABLE IF NOT EXISTS dining_tables (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  table_number VARCHAR(20) NOT NULL UNIQUE,
  section VARCHAR(50) NOT NULL DEFAULT 'AC Dining Hall',
  capacity INT NOT NULL DEFAULT 4,
  status table_status DEFAULT 'available',
  current_order_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS restaurant_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number VARCHAR(30) NOT NULL UNIQUE,
  table_id UUID REFERENCES dining_tables(id) ON DELETE SET NULL,
  order_type VARCHAR(30) DEFAULT 'dine_in',
  pax INT DEFAULT 2,
  captain_name VARCHAR(100),
  status VARCHAR(20) DEFAULT 'active', -- 'active', 'billed', 'settled', 'cancelled'
  subtotal NUMERIC(10, 2) DEFAULT 0.00,
  discount_amount NUMERIC(10, 2) DEFAULT 0.00,
  cgst_amount NUMERIC(10, 2) DEFAULT 0.00,
  sgst_amount NUMERIC(10, 2) DEFAULT 0.00,
  total_amount NUMERIC(10, 2) DEFAULT 0.00,
  payment_mode VARCHAR(30),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES restaurant_orders(id) ON DELETE CASCADE,
  item_name VARCHAR(150) NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  dietary_preference VARCHAR(30) DEFAULT 'regular', -- 'regular', 'jain', 'swaminarayan'
  status VARCHAR(20) DEFAULT 'kot_sent', -- 'kot_sent', 'cooking', 'served'
  kitchen_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 7: CUSTOMERS WAITING MANAGEMENT (Queue & Walk-ins)
CREATE TABLE IF NOT EXISTS customer_waiting_list (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name VARCHAR(150) NOT NULL,
  phone VARCHAR(25) NOT NULL,
  pax INT NOT NULL DEFAULT 2,
  preferred_section VARCHAR(50) DEFAULT 'Any',
  wait_time_minutes INT DEFAULT 15,
  status VARCHAR(20) DEFAULT 'waiting', -- 'waiting', 'notified', 'seated', 'cancelled'
  token_number INT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 5: BANQUET MANAGEMENT (Grand Hall up to 1,200 Pax)
CREATE TABLE IF NOT EXISTS banquet_halls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(150) NOT NULL UNIQUE,
  capacity_min INT NOT NULL DEFAULT 100,
  capacity_max INT NOT NULL DEFAULT 1200,
  floor_area_sqft INT,
  session_rate NUMERIC(10, 2) DEFAULT 0.00,
  description TEXT,
  amenities TEXT[],
  image_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- CATERING PACKAGES & FEAST MENUS
CREATE TABLE IF NOT EXISTS catering_packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  package_name VARCHAR(150) NOT NULL UNIQUE,
  per_plate_price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  description TEXT,
  welcome_drinks_count INT DEFAULT 1,
  starters_count INT DEFAULT 2,
  main_course_count INT DEFAULT 4,
  dessert_count INT DEFAULT 2,
  inclusions JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 13: OPEN PARTY PLOT LAWN MANAGEMENT (Outdoor Events & Sangeet)
CREATE TABLE IF NOT EXISTS party_plot_lawns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(150) NOT NULL, -- e.g., 'Prayosha Royal Green Lawn'
  capacity_min INT NOT NULL DEFAULT 200,
  capacity_max INT NOT NULL DEFAULT 2500,
  lawn_area_sqft INT DEFAULT 45000,
  rental_rate NUMERIC(10, 2) DEFAULT 125000.00,
  has_covered_mandap BOOLEAN DEFAULT TRUE,
  has_dj_power_backup BOOLEAN DEFAULT TRUE,
  sound_curfew_time TIME DEFAULT '22:30:00',
  description TEXT,
  image_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 6: BANQUET ROOM MANAGEMENT (Hotel Rooms for Destination Weddings)
CREATE TABLE IF NOT EXISTS banquet_rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_number VARCHAR(20) NOT NULL UNIQUE,
  room_type VARCHAR(50) NOT NULL, -- 'Bridal Suite', 'Family Suite', 'Deluxe Guest Room', 'Super Deluxe'
  floor_number INT DEFAULT 1,
  price_per_night NUMERIC(10, 2) DEFAULT 3500.00,
  status VARCHAR(20) DEFAULT 'available', -- 'available', 'occupied', 'cleaning', 'maintenance'
  allocated_booking_id UUID,
  amenities TEXT[] DEFAULT ARRAY['AC', 'Smart TV', 'Dressing Mirror', 'Locker', 'Wi-Fi'],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 10: INQUIRY MANAGEMENT (Lead Capture & Follow-ups)
CREATE TABLE IF NOT EXISTS event_inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inquiry_code VARCHAR(30) UNIQUE,
  customer_name VARCHAR(150) NOT NULL,
  phone VARCHAR(25) NOT NULL,
  email VARCHAR(150),
  event_type VARCHAR(100) NOT NULL,
  target_venue VARCHAR(50), -- 'Banquet Hall (1200 Pax)', 'Party Plot Lawn', 'Both'
  proposed_date DATE NOT NULL,
  expected_pax INT DEFAULT 300,
  budget_estimate NUMERIC(10, 2),
  status VARCHAR(30) DEFAULT 'new', -- 'new', 'follow_up', 'site_visit_scheduled', 'quoted', 'converted', 'lost'
  next_follow_up_date DATE,
  assigned_to VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- BANQUET & LAWN BOOKINGS
CREATE TABLE IF NOT EXISTS banquet_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_code VARCHAR(30) NOT NULL UNIQUE,
  venue_type VARCHAR(30) DEFAULT 'banquet_hall', -- 'banquet_hall', 'party_lawn', 'destination_full_campus'
  hall_id UUID REFERENCES banquet_halls(id) ON DELETE SET NULL,
  lawn_id UUID REFERENCES party_plot_lawns(id) ON DELETE SET NULL,
  rooms_allocated INT DEFAULT 0,
  event_type VARCHAR(100) NOT NULL,
  event_date DATE NOT NULL,
  slot VARCHAR(30) DEFAULT 'evening_dinner',
  customer_name VARCHAR(150) NOT NULL,
  customer_phone VARCHAR(25) NOT NULL,
  expected_pax INT NOT NULL DEFAULT 350,
  per_plate_rate NUMERIC(10, 2) DEFAULT 0.00,
  venue_rent NUMERIC(10, 2) DEFAULT 0.00,
  decor_charges NUMERIC(10, 2) DEFAULT 0.00,
  dj_sound_charges NUMERIC(10, 2) DEFAULT 0.00,
  rooms_charges NUMERIC(10, 2) DEFAULT 0.00,
  tax_amount NUMERIC(10, 2) DEFAULT 0.00,
  grand_total NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  advance_received NUMERIC(10, 2) DEFAULT 0.00,
  balance_due NUMERIC(10, 2) DEFAULT 0.00,
  status VARCHAR(30) DEFAULT 'confirmed',
  special_requests TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 14: MENU & CATERING MANAGEMENT
CREATE TABLE IF NOT EXISTS menu_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  category_type VARCHAR(30) DEFAULT 'both',
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS menu_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id UUID REFERENCES menu_categories(id) ON DELETE SET NULL,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  is_jain_available BOOLEAN DEFAULT TRUE,
  is_available BOOLEAN DEFAULT TRUE,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 3: RECIPE MANAGEMENT (Bill of Materials / Ingredients Consumption)
CREATE TABLE IF NOT EXISTS recipes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  menu_item_id UUID REFERENCES menu_items(id) ON DELETE CASCADE,
  dish_name VARCHAR(150) NOT NULL,
  portion_size VARCHAR(50) DEFAULT '1 Portion / Plate',
  prep_time_minutes INT DEFAULT 20,
  yield_pax INT DEFAULT 1,
  instructions TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS recipe_ingredients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
  ingredient_name VARCHAR(150) NOT NULL,
  quantity NUMERIC(10, 3) NOT NULL,
  unit VARCHAR(20) NOT NULL, -- 'kg', 'gm', 'ltr', 'ml', 'pcs'
  cost_per_unit NUMERIC(10, 2) DEFAULT 0.00
);

-- MODULE 2: INVENTORY MANAGEMENT
CREATE TABLE IF NOT EXISTS inventory_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  item_name VARCHAR(150) NOT NULL UNIQUE,
  category VARCHAR(50) NOT NULL,
  unit VARCHAR(20) NOT NULL,
  current_stock NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  min_reorder_level NUMERIC(10, 2) NOT NULL DEFAULT 10.00,
  unit_price NUMERIC(10, 2) DEFAULT 0.00,
  supplier_name VARCHAR(150),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sku_dropdown_options (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  option_type VARCHAR(50) NOT NULL, -- 'categories', 'units', 'storageTypes', 'gstRates'
  option_value VARCHAR(100) NOT NULL,
  option_label VARCHAR(150) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 4: PURCHASE MANAGEMENT & VENDORS
CREATE TABLE IF NOT EXISTS vendors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vendor_name VARCHAR(150) NOT NULL,
  category VARCHAR(50), -- 'Dairy', 'Produce', 'Spices & Grains', 'Decor', 'Sound'
  contact_person VARCHAR(100),
  phone VARCHAR(25) NOT NULL,
  gstin VARCHAR(20),
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS purchase_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  po_number VARCHAR(30) UNIQUE NOT NULL,
  vendor_id UUID REFERENCES vendors(id) ON DELETE SET NULL,
  vendor_name VARCHAR(150) NOT NULL,
  status VARCHAR(30) DEFAULT 'ordered', -- 'draft', 'ordered', 'received', 'paid'
  total_amount NUMERIC(10, 2) DEFAULT 0.00,
  expected_delivery DATE,
  items JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 8: ROYALTY / LOYALTY PROGRAM MANAGEMENT
CREATE TABLE IF NOT EXISTS loyalty_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  member_code VARCHAR(30) UNIQUE NOT NULL, -- 'PP-VIP-101'
  customer_name VARCHAR(150) NOT NULL,
  phone VARCHAR(25) UNIQUE NOT NULL,
  email VARCHAR(150),
  tier VARCHAR(20) DEFAULT 'Silver', -- 'Silver', 'Gold', 'Platinum', 'VIP Royal'
  points_balance INT DEFAULT 0,
  total_spend NUMERIC(12, 2) DEFAULT 0.00,
  member_since DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 11: ACCOUNTS & EXPENSE MANAGEMENT
CREATE TABLE IF NOT EXISTS accounts_ledger (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  voucher_number VARCHAR(50) UNIQUE NOT NULL,
  entry_type VARCHAR(20) NOT NULL, -- 'income', 'expense'
  category VARCHAR(50) NOT NULL, -- 'Dine-In Sales', 'Banquet Advance', 'Vendor Payment', 'Staff Salary', 'Utility Bill'
  reference_id VARCHAR(50),
  amount NUMERIC(12, 2) NOT NULL,
  payment_mode VARCHAR(30) DEFAULT 'bank_transfer',
  narration TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 12: MAINTENANCE MANAGEMENT
CREATE TABLE IF NOT EXISTS maintenance_tickets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ticket_number VARCHAR(30) UNIQUE NOT NULL,
  campus_zone VARCHAR(100) NOT NULL, -- 'Banquet Hall AC', 'Party Lawn Lighting', 'Kitchen DG Generator', 'Room 204'
  issue_title VARCHAR(200) NOT NULL,
  priority VARCHAR(20) DEFAULT 'medium', -- 'low', 'medium', 'high', 'urgent'
  status VARCHAR(20) DEFAULT 'open', -- 'open', 'in_progress', 'resolved'
  assigned_technician VARCHAR(100),
  reported_date DATE DEFAULT CURRENT_DATE,
  resolved_date DATE,
  cost_incurred NUMERIC(10, 2) DEFAULT 0.00,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 15: WASTE MANAGEMENT (Kitchen Prep & Banquet Audits)
CREATE TABLE IF NOT EXISTS waste_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  log_date DATE DEFAULT CURRENT_DATE,
  waste_source VARCHAR(50) NOT NULL, -- 'Restaurant Kitchen', 'Banquet Event Leftover', 'Store Spoilage'
  item_name VARCHAR(150) NOT NULL,
  quantity NUMERIC(10, 2) NOT NULL,
  unit VARCHAR(20) NOT NULL,
  estimated_loss_cost NUMERIC(10, 2) DEFAULT 0.00,
  disposal_method VARCHAR(50) DEFAULT 'Composting / Organic Waste',
  logged_by VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 16: ASSET MANAGEMENT (Fixed & Event Assets)
CREATE TABLE IF NOT EXISTS company_assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  asset_tag VARCHAR(30) UNIQUE NOT NULL, -- 'AST-CHAIR-001', 'AST-CHAFING-01'
  asset_name VARCHAR(150) NOT NULL,
  category VARCHAR(50) NOT NULL, -- 'Banquet Furniture', 'Chafing & Silverware', 'Audio Visual', 'Kitchen Heavy Equipment'
  total_quantity INT NOT NULL DEFAULT 1,
  location_zone VARCHAR(100) DEFAULT 'Main Banquet Store',
  condition VARCHAR(30) DEFAULT 'good', -- 'excellent', 'good', 'needs_repair', 'condemned'
  purchase_date DATE,
  purchase_cost NUMERIC(12, 2) DEFAULT 0.00,
  serial_number VARCHAR(100),
  model_number VARCHAR(100),
  barcode VARCHAR(100),
  vendor_name VARCHAR(150),
  invoice_number VARCHAR(80),
  warranty_expiry DATE,
  next_service_due DATE,
  amc_amount NUMERIC(10, 2) DEFAULT 0.00,
  amc_cycle VARCHAR(30) DEFAULT 'none', -- 'none', 'monthly', 'quarterly', 'half_yearly', 'yearly'
  photo_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 18: SUPER ADMIN ENGINE CONSOLE (System Configs & Audit)
CREATE TABLE IF NOT EXISTS system_audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_name VARCHAR(100) NOT NULL,
  action VARCHAR(100) NOT NULL,
  module_affected VARCHAR(50) NOT NULL,
  details JSONB,
  ip_address VARCHAR(50),
  timestamp TIMESTAMPTZ DEFAULT NOW()
);


-- ====================================================================
-- EXPANDED SUITE: MODULES 19, 20, 21, 22, 23
-- ====================================================================

-- MODULE 19: CASUAL LABOR & EVENT STAFF MANAGEMENT
CREATE TABLE IF NOT EXISTS casual_labor_roster (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_date DATE NOT NULL,
  contractor_agency VARCHAR(150) NOT NULL,
  event_type VARCHAR(100),
  venue_zone VARCHAR(100) NOT NULL, -- 'Grand Ballroom (1200 Pax)', 'Party Plot Lawn', 'Restaurant'
  role_type VARCHAR(50) NOT NULL,   -- 'stewards_waiters', 'valet_drivers', 'kitchen_helpers', 'cleaning_crew'
  headcount_allocated INT NOT NULL,
  rate_per_head NUMERIC(10, 2) NOT NULL,
  shift_timing VARCHAR(50) DEFAULT '05:00 PM - 01:00 AM',
  total_wage_payout NUMERIC(10, 2) NOT NULL,
  payment_status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'approved', 'disbursed'
  supervisor_in_charge VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 20: EXTERNAL VENDOR & CONTRACTOR MANAGEMENT
CREATE TABLE IF NOT EXISTS external_event_vendors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vendor_code VARCHAR(30) UNIQUE NOT NULL,
  vendor_name VARCHAR(150) NOT NULL,
  service_type VARCHAR(100) NOT NULL, -- 'Mandap & Theme Decor', 'DJ & Acoustic Line Array', 'Floral Styling', 'LED Video Wall', 'Fireworks & Pyro'
  contact_person VARCHAR(100) NOT NULL,
  phone VARCHAR(25) NOT NULL,
  gstin VARCHAR(20),
  security_clearance_status VARCHAR(20) DEFAULT 'approved', -- 'pending', 'approved', 'blacklisted'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS vendor_entry_passes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pass_code VARCHAR(30) UNIQUE NOT NULL,
  vendor_id UUID REFERENCES external_event_vendors(id) ON DELETE CASCADE,
  event_date DATE NOT NULL,
  booking_ref VARCHAR(50),
  vehicle_number VARCHAR(30),
  crew_count INT DEFAULT 4,
  entry_time TIMESTAMPTZ,
  clearance_checklist JSONB DEFAULT '{"fire_safety": true, "sound_curfew_acknowledged": true, "power_connected": true}',
  status VARCHAR(20) DEFAULT 'gate_cleared',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 21: HOUSEKEEPING & LINEN/LAUNDRY MANAGEMENT
CREATE TABLE IF NOT EXISTS housekeeping_room_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id UUID REFERENCES banquet_rooms(id) ON DELETE CASCADE,
  room_number VARCHAR(20) NOT NULL,
  attendant_name VARCHAR(100) NOT NULL,
  cleaning_type VARCHAR(50) DEFAULT 'checkout_deep_clean', -- 'daily_refresh', 'checkout_deep_clean', 'turndown'
  status VARCHAR(20) DEFAULT 'completed', -- 'in_progress', 'completed', 'inspected'
  inspected_by VARCHAR(100),
  inspected_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS linen_laundry_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  log_date DATE DEFAULT CURRENT_DATE,
  linen_type VARCHAR(100) NOT NULL, -- 'Chiavari Chair Covers (Gold/White)', 'Round Table Skirting', 'Cloth Napkins (Damask)', 'Chef Aprons'
  total_inventory_count INT NOT NULL,
  sent_to_laundry INT DEFAULT 0,
  received_clean INT DEFAULT 0,
  damaged_discarded INT DEFAULT 0,
  current_clean_in_stock INT NOT NULL,
  laundry_partner VARCHAR(150) DEFAULT 'Surat Commercial Steam Laundry',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 22: KITCHEN DISPLAY SYSTEM (KDS)
CREATE TABLE IF NOT EXISTS kds_tickets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  kot_number VARCHAR(30) UNIQUE NOT NULL,
  order_source VARCHAR(30) DEFAULT 'restaurant', -- 'restaurant', 'banquet_live_counter', 'room_service'
  table_or_room VARCHAR(30) NOT NULL,
  station_code VARCHAR(50) NOT NULL, -- 'tandoor', 'main_curry', 'chaat_farsan', 'bread_roti', 'dessert'
  items JSONB NOT NULL DEFAULT '[]',
  status VARCHAR(20) DEFAULT 'cooking', -- 'queued', 'cooking', 'ready', 'served'
  urgency_level VARCHAR(20) DEFAULT 'normal', -- 'normal', 'priority', 'delayed'
  prep_start_time TIMESTAMPTZ DEFAULT NOW(),
  ready_time TIMESTAMPTZ,
  elapsed_minutes INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MODULE 23: WHATSAPP & SMS COMMUNICATION GATEWAY
CREATE TABLE IF NOT EXISTS communication_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  channel VARCHAR(20) NOT NULL, -- 'whatsapp', 'sms'
  recipient_name VARCHAR(150) NOT NULL,
  recipient_phone VARCHAR(25) NOT NULL,
  message_template VARCHAR(100) NOT NULL, -- 'table_ready_alert', 'banquet_confirmation', 'room_wifi_welcome', 'invoice_pdf_link'
  message_body TEXT NOT NULL,
  delivery_status VARCHAR(20) DEFAULT 'delivered', -- 'queued', 'sent', 'delivered', 'failed'
  sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- ====================================================================
-- PERMISSIONS & API ACCESS GRANTS
-- Enables Supabase Client & Service Role to read/write all tables
-- ====================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
