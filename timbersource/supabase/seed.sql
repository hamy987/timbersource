-- ============================================================
-- TimberSource Seed Data -- 10 Fictional Mass Timber Suppliers
-- Run AFTER schema.sql
-- ============================================================

-- Insert suppliers
insert into public.suppliers (
  id, name, slug, tagline, description,
  city, state, region,
  contact_name, contact_email, contact_phone,
  website,
  founded_year, employee_count,
  min_order_size, typical_lead_time_weeks,
  ships_nationally, service_area_notes,
  subscription_tier, is_featured, is_verified, is_active, lead_count
) values

-- 1. Northwest CLT specialist
(
  '11111111-1111-1111-1111-111111111111',
  'Cascadia Mass Timber',
  'cascadia-mass-timber',
  'Pacific Northwest CLT and glulam, mill-direct quality',
  'Founded in Eugene, Oregon, Cascadia Mass Timber has been producing structural CLT panels and glulam beams since 2009. We source exclusively from FSC-certified Pacific Northwest forests and maintain an APA EWS-certified manufacturing facility. Specializing in custom panel sizes for commercial, multifamily, and institutional projects.',
  'Eugene', 'OR', 'Northwest',
  'Sarah Holloway', 'sarah@cascadiamt.example.com', '(541) 555-0182',
  'https://cascadiamt.example.com',
  2009, '51-200',
  '2,000 SF panel coverage or 50 pieces minimum',
  14,
  true, 'Primary service area: Pacific Northwest. National shipping available for large projects.',
  'featured', true, true, true, 47
),

-- 2. Southeast SYP specialist
(
  '22222222-2222-2222-2222-222222222222',
  'Longleaf Structural Timbers',
  'longleaf-structural',
  'Southern Yellow Pine NLT and CLT from the heart of Appalachia',
  'Longleaf Structural Timbers is a family-owned operation based in Asheville, North Carolina, with roots going back three generations in the Southern Yellow Pine trade. We produce NLT panels, CLT, and custom glulam using FSC and SFI certified SYP. Our facility is optimized for fast turnarounds on residential and light commercial projects.',
  'Asheville', 'NC', 'Southeast',
  'Marcus Webb', 'marcus@longleaftimbers.example.com', '(828) 555-0347',
  'https://longleaftimbers.example.com',
  2001, '11-50',
  '500 SF or $18,000 minimum',
  10,
  false, 'Southeast US including NC, SC, GA, TN, VA. Freight negotiable for projects over $80k.',
  'pro', true, true, true, 31
),

-- 3. Midwest glulam heavy hitter
(
  '33333333-3333-3333-3333-333333333333',
  'Heartland Engineered Timber',
  'heartland-engineered-timber',
  'Large-scale glulam and LVL for Midwest industrial and civic projects',
  'Heartland Engineered Timber operates two facilities in Wisconsin, specializing in heavy glulam beams, LVL headers, and LSL for large-span structures. Our capacity handles sports arenas, transit facilities, and warehouse projects. PEFC certified with a direct sourcing partnership with regional Spruce-Pine-Fir growers.',
  'Green Bay', 'WI', 'Midwest',
  'Tom Kessler', 'tkessler@heartlandtimber.example.com', '(920) 555-0091',
  'https://heartlandtimber.example.com',
  1996, '200+',
  '$50,000 project minimum',
  18,
  true, 'Nationwide delivery capability. Midwest projects receive priority scheduling.',
  'pro', false, true, true, 22
),

-- 4. Northeast boutique premium
(
  '44444444-4444-4444-4444-444444444444',
  'Northwood Timber Works',
  'northwood-timber-works',
  'Artisan-grade CLT and timber framing for premium Northeast projects',
  'Northwood Timber Works crafts premium CLT panels and exposed timber frame members from sustainably harvested White Oak and Hard Maple. Based in Vermont, we serve architects and developers who prioritize wood species aesthetics, tight tolerances, and fully exposed structural systems. FSC and PEFC dual-certified.',
  'Burlington', 'VT', 'Northeast',
  'Claire Beaumont', 'claire@northwoodtw.example.com', '(802) 555-0264',
  'https://northwoodtw.example.com',
  2014, '11-50',
  '500 SF panel minimum',
  16,
  false, 'New England and Mid-Atlantic. Special consideration for projects in Quebec and Ontario.',
  'featured', true, true, true, 58
),

-- 5. West Coast LVL/LSL industrial
(
  '55555555-5555-5555-5555-555555555555',
  'Redwood Coast Panels',
  'redwood-coast-panels',
  'High-capacity LVL, LSL, and CLT for California''s multifamily boom',
  'Redwood Coast Panels serves the fast-moving California multifamily and mixed-use market with engineered LVL, LSL, and 5- and 7-ply CLT panels. Based in Eureka, we have strong relationships with California contractors and are well-versed in Title 24, CBC, and OSHPD requirements. SFI and FSC certified.',
  'Eureka', 'CA', 'Northwest',
  'Diana Tran', 'diana@redwoodcoastpanels.example.com', '(707) 555-0418',
  'https://redwoodcoastpanels.example.com',
  2011, '51-200',
  '1,500 SF or 30 panels minimum',
  12,
  false, 'California, Oregon, Nevada. Projects outside California carry freight surcharge.',
  'pro', false, true, true, 19
),

-- 6. Mountain West, DLT focus
(
  '66666666-6666-6666-6666-666666666666',
  'Summit DLT Co.',
  'summit-dlt',
  'Dowel laminated timber specialists serving the Rocky Mountain region',
  'Summit DLT Co. is one of the few dedicated DLT (dowel laminated timber) fabricators in North America, operating out of Bozeman, Montana. DLT offers unique acoustic and fire performance characteristics ideal for multifamily and hospitality. We work with both Douglas Fir and Engelmann Spruce sourced from PEFC-certified Montana forests.',
  'Bozeman', 'MT', 'Mountain West',
  'Jake Larimer', 'jake@summitdlt.example.com', '(406) 555-0773',
  'https://summitdlt.example.com',
  2017, '1-10',
  '300 SF minimum, no dollar minimum',
  8,
  false, 'Rocky Mountain region: MT, ID, WY, CO, UT. Freight to Pacific Coast and Midwest available.',
  'free', false, true, true, 11
),

-- 7. Southeast mass timber + prefab
(
  '77777777-7777-7777-7777-777777777777',
  'Palmetto Structural Works',
  'palmetto-structural',
  'Full-service CLT fabrication and prefab assemblies in the Deep South',
  'Palmetto Structural Works combines CLT panel production with prefabricated floor and wall cassette assemblies, reducing on-site labor for Southeast developers. Based in Columbia, SC, our facility runs two CLT press lines using Southern Yellow Pine and achieves typical lead times under 10 weeks. ICC-ES and SFI certified.',
  'Columbia', 'SC', 'Southeast',
  'Rachel Okafor', 'rachel@palmettosw.example.com', '(803) 555-0129',
  'https://palmettosw.example.com',
  2013, '51-200',
  '800 SF or $30,000 minimum',
  9,
  false, 'Southeast US primary. Mid-Atlantic and Texas projects accepted.',
  'pro', false, true, true, 26
),

-- 8. National industrial scale
(
  '88888888-8888-8888-8888-888888888888',
  'Titan Mass Timber',
  'titan-mass-timber',
  'North America''s high-volume CLT and glulam for large commercial projects',
  'Titan Mass Timber operates the largest CLT production facility east of the Rockies, located in Spokane, Washington. We specialize in large-project delivery -- stadiums, campuses, transit centers -- with a minimum throughput of 100,000 BF per project. Our integrated logistics team handles LTL, flatbed, and rail. APA EWS, FSC, and SFI certified.',
  'Spokane', 'WA', 'Northwest',
  'Greg Stanton', 'greg@titanmasstimber.example.com', '(509) 555-0555',
  'https://titanmasstimber.example.com',
  2007, '200+',
  '100,000 BF or $250,000 project minimum',
  20,
  true, 'Nationwide. Preferred for projects over 100,000 SF.',
  'featured', true, true, true, 84
),

-- 9. Mid-Atlantic niche species
(
  '99999999-9999-9999-9999-999999999999',
  'Chesapeake Timber Guild',
  'chesapeake-timber-guild',
  'Hardwood CLT and glulam with an Appalachian heritage',
  'Chesapeake Timber Guild focuses on hardwood mass timber -- White Oak, Yellow Poplar, and Hard Maple -- sourced from Appalachian forests in Pennsylvania and Maryland. We serve architects seeking domestically sourced hardwood CLT for exposed ceilings, feature walls, and residential projects. PEFC certified with FSC pending.',
  'Frederick', 'MD', 'Mid-Atlantic',
  'Owen Hartley', 'owen@chesapeakeguild.example.com', '(240) 555-0302',
  'https://chesapeakeguild.example.com',
  2019, '1-10',
  '200 SF panel minimum',
  12,
  false, 'Mid-Atlantic and Northeast. DC metro projects are a specialty.',
  'free', false, false, true, 7
),

-- 10. Southwest pioneer
(
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  'Sonoran Timber Solutions',
  'sonoran-timber',
  'Mass timber engineering and fabrication for the arid Southwest',
  'Sonoran Timber Solutions brings mass timber to markets traditionally dominated by concrete and steel, working across Arizona, New Mexico, and Texas. We produce CLT using Ponderosa Pine sourced from New Mexico state forests and offer full design-assist services. Our team includes licensed structural engineers. FSC certified.',
  'Albuquerque', 'NM', 'Southwest',
  'Maya Reyes', 'maya@sonorantimber.example.com', '(505) 555-0647',
  'https://sonorantimber.example.com',
  2016, '11-50',
  '400 SF or $20,000 minimum',
  13,
  false, 'Southwest US: AZ, NM, TX, CO, NV. National freight negotiable.',
  'pro', false, true, true, 14
);

-- ============================================================
-- Supplier Offerings
-- ============================================================

insert into public.supplier_offerings (supplier_id, product_type, species, grade) values

-- Cascadia Mass Timber (Northwest CLT)
('11111111-1111-1111-1111-111111111111', 'CLT',    'Douglas Fir',         'V2'),
('11111111-1111-1111-1111-111111111111', 'CLT',    'Douglas Fir',         'E1'),
('11111111-1111-1111-1111-111111111111', 'CLT',    'Western Hemlock',     'V2'),
('11111111-1111-1111-1111-111111111111', 'Glulam', 'Douglas Fir',         '24F-V4'),
('11111111-1111-1111-1111-111111111111', 'Glulam', 'Western Hemlock',     '24F-V4'),

-- Longleaf Structural (Southeast SYP)
('22222222-2222-2222-2222-222222222222', 'NLT',    'Southern Yellow Pine', 'Select Structural'),
('22222222-2222-2222-2222-222222222222', 'CLT',    'Southern Yellow Pine', 'V2'),
('22222222-2222-2222-2222-222222222222', 'CLT',    'Southern Yellow Pine', 'E1'),
('22222222-2222-2222-2222-222222222222', 'Glulam', 'Southern Yellow Pine', '24F-V4'),

-- Heartland Engineered Timber (Midwest)
('33333333-3333-3333-3333-333333333333', 'Glulam', 'Spruce-Pine-Fir',     '24F-V8'),
('33333333-3333-3333-3333-333333333333', 'Glulam', 'Douglas Fir',         '24F-V4'),
('33333333-3333-3333-3333-333333333333', 'LVL',    'Spruce-Pine-Fir',     'E2'),
('33333333-3333-3333-3333-333333333333', 'LSL',    'Spruce-Pine-Fir',     'Select Structural'),

-- Northwood Timber Works (Northeast hardwood)
('44444444-4444-4444-4444-444444444444', 'CLT',          'White Oak',     'V2'),
('44444444-4444-4444-4444-444444444444', 'CLT',          'Hard Maple',    'V2'),
('44444444-4444-4444-4444-444444444444', 'Timber Frame',  'White Oak',    'Select Structural'),
('44444444-4444-4444-4444-444444444444', 'Timber Frame',  'Hard Maple',   'Select Structural'),
('44444444-4444-4444-4444-444444444444', 'Glulam',        'White Oak',    '24F-V4'),

-- Redwood Coast Panels (California LVL/CLT)
('55555555-5555-5555-5555-555555555555', 'CLT',    'Douglas Fir',         'V3'),
('55555555-5555-5555-5555-555555555555', 'CLT',    'Spruce-Pine-Fir',     'V2'),
('55555555-5555-5555-5555-555555555555', 'LVL',    'Douglas Fir',         'E3'),
('55555555-5555-5555-5555-555555555555', 'LSL',    'Spruce-Pine-Fir',     'E2'),

-- Summit DLT Co. (Mountain West)
('66666666-6666-6666-6666-666666666666', 'DLT',    'Douglas Fir',         'V2'),
('66666666-6666-6666-6666-666666666666', 'DLT',    'Engelmann Spruce',    'V2'),
('66666666-6666-6666-6666-666666666666', 'NLT',    'Douglas Fir',         'No. 1'),

-- Palmetto Structural Works (Southeast prefab)
('77777777-7777-7777-7777-777777777777', 'CLT',    'Southern Yellow Pine', 'V3'),
('77777777-7777-7777-7777-777777777777', 'CLT',    'Southern Yellow Pine', 'E2'),
('77777777-7777-7777-7777-777777777777', 'NLT',    'Southern Yellow Pine', 'No. 1'),

-- Titan Mass Timber (National large-scale)
('88888888-8888-8888-8888-888888888888', 'CLT',    'Douglas Fir',         'V2'),
('88888888-8888-8888-8888-888888888888', 'CLT',    'Douglas Fir',         'E1'),
('88888888-8888-8888-8888-888888888888', 'CLT',    'Western Hemlock',     'V3'),
('88888888-8888-8888-8888-888888888888', 'CLT',    'Spruce-Pine-Fir',     'V2'),
('88888888-8888-8888-8888-888888888888', 'Glulam', 'Douglas Fir',         '24F-V4'),
('88888888-8888-8888-8888-888888888888', 'Glulam', 'Western Hemlock',     '24F-V8'),
('88888888-8888-8888-8888-888888888888', 'LVL',    'Douglas Fir',         'E3'),

-- Chesapeake Timber Guild (Mid-Atlantic hardwood)
('99999999-9999-9999-9999-999999999999', 'CLT',          'White Oak',     'V2'),
('99999999-9999-9999-9999-999999999999', 'CLT',          'Yellow Poplar', 'V3'),
('99999999-9999-9999-9999-999999999999', 'CLT',          'Hard Maple',    'V3'),
('99999999-9999-9999-9999-999999999999', 'Glulam',       'White Oak',     '24F-V4'),

-- Sonoran Timber Solutions (Southwest)
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'CLT',    'Ponderosa Pine',      'V2'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'CLT',    'Ponderosa Pine',      'E1'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Glulam', 'Ponderosa Pine',      '24F-V4'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Timber Frame', 'Ponderosa Pine', 'Select Structural');

-- ============================================================
-- Supplier Certifications
-- ============================================================

insert into public.supplier_certifications (supplier_id, certification) values
-- Cascadia
('11111111-1111-1111-1111-111111111111', 'FSC'),
('11111111-1111-1111-1111-111111111111', 'APA EWS'),
-- Longleaf
('22222222-2222-2222-2222-222222222222', 'FSC'),
('22222222-2222-2222-2222-222222222222', 'SFI'),
-- Heartland
('33333333-3333-3333-3333-333333333333', 'PEFC'),
('33333333-3333-3333-3333-333333333333', 'APA EWS'),
-- Northwood
('44444444-4444-4444-4444-444444444444', 'FSC'),
('44444444-4444-4444-4444-444444444444', 'PEFC'),
-- Redwood Coast
('55555555-5555-5555-5555-555555555555', 'SFI'),
('55555555-5555-5555-5555-555555555555', 'FSC'),
-- Summit DLT
('66666666-6666-6666-6666-666666666666', 'PEFC'),
-- Palmetto
('77777777-7777-7777-7777-777777777777', 'SFI'),
('77777777-7777-7777-7777-777777777777', 'ICC-ES'),
-- Titan
('88888888-8888-8888-8888-888888888888', 'FSC'),
('88888888-8888-8888-8888-888888888888', 'SFI'),
('88888888-8888-8888-8888-888888888888', 'APA EWS'),
-- Chesapeake
('99999999-9999-9999-9999-999999999999', 'PEFC'),
-- Sonoran
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'FSC');
