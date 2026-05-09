import { NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const supabase = createServerClient()
  const { id } = params

  const { data, error } = await supabase
    .from('suppliers')
    .select(`
      *,
      offerings: supplier_offerings (
        id, product_type, species, grade, notes
      ),
      certifications: supplier_certifications (
        id, certification, cert_number, expires_at
      )
    `)
    .or(`slug.eq.${id},id.eq.${id}`)
    .eq('is_active', true)
    .single()

  if (error || !data) {
    return NextResponse.json({ error: 'Supplier not found' }, { status: 404 })
  }

  const normalized = {
    ...data,
    products: [...new Set(data.offerings?.map((o: { product_type: string }) => o.product_type) ?? [])],
    species:  [...new Set(data.offerings?.map((o: { species: string }) => o.species) ?? [])],
    grades:   [...new Set(data.offerings?.map((o: { grade: string | null }) => o.grade).filter(Boolean) ?? [])],
    certs:    [...new Set(data.certifications?.map((c: { certification: string }) => c.certification) ?? [])],
  }

  return NextResponse.json({ supplier: normalized })
}
