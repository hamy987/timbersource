# TimberSource

A supplier and species sourcing finder for the mass timber industry. Architects, GCs, and developers can search and filter mass timber suppliers by product type, species, grade, certifications, and US region.

## Features

- **Search and filter** -- find suppliers by CLT, Glulam, NLT, DLT, LVL, LSL, species, certifications (FSC/SFI/PEFC), and US region
- **Supplier profiles** -- full profiles with offerings, certifications, lead times, service area, and a contact form
- **Project match** -- input your project specs and get a ranked list of matching suppliers
- **Supplier dashboard** -- suppliers can create, edit, and manage their listing
- **Lead capture** -- contact form logs leads to Supabase and emails the supplier via Resend
- **Monetization hooks** -- featured placement, subscription tiers, and per-supplier lead count tracking

## Tech Stack

- **Next.js 14** with App Router
- **Tailwind CSS** (custom design tokens: parchment, timber, forest, bark)
- **Supabase** (PostgreSQL, RLS policies, auth)
- **Resend** (transactional email)
- **Vercel** (deployment)

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo>
cd timbersource
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Fill in:
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from your Supabase project settings
- `SUPABASE_SERVICE_ROLE_KEY` from Supabase project settings (API tab)
- `RESEND_API_KEY` from resend.com

### 3. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Run the schema migration in the SQL editor:
   ```
   supabase/schema.sql
   ```
3. Run the seed data:
   ```
   supabase/seed.sql
   ```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database Schema

| Table | Description |
|---|---|
| `profiles` | Supabase auth user profiles |
| `suppliers` | Core supplier records (name, location, tier, featured flag) |
| `supplier_offerings` | Products per supplier with species, grade, lead time |
| `supplier_certifications` | FSC / SFI / PEFC / APA EWS certs per supplier |
| `leads` | Inbound contact form submissions |

A `supplier_search_view` aggregates all supplier data for efficient search queries.

## Monetization Hooks

- `suppliers.is_featured` (boolean) -- featured suppliers sort first in search
- `suppliers.subscription_tier` (free / pro / featured) -- tier gating ready
- `suppliers.lead_count` -- auto-incremented via trigger on new lead insert
- Dashboard shows lead count and upgrade CTA to free-tier suppliers

## Deployment

Deploy to Vercel with one click. Set all environment variables from `.env.local.example` in the Vercel dashboard.

```bash
vercel --prod
```
