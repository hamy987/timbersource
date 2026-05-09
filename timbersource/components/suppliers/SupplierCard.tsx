import Link from 'next/link'
import { MapPin, Clock, Award, Package, ArrowRight, Star, CheckCircle } from 'lucide-react'
import { cn, formatLeadTime, getInitials } from '@/lib/utils'
import type { SupplierWithDetails } from '@/types'
import { CERT_COLORS } from '@/types'

interface SupplierCardProps {
  supplier: SupplierWithDetails
  highlighted?: boolean
  index?: number
}

export default function SupplierCard({ supplier, highlighted, index = 0 }: SupplierCardProps) {
  const delay = Math.min(index * 50, 300)

  return (
    <article
      className={cn(
        'card-hover group overflow-hidden animate-fade-up',
        highlighted && 'ring-2 ring-timber-400 ring-offset-1'
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Featured banner */}
      {supplier.is_featured && (
        <div className="bg-gradient-to-r from-timber-500 to-timber-400 px-4 py-1.5 flex items-center gap-2">
          <Star className="w-3 h-3 text-white fill-white" />
          <span className="text-xs font-semibold text-white uppercase tracking-wide">
            Featured Supplier
          </span>
        </div>
      )}

      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">

          {/* Logo / initials */}
          <div className="flex items-start gap-4 min-w-0">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-parchment-200 border border-parchment-300
                            flex items-center justify-center overflow-hidden">
              {supplier.logo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={supplier.logo_url} alt={supplier.name} className="w-full h-full object-cover" />
              ) : (
                <span className="font-display font-semibold text-bark-600 text-sm">
                  {getInitials(supplier.name)}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-display font-semibold text-charcoal text-lg leading-tight group-hover:text-forest-700 transition-colors">
                  {supplier.name}
                </h3>
                {supplier.is_verified && (
                  <CheckCircle className="w-4 h-4 text-forest-600 flex-shrink-0" />
                )}
              </div>
              {supplier.tagline && (
                <p className="text-sm text-[#7A6A58] mt-0.5 line-clamp-1">{supplier.tagline}</p>
              )}
            </div>
          </div>

          {/* Subscription badge */}
          {supplier.subscription_tier === 'pro' && (
            <span className="flex-shrink-0 text-2xs font-bold text-timber-600 bg-timber-50 border border-timber-200 px-2 py-1 rounded uppercase tracking-wider">
              Pro
            </span>
          )}
        </div>

        {/* Location + lead time */}
        <div className="flex items-center flex-wrap gap-4 mt-4 text-sm text-[#7A6A58]">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            {supplier.city}, {supplier.state}
            <span className="ml-1 text-xs text-[#A8937E]">({supplier.region})</span>
          </span>
          {supplier.typical_lead_time_weeks && (
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 flex-shrink-0" />
              {formatLeadTime(supplier.typical_lead_time_weeks)}
            </span>
          )}
          {supplier.ships_nationally && (
            <span className="text-xs text-forest-700 bg-forest-50 border border-forest-200 px-2 py-0.5 rounded-full">
              Ships nationally
            </span>
          )}
        </div>

        {/* Products */}
        {supplier.products && supplier.products.length > 0 && (
          <div className="flex items-start gap-2 mt-4">
            <Package className="w-3.5 h-3.5 text-[#A8937E] mt-0.5 flex-shrink-0" />
            <div className="flex flex-wrap gap-1.5">
              {supplier.products.slice(0, 6).map(p => (
                <span key={p} className="badge-product">{p}</span>
              ))}
              {supplier.products.length > 6 && (
                <span className="badge-product text-[#A8937E]">+{supplier.products.length - 6}</span>
              )}
            </div>
          </div>
        )}

        {/* Species */}
        {supplier.species && supplier.species.length > 0 && (
          <p className="text-xs text-[#A8937E] mt-3">
            <span className="font-medium text-bark-600">Species: </span>
            {supplier.species.slice(0, 3).join(', ')}
            {supplier.species.length > 3 && ` +${supplier.species.length - 3} more`}
          </p>
        )}

        {/* Certifications */}
        {supplier.certs && supplier.certs.length > 0 && (
          <div className="flex items-center gap-1.5 mt-3">
            <Award className="w-3.5 h-3.5 text-[#A8937E] flex-shrink-0" />
            <div className="flex flex-wrap gap-1.5">
              {supplier.certs.map(cert => (
                <span
                  key={cert}
                  className={cn('badge text-2xs', CERT_COLORS[cert as keyof typeof CERT_COLORS] ?? 'bg-gray-100 text-gray-700 border-gray-200')}
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Footer row */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#F0E8DC]">
          {supplier.min_order_size ? (
            <span className="text-xs text-[#A8937E]">
              Min. order: <span className="font-medium text-bark-600">{supplier.min_order_size}</span>
            </span>
          ) : (
            <span />
          )}

          <Link
            href={`/suppliers/${supplier.slug}`}
            className="flex items-center gap-1.5 text-sm font-medium text-forest-700
                       hover:text-forest-800 group/link transition-colors"
          >
            View profile
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
