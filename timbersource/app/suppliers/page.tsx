import { Suspense } from 'react'
import { createServerClient } from '@/lib/supabase'
import SearchFilters from '@/components/search/SearchFilters'
import SearchBar from '@/components/search/SearchBar'
import ActiveFilters from '@/components/search/ActiveFilters'

export const dynamic = 'force-dynamic'
import SupplierCard from '@/components/suppliers/SupplierCard'
import SuppliersSkeleton from '@/components/suppliers/SuppliersSkeleton'
import SortSelect from '@/components/search/SortSelect'
import type { Metadata } from 'next'
import type { ProductType, SpeciesType, CertificationType, USRegion, SupplierWithDetails } from '@/types'
import MobileFiltersButton from '@/components/search/MobileFiltersButton'

export const metadata: Metadata = {
  title: 'Find Mass Timber Suppliers',
  description: 'Search and filter mass timber suppliers by product type, species, certifications, and US region.',
}

interface PageProps {
  searchParams: {
    q?: string
    products?: string
    species?: string
    certs?: string
    regions?: string
    national?: string
    page?: string
    sort?: string
  }
}

async function getSuppliers(searchParams: PageProps['searchParams']) {
  const supabase = createServerClient()

  const q        = searchParams.q?.trim()
  const products = searchParams.products?.split(',').filter(Boolean) as ProductType[] | undefined
  const species  = searchParams.species?.split(',').filter(Boolean) as SpeciesType[] | undefined
  const certs    = searchParams.certs?.split(',').filter(Boolean) as CertificationType[] | undefined
  const regions  = searchParams.regions?.split(',').filter(Boolean) as USRegion[] | undefined
  const national = searchParams.national === '1'

  let query = supabase
    .from('suppliers')
    .select(`
      *,
      offerings: supplier_offerings ( id, product_type, species, grade ),
      certifications: supplier_certifications ( id, certification )
    `)
    .eq('is_active', true)

  if (q) {
    query = query.or(`name.ilike.%${q}%,tagline.ilike.%${q}%,city.ilike.%${q}%,state.ilike.%${q}%`)
  }
  if (regions && regions.length > 0) {
    if (national) {
      query = query.or(`region.in.(${regions.map(r => `"${r}"`).join(',')}),ships_nationally.eq.true`)
    } else {
      query = query.in('region', regions)
    }
  } else if (national) {
    query = query.eq('ships_nationally', true)
  }

  query = query
    .order('is_featured', { ascending: false })
    .order('lead_count', { ascending: false })

  const { data: rawSuppliers, error } = await query
  if (error) return []

  let suppliers = rawSuppliers ?? []

  if (products && products.length > 0) {
    suppliers = suppliers.filter(s =>
      s.offerings?.some((o: { product_type: string }) => products.includes(o.product_type as ProductType))
    )
  }
  if (species && species.length > 0) {
    suppliers = suppliers.filter(s =>
      s.offerings?.some((o: { species: string }) => species.includes(o.species as SpeciesType))
    )
  }
  if (certs && certs.length > 0) {
    suppliers = suppliers.filter(s =>
      s.certifications?.some((c: { certification: string }) => certs.includes(c.certification as CertificationType))
    )
  }

  return suppliers.map(s => ({
    ...s,
    products: [...new Set(s.offerings?.map((o: { product_type: string }) => o.product_type) ?? [])],
    species:  [...new Set(s.offerings?.map((o: { species: string }) => o.species) ?? [])],
    grades:   [...new Set(s.offerings?.map((o: { grade: string | null }) => o.grade).filter(Boolean) ?? [])],
    certs:    [...new Set(s.certifications?.map((c: { certification: string }) => c.certification) ?? [])],
  })) as SupplierWithDetails[]
}

export default async function SuppliersPage({ searchParams }: PageProps) {
  const suppliers = await getSuppliers(searchParams)
  const hasFilters = !!(searchParams.products || searchParams.species || searchParams.certs ||
                        searchParams.regions || searchParams.national || searchParams.q)

  return (
    <div className="page-container py-8 lg:py-10">

      {/* Page header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-charcoal mb-2">
          Find Mass Timber Suppliers
        </h1>
        <p className="text-[#7A6A58]">
          {suppliers.length} supplier{suppliers.length !== 1 ? 's' : ''} found
          {hasFilters ? ' matching your filters' : ''}
        </p>
      </div>

      {/* Search bar */}
      <div className="mb-6">
        <Suspense fallback={<div className="h-11 bg-parchment-200 rounded-lg animate-pulse" />}>
          <SearchBar size="md" className="max-w-xl" />
        </Suspense>
      </div>

      {/* Active filters */}
      <Suspense fallback={null}>
        <div className="mb-6">
          <ActiveFilters />
        </div>
      </Suspense>

      <div className="flex gap-8 items-start">

        {/* Sidebar filters - desktop */}
        <div className="hidden lg:block w-64 flex-shrink-0 sticky top-24">
          <div className="bg-white rounded-2xl border border-[#E8DDD0] shadow-warm-sm p-5">
            <Suspense fallback={<div className="space-y-4 animate-pulse"><div className="h-40 bg-parchment-200 rounded-lg" /></div>}>
              <SearchFilters />
            </Suspense>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 min-w-0">

          {/* Mobile filters + sort row */}
          <div className="flex items-center justify-between gap-3 mb-6 lg:hidden">
            <MobileFiltersButton count={suppliers.length} />
            <Suspense fallback={null}>
              <SortSelect />
            </Suspense>
          </div>

          {/* Desktop sort row */}
          <div className="hidden lg:flex items-center justify-end mb-5">
            <Suspense fallback={null}>
              <SortSelect />
            </Suspense>
          </div>

          {suppliers.length === 0 ? (
            <EmptyState hasFilters={hasFilters} />
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {suppliers.map((supplier, i) => (
                <SupplierCard key={supplier.id} supplier={supplier} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="text-center py-20 px-6">
      <div className="w-16 h-16 bg-parchment-200 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <svg className="w-7 h-7 text-bark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="font-display font-semibold text-xl text-charcoal mb-2">
        {hasFilters ? 'No suppliers match these filters' : 'No suppliers found'}
      </h3>
      <p className="text-[#7A6A58] mb-6 max-w-sm mx-auto">
        {hasFilters
          ? 'Try broadening your filters or searching by a different term.'
          : "We're growing our supplier network. Check back soon."}
      </p>
      {hasFilters && (
        <a href="/suppliers" className="btn-secondary">
          Clear all filters
        </a>
      )}
    </div>
  )
}
