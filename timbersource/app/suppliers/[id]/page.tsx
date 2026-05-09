import { notFound } from 'next/navigation'
import { createServerClient } from '@/lib/supabase'
import type { Metadata } from 'next'
import type { SupplierWithDetails } from '@/types'
import { CERT_COLORS, PRODUCT_DESCRIPTIONS } from '@/types'

export const dynamic = 'force-dynamic'
import { cn, formatLeadTime, formatSince, getInitials } from '@/lib/utils'
import Link from 'next/link'
import {
  MapPin, Clock, Globe, Phone, Award, Package, Trees, CheckCircle,
  ArrowLeft, Users, Star, Layers, Building2, ChevronRight
} from 'lucide-react'
import ContactForm from '@/components/suppliers/ContactForm'

interface PageProps {
  params: { id: string }
}

async function getSupplier(slug: string): Promise<SupplierWithDetails | null> {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('suppliers')
    .select(`
      *,
      offerings: supplier_offerings ( id, product_type, species, grade, notes ),
      certifications: supplier_certifications ( id, certification, cert_number, expires_at )
    `)
    .or(`slug.eq.${slug},id.eq.${slug}`)
    .eq('is_active', true)
    .single()

  if (error || !data) return null

  return {
    ...data,
    products: [...new Set(data.offerings?.map((o: { product_type: string }) => o.product_type) ?? [])],
    species:  [...new Set(data.offerings?.map((o: { species: string }) => o.species) ?? [])],
    grades:   [...new Set(data.offerings?.map((o: { grade: string | null }) => o.grade).filter(Boolean) ?? [])],
    certs:    [...new Set(data.certifications?.map((c: { certification: string }) => c.certification) ?? [])],
  } as SupplierWithDetails
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const supplier = await getSupplier(params.id)
  if (!supplier) return {}
  return {
    title: supplier.name,
    description: supplier.tagline ?? `${supplier.name} -- Mass timber supplier based in ${supplier.city}, ${supplier.state}`,
  }
}

export default async function SupplierProfilePage({ params }: PageProps) {
  const supplier = await getSupplier(params.id)
  if (!supplier) notFound()

  // Group offerings by product type
  const offeringsByProduct: Record<string, Array<{ species: string; grade: string | null }>> = {}
  supplier.offerings?.forEach((o) => {
    const key = o.product_type as string
    if (!offeringsByProduct[key]) offeringsByProduct[key] = []
    offeringsByProduct[key].push({ species: o.species as string, grade: o.grade as string | null })
  })

  return (
    <div className="page-container py-8 lg:py-10">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[#A8937E] mb-6">
        <Link href="/suppliers" className="hover:text-bark-600 flex items-center gap-1.5 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          All suppliers
        </Link>
        <ChevronRight className="w-3.5 h-3.5 opacity-50" />
        <span className="text-charcoal font-medium">{supplier.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ====== LEFT COLUMN: Profile ====== */}
        <div className="lg:col-span-2 space-y-6">

          {/* Header card */}
          <div className="card overflow-hidden">
            {/* Cover */}
            <div className={cn(
              'h-32 relative',
              supplier.cover_image_url ? '' : 'bg-gradient-to-br from-forest-800 via-forest-700 to-timber-700'
            )}>
              {supplier.is_featured && (
                <div className="absolute top-4 right-4 flex items-center gap-1.5
                                bg-timber-500 text-white text-xs font-semibold
                                px-3 py-1.5 rounded-full">
                  <Star className="w-3 h-3 fill-white" />
                  Featured Supplier
                </div>
              )}
            </div>

            <div className="px-6 pb-6">
              {/* Logo */}
              <div className="flex items-end justify-between -mt-8 mb-5">
                <div className="w-16 h-16 rounded-xl bg-white border-2 border-white shadow-warm-md
                                flex items-center justify-center overflow-hidden">
                  {supplier.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={supplier.logo_url} alt={supplier.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="font-display font-bold text-xl text-bark-600">
                      {getInitials(supplier.name)}
                    </span>
                  )}
                </div>
                {supplier.subscription_tier !== 'free' && (
                  <span className={cn(
                    'text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border',
                    supplier.subscription_tier === 'featured'
                      ? 'bg-timber-50 text-timber-700 border-timber-200'
                      : 'bg-parchment-200 text-bark-600 border-parchment-300'
                  )}>
                    {supplier.subscription_tier}
                  </span>
                )}
              </div>

              {/* Name + verification */}
              <div className="flex items-start gap-2 mb-1">
                <h1 className="font-display text-3xl font-bold text-charcoal leading-tight">
                  {supplier.name}
                </h1>
                {supplier.is_verified && (
                  <CheckCircle className="w-5 h-5 text-forest-600 mt-2 flex-shrink-0" aria-label="Verified supplier" />
                )}
              </div>
              {supplier.tagline && (
                <p className="text-[#7A6A58] mb-4">{supplier.tagline}</p>
              )}

              {/* Meta row */}
              <div className="flex flex-wrap gap-5 text-sm text-[#7A6A58]">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  {supplier.city}, {supplier.state}
                  <span className="text-[#A8937E] text-xs ml-1">({supplier.region})</span>
                </span>
                {supplier.founded_year && (
                  <span className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 flex-shrink-0" />
                    {formatSince(supplier.founded_year)}
                  </span>
                )}
                {supplier.employee_count && (
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 flex-shrink-0" />
                    {supplier.employee_count} employees
                  </span>
                )}
                {supplier.website && (
                  <a
                    href={supplier.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-forest-700 hover:text-forest-800 transition-colors"
                  >
                    <Globe className="w-4 h-4 flex-shrink-0" />
                    Website
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* About */}
          {supplier.description && (
            <div className="card p-6">
              <h2 className="font-display font-semibold text-lg text-charcoal mb-3">About</h2>
              <p className="text-[#5A4A38] leading-relaxed">{supplier.description}</p>
            </div>
          )}

          {/* Products and Offerings */}
          <div className="card p-6">
            <h2 className="font-display font-semibold text-lg text-charcoal mb-5 flex items-center gap-2">
              <Layers className="w-5 h-5 text-bark-500" />
              Products and Species
            </h2>

            <div className="space-y-5">
              {Object.entries(offeringsByProduct).map(([productType, offerings]) => (
                <div key={productType}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-semibold text-charcoal">{productType}</span>
                    <span className="text-xs text-[#A8937E]">
                      {PRODUCT_DESCRIPTIONS[productType as keyof typeof PRODUCT_DESCRIPTIONS]}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {offerings.map((o, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between bg-parchment-100 rounded-lg px-3.5 py-2.5 text-sm"
                      >
                        <div className="flex items-center gap-2">
                          <Trees className="w-3.5 h-3.5 text-bark-400 flex-shrink-0" />
                          <span className="font-medium text-charcoal">{o.species}</span>
                        </div>
                        {o.grade && (
                          <span className="text-xs text-[#A8937E] font-medium bg-white border border-parchment-300 px-2 py-0.5 rounded">
                            {o.grade}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          {supplier.certifications && supplier.certifications.length > 0 && (
            <div className="card p-6">
              <h2 className="font-display font-semibold text-lg text-charcoal mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-bark-500" />
                Certifications
              </h2>
              <div className="flex flex-wrap gap-3">
                {supplier.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className={cn(
                      'flex flex-col px-4 py-3 rounded-xl border',
                      CERT_COLORS[cert.certification as keyof typeof CERT_COLORS] ?? 'bg-gray-50 border-gray-200 text-gray-700'
                    )}
                  >
                    <span className="font-bold text-lg leading-none">{cert.certification}</span>
                    {cert.cert_number && (
                      <span className="text-xs opacity-70 mt-1">#{cert.cert_number}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Service area */}
          {supplier.service_area_notes && (
            <div className="card p-6">
              <h2 className="font-display font-semibold text-lg text-charcoal mb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-bark-500" />
                Service Area
              </h2>
              <p className="text-[#5A4A38] leading-relaxed">{supplier.service_area_notes}</p>
              {supplier.ships_nationally && (
                <div className="mt-3 inline-flex items-center gap-1.5 bg-forest-50 text-forest-700 border border-forest-200 rounded-full px-3 py-1.5 text-sm font-medium">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Ships nationally
                </div>
              )}
            </div>
          )}
        </div>

        {/* ====== RIGHT COLUMN: Sidebar ====== */}
        <div className="space-y-5">

          {/* Quick info card */}
          <div className="card p-5">
            <h3 className="font-semibold text-sm text-charcoal mb-4 uppercase tracking-wider">Quick Facts</h3>
            <dl className="space-y-3">
              {supplier.typical_lead_time_weeks && (
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-2 text-sm text-[#7A6A58]">
                    <Clock className="w-4 h-4 flex-shrink-0" />
                    Lead time
                  </dt>
                  <dd className="text-sm font-medium text-charcoal text-right">
                    {formatLeadTime(supplier.typical_lead_time_weeks)}
                  </dd>
                </div>
              )}
              {supplier.min_order_size && (
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-2 text-sm text-[#7A6A58]">
                    <Package className="w-4 h-4 flex-shrink-0" />
                    Min. order
                  </dt>
                  <dd className="text-sm font-medium text-charcoal text-right">
                    {supplier.min_order_size}
                  </dd>
                </div>
              )}
              {supplier.contact_phone && (
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-2 text-sm text-[#7A6A58]">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    Phone
                  </dt>
                  <dd>
                    <a
                      href={`tel:${supplier.contact_phone}`}
                      className="text-sm font-medium text-forest-700 hover:text-forest-800 transition-colors"
                    >
                      {supplier.contact_phone}
                    </a>
                  </dd>
                </div>
              )}
              {supplier.region && (
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-2 text-sm text-[#7A6A58]">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    Region
                  </dt>
                  <dd className="text-sm font-medium text-charcoal">{supplier.region}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Contact form */}
          <div className="card p-5">
            <h3 className="font-display font-semibold text-lg text-charcoal mb-1">Send an inquiry</h3>
            <p className="text-xs text-[#A8937E] mb-5">
              {supplier.contact_name
                ? `Your message goes directly to ${supplier.contact_name}.`
                : 'Your message goes directly to the supplier team.'}
            </p>
            <ContactForm
              supplierId={supplier.id}
              supplierEmail={supplier.contact_email}
              supplierName={supplier.name}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
