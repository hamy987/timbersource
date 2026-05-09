-- ============================================================
-- TimberSource Database Schema
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- ENUMS
-- ============================================================

create type product_type as enum (
  'CLT', 'Glulam', 'NLT', 'DLT', 'LVL', 'LSL', 'Mass Plywood', 'Timber Frame'
);

create type species_type as enum (
  'Douglas Fir',
  'Southern Yellow Pine',
  'Spruce-Pine-Fir',
  'Western Hemlock',
  'Alaskan Yellow Cedar',
  'Engelmann Spruce',
  'Ponderosa Pine',
  'White Oak',
  'Hard Maple',
  'Radiata Pine',
  'Yellow Poplar',
  'Western Red Cedar'
);

create type grade_type as enum (
  'V1', 'V2', 'V3', 'V4',
  'E1', 'E2', 'E3',
  '24F-V4', '24F-V8',
  'Select Structural',
  'No. 1',
  'No. 2',
  'Industrial'
);

create type certification_type as enum (
  'FSC', 'SFI', 'PEFC', 'APA EWS', 'CCMC', 'ICC-ES'
);

create type us_region as enum (
  'Northwest',
  'Southwest',
  'Mountain West',
  'Midwest',
  'Southeast',
  'Northeast',
  'Mid-Atlantic',
  'National'
);

create type subscription_tier as enum ('free', 'pro', 'featured');

-- ============================================================
-- PROFILES (extends Supabase auth.users)
-- ============================================================

create table public.profiles (
  id            uuid references auth.users(id) on delete cascade primary key,
  email         text not null,
  full_name     text,
  company       text,
  role          text,           -- 'architect' | 'gc' | 'developer' | 'supplier' | 'other'
  created_at    timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- SUPPLIERS
-- ============================================================

create table public.suppliers (
  id                      uuid default uuid_generate_v4() primary key,
  owner_id                uuid references auth.users(id) on delete set null,

  -- Identity
  name                    text not null,
  slug                    text not null unique,
  tagline                 text,
  description             text,
  logo_url                text,
  cover_image_url         text,
  website                 text,

  -- Location
  city                    text not null,
  state                   text not null,
  region                  us_region not null,

  -- Contact
  contact_name            text,
  contact_email           text not null,
  contact_phone           text,

  -- Operational details
  founded_year            int,
  employee_count          text,        -- '1-10' | '11-50' | '51-200' | '200+'
  min_order_size          text,        -- e.g. '1,000 BF' or '$25,000'
  typical_lead_time_weeks int,
  ships_nationally        boolean default false,
  service_area_notes      text,

  -- Monetization
  subscription_tier       subscription_tier default 'free',
  is_featured             boolean default false,
  featured_until          timestamptz,
  lead_count              int default 0,

  -- Metadata
  is_active               boolean default true,
  is_verified             boolean default false,
  created_at              timestamptz default now(),
  updated_at              timestamptz default now()
);

alter table public.suppliers enable row level security;

-- Anyone can read active suppliers
create policy "Public can read active suppliers"
  on public.suppliers for select
  using (is_active = true);

-- Owners can update their own supplier
create policy "Owners can update their supplier"
  on public.suppliers for update
  using (auth.uid() = owner_id);

-- Owners can insert their supplier
create policy "Owners can insert their supplier"
  on public.suppliers for insert
  with check (auth.uid() = owner_id);

-- ============================================================
-- SUPPLIER PRODUCTS (junction: supplier x product x species x grade)
-- ============================================================

create table public.supplier_offerings (
  id            uuid default uuid_generate_v4() primary key,
  supplier_id   uuid references public.suppliers(id) on delete cascade not null,
  product_type  product_type not null,
  species       species_type not null,
  grade         grade_type,
  notes         text,
  created_at    timestamptz default now(),

  unique(supplier_id, product_type, species)
);

alter table public.supplier_offerings enable row level security;

create policy "Public can read offerings"
  on public.supplier_offerings for select using (true);

create policy "Owners can manage offerings"
  on public.supplier_offerings for all
  using (
    auth.uid() = (select owner_id from public.suppliers where id = supplier_id)
  );

-- ============================================================
-- SUPPLIER CERTIFICATIONS
-- ============================================================

create table public.supplier_certifications (
  id              uuid default uuid_generate_v4() primary key,
  supplier_id     uuid references public.suppliers(id) on delete cascade not null,
  certification   certification_type not null,
  cert_number     text,
  expires_at      date,
  created_at      timestamptz default now(),

  unique(supplier_id, certification)
);

alter table public.supplier_certifications enable row level security;

create policy "Public can read certifications"
  on public.supplier_certifications for select using (true);

create policy "Owners can manage certifications"
  on public.supplier_certifications for all
  using (
    auth.uid() = (select owner_id from public.suppliers where id = supplier_id)
  );

-- ============================================================
-- LEADS
-- ============================================================

create table public.leads (
  id                  uuid default uuid_generate_v4() primary key,
  supplier_id         uuid references public.suppliers(id) on delete cascade not null,

  -- Contact info
  sender_name         text not null,
  sender_email        text not null,
  sender_company      text,
  sender_phone        text,
  sender_role         text,

  -- Project details
  message             text not null,
  project_name        text,
  project_location    text,
  project_sqft        int,
  desired_products    text[],         -- array of product types
  target_species      text[],
  required_certs      text[],
  target_delivery     text,           -- e.g. 'Q3 2025'
  budget_range        text,

  -- Tracking
  is_read             boolean default false,
  created_at          timestamptz default now()
);

alter table public.leads enable row level security;

-- Anyone can insert a lead (contact form)
create policy "Anyone can submit a lead"
  on public.leads for insert with check (true);

-- Only supplier owners can read their leads
create policy "Suppliers can read their own leads"
  on public.leads for select
  using (
    auth.uid() = (select owner_id from public.suppliers where id = supplier_id)
  );

-- Supplier owners can update (mark as read) their leads
create policy "Suppliers can update their own leads"
  on public.leads for update
  using (
    auth.uid() = (select owner_id from public.suppliers where id = supplier_id)
  );

-- ============================================================
-- FUNCTION: Increment lead count on new lead
-- ============================================================

create or replace function increment_supplier_lead_count()
returns trigger language plpgsql security definer as $$
begin
  update public.suppliers
  set lead_count = lead_count + 1,
      updated_at = now()
  where id = new.supplier_id;
  return new;
end;
$$;

create trigger on_new_lead
  after insert on public.leads
  for each row execute procedure increment_supplier_lead_count();

-- ============================================================
-- FUNCTION: Auto-update updated_at
-- ============================================================

create or replace function update_updated_at_column()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger suppliers_updated_at
  before update on public.suppliers
  for each row execute procedure update_updated_at_column();

-- ============================================================
-- VIEWS
-- ============================================================

-- Supplier search view (aggregates offerings and certifications)
create or replace view public.supplier_search_view as
select
  s.*,
  array_agg(distinct so.product_type::text)    filter (where so.product_type is not null) as products,
  array_agg(distinct so.species::text)          filter (where so.species is not null)      as species,
  array_agg(distinct so.grade::text)            filter (where so.grade is not null)        as grades,
  array_agg(distinct sc.certification::text)    filter (where sc.certification is not null) as certifications
from public.suppliers s
left join public.supplier_offerings so on so.supplier_id = s.id
left join public.supplier_certifications sc on sc.supplier_id = s.id
where s.is_active = true
group by s.id;
