-- ====================================================================
-- PRAYOSHA PRIVILEGE - SEED DATA & SCHEMA SYNC
-- Restaurant & Banquet ERP Sample Data for Surat Location
-- ====================================================================

-- --------------------------------------------------------------------
-- STEP 0: ENSURE SCHEMA ALIGNMENT & MISSING COLUMNS
-- (Safe to run multiple times - preserves any existing data)
-- --------------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Add missing columns to existing tables if needed
ALTER TABLE IF EXISTS banquet_halls ADD COLUMN IF NOT EXISTS description TEXT;
ALTER TABLE IF EXISTS menu_categories ADD COLUMN IF NOT EXISTS display_order INT DEFAULT 0;

-- Ensure catering_packages table exists
CREATE TABLE IF NOT EXISTS catering_packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  package_name VARCHAR(150) NOT NULL,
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

-- Unique indexes to make seed idempotent (no duplicates on re-runs)
CREATE UNIQUE INDEX IF NOT EXISTS idx_banquet_halls_name ON banquet_halls (name);
CREATE UNIQUE INDEX IF NOT EXISTS idx_catering_packages_name ON catering_packages (package_name);
CREATE UNIQUE INDEX IF NOT EXISTS idx_inventory_items_name ON inventory_items (item_name);

-- Grant full access to Supabase roles
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated, service_role;

-- --------------------------------------------------------------------
-- STEP 1: INSERT BANQUET HALLS
-- --------------------------------------------------------------------
INSERT INTO banquet_halls (name, capacity_min, capacity_max, floor_area_sqft, session_rate, description, amenities, image_url)
VALUES
(
  'The Grand Crystal Ballroom',
  150,
  600,
  7500,
  75000.00,
  'Premier luxury air-conditioned banquet hall with high ceiling, royal crystal chandeliers, stage, and bridal suite. Ideal for weddings and grand receptions.',
  ARRAY['Central AC', 'Grand Stage & Mandap', 'Royal Chandeliers', 'JBL Line-Array Sound', '2 Green Rooms', 'Valet Parking for 200+ cars'],
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80'
),
(
  'The Royal Orchid Banquet',
  75,
  250,
  3500,
  45000.00,
  'Sophisticated banquet space tailored for Ring Ceremonies (Saghai), Sangeet nights, corporate conferences, and family celebrations.',
  ARRAY['Centrally Air Conditioned', 'LED Video Wall', 'Cordless Mics & Stage', 'Buffet Area', 'Separate Handwash Station'],
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80'
),
(
  'Privilege Sky Terrace Lounge',
  50,
  180,
  3000,
  35000.00,
  'Open-to-sky rooftop venue with ambient warm fairy lighting and panoramic views of Surat city skyline. Perfect for cocktail-style mocktail parties, birthdays, and kitty parties.',
  ARRAY['Open Air Garden Setting', 'Gazebo Seating', 'Live Mocktail Bar Counter', 'Acoustic Sound Support', 'Weather Awning'],
  'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80'
)
ON CONFLICT (name) DO NOTHING;

-- --------------------------------------------------------------------
-- STEP 2: INSERT CATERING PACKAGES
-- --------------------------------------------------------------------
INSERT INTO catering_packages (package_name, per_plate_price, description, welcome_drinks_count, starters_count, main_course_count, dessert_count, inclusions)
VALUES
(
  'Silver Thali Experience',
  550.00,
  'Classic authentic Gujarati & North Indian festive spread with traditional sweets and farsan.',
  1, 2, 4, 2,
  '{"welcome_drinks": ["Fresh Mint Mojito", "Aam Panna"], "farsan": ["Surati Khaman", "Corn Methi Tikki"], "mains": ["Paneer Butter Masala", "Undhiyu (Seasonal) / Ringan Bhartu", "Dal Tadka", "Jeera Rice", "Butter Roti / Puri"], "sweets": ["Basundi", "Gulab Jamun"], "accompaniments": ["Papad", "Pickle", "Kachumber Salad", "Chaash"]}'
),
(
  'Royal Gold Banquet Feast',
  750.00,
  'Our most popular wedding and reception menu with 3 live counters, premium paneer dishes, and dual luxury sweets.',
  2, 3, 5, 3,
  '{"welcome_drinks": ["Blue Lagoon Mocktail", "Dry Fruit Mastani"], "starters": ["Paneer Tikka Angara", "Crispy Cheese Corn Roll", "Hara Bhara Kabab"], "live_counters": ["Surati Chaat Counter", "Live Pasta Station"], "mains": ["Paneer Peshawari", "Kaju Curry", "Gujarati Kadhi", "Vaghareli Khichdi", "Tandoori Naan & Laccha Paratha"], "sweets": ["Surati Ghari with Kesar Rabdi", "Angoor Malpua", "Choice of Gelato Ice Cream"]}'
),
(
  'Platinum Grand Imperial Wedding Spread',
  1100.00,
  'Lavish multi-cuisine wedding extravaganza with 5 live food counters, exotic dry fruit sweets, and midnight beverage service.',
  3, 4, 6, 4,
  '{"welcome_drinks": ["Kiwi Mint Blast", "Cold Pressed Guava Chilli", "Kesariya Thandai"], "live_counters": ["Artisan Dimsum & Bao", "Live Mexican Quesadilla", "Surat Street Special Locho & Chaat", "Wood-fired Pizza"], "mains": ["Paneer Lababdar", "Shahi Kaju Gathiya", "Dal Makhani 24-hr Simmered", "Awadhi Dum Biryani", "Assorted Artisan Bread Basket"], "sweets": ["Saffron Kaju Katli Delight", "Warm Baked Rasgulla", "Sizzling Brownie with Belgian Chocolate", "Kolkata Meetha Paan Counter"]}'
)
ON CONFLICT (package_name) DO NOTHING;

-- --------------------------------------------------------------------
-- STEP 3: INSERT DINING TABLES
-- --------------------------------------------------------------------
INSERT INTO dining_tables (table_number, section, capacity, status)
VALUES
('T-01', 'AC Dining Hall', 4, 'occupied'),
('T-02', 'AC Dining Hall', 2, 'available'),
('T-03', 'AC Dining Hall', 4, 'available'),
('T-04', 'AC Dining Hall', 6, 'billed'),
('T-05', 'AC Dining Hall', 4, 'reserved'),
('T-06', 'AC Dining Hall', 8, 'available'),
('T-07', 'Family Lounge', 6, 'occupied'),
('T-08', 'Family Lounge', 8, 'available'),
('T-09', 'Family Lounge', 10, 'reserved'),
('T-10', 'Family Lounge', 4, 'available'),
('T-11', 'Terrace Garden', 4, 'available'),
('T-12', 'Terrace Garden', 4, 'occupied'),
('T-13', 'Terrace Garden', 2, 'available'),
('T-14', 'Terrace Garden', 6, 'available'),
('T-15', 'VIP Private Dining', 12, 'reserved')
ON CONFLICT (table_number) DO NOTHING;

-- --------------------------------------------------------------------
-- STEP 4: INSERT MENU CATEGORIES
-- --------------------------------------------------------------------
INSERT INTO menu_categories (name, slug, category_type, display_order)
VALUES
('Surati Starters & Farsan', 'surati-starters', 'both', 1),
('Tandoor & Platters', 'tandoor-platters', 'both', 2),
('Paneer Specialties', 'paneer-specialties', 'both', 3),
('Gujarati Kathiyawadi Heritage', 'gujarati-kathiyawadi', 'both', 4),
('Breads & Tandoori Rotis', 'breads-rotis', 'both', 5),
('Dal & Fragrant Rice', 'dal-rice', 'both', 6),
('Desserts & Mithai', 'desserts-mithai', 'both', 7),
('Beverages & Mocktails', 'beverages-mocktails', 'both', 8)
ON CONFLICT (slug) DO NOTHING;

-- --------------------------------------------------------------------
-- STEP 5: INSERT INVENTORY ITEMS
-- --------------------------------------------------------------------
INSERT INTO inventory_items (item_name, category, unit, current_stock, min_reorder_level, unit_price, supplier_name)
VALUES
('Amul Malai Paneer', 'Dairy & Cheese', 'kg', 45.00, 15.00, 360.00, 'Amul Surat Dairy'),
('Pure Desi Cow Ghee', 'Oils & Spices', 'kg', 35.00, 10.00, 680.00, 'Sumul Dairy Surat'),
('Basmati Rice (Royal 1121)', 'Grains & Flours', 'kg', 180.00, 50.00, 115.00, 'Surat APMC Traders'),
('Full Cream Milk', 'Dairy & Cheese', 'ltr', 60.00, 20.00, 64.00, 'Sumul Dairy Surat'),
('Green Peas (Frozen)', 'Vegetables', 'kg', 28.00, 10.00, 120.00, 'Fresh Coldstore Vesu'),
('Cashew Nuts (Kaju W320)', 'Oils & Spices', 'kg', 18.00, 5.00, 850.00, 'Dryfruit House Surat'),
('Kesar (Kashmir Saffron)', 'Oils & Spices', 'pcs', 12.00, 3.00, 320.00, 'Royal Spices Surat'),
('Bio-degradable Banquet Bowls', 'Packaging', 'pcs', 1200.00, 300.00, 4.50, 'EcoPack Solutions')
ON CONFLICT (item_name) DO NOTHING;
