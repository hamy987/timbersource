import { NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import type { ProductType, SpeciesType, CertificationType, USRegion } from '@/types'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const supabase = createServerClient()

  const q         = searchParams.get('q')?.trim()
  const products  = searchParams.get('products')?.split(',').filter(Boolean) as ProductType[] | undefined
  const species   = searchParams.get('species')?.split(',').filter(Boolean) as SpeciesType[] | undefined
  const certs     = searchParams.get('certs')?.split(',').filter(Boolean) as CertificationType[] | undefined
  const regions   = searchParams.get('regions')?.split(',').filter(Boolean) as USRegion[] | undefined
  const national  = searchParams.get('national') === '1'
  const page      = parseInt(searchParams.get('page') ?? '1', 10)
  const limit     = parseInt(searchParams.get('limit') ?? '12', 10)
  const offset    = (page - 1) * limit

  try {
    // Build base query
    let query = supabase
      .from('suppliers')
      .select(`
        *,
        offerings: supplier_offerings (
          id, product_type, species, grade
        ),
        certifications: supplier_certifications (
          id, certification
        )
      `, { count: 'exact' })
      .eq('is_active', true)

    // Text search
    if (q) {
      query = query.or(`name.ilike.%${q}%,tagline.ilike.%${q}%,description.ilike.%${q}%,city.ilike.%${q}%,state.ilike.%${q}%`)
    }

    // Region filter
    if (regions && regions.length > 0) {
      if (national) {
        query = query.or(`region.in.(${regions.map(r => `"${r}"`).join(',')}),ships_nationally.eq.true`)
      } else {
        query = query.in('region', regions)
      }
    } else if (national) {
      query = query.eq('ships_nationally', true)
    }

    // Ordering: featured first, then pro, then by lead count
    query = query
      .order('is_featured', { ascending: false })
      .order('subscription_tier', { ascending: false })
      .order('lead_count', { ascending: false })
      .range(offset, offset + limit - 1)

    const { data: rawSuppliers, error, count } = await query

    if (error) throw error

    // Post-process: filter by products/species/certs on the offerings/certifications arrays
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

    // Normalize into flat convenience arrays
    const normalized = suppliers.map(s => ({
      ...s,
      products:       [...new Set(s.offerings?.map((o: { product_type: string }) => o.product_type) ?? [])],
      species:        [...new Set(s.offerings?.map((o: { species: string }) => o.species) ?? [])],
      grades:         [...new Set(s.offerings?.map((o: { grade: string | null }) => o.grade).filter(Boolean) ?? [])],
      certs:          [...new Set(s.certifications?.map((c: { certification: string }) => c.certification) ?? [])],
    }))

    return NextResponse.json({
      suppliers: normalized,
      total: count ?? normalized.length,
      page,
      limit,
      totalPages: Math.ceil((count ?? normalized.length) / limit),
    })
  } catch (err) {
    console.error('[suppliers API]', err)
    return NextResponse.json({ error: 'Failed to fetch suppliers' }, { status: 500 })
  }
}
