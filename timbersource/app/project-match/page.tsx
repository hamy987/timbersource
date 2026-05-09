'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowRight, Loader2, Trees, Award, MapPin, Clock, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { cn, formatLeadTime, getInitials } from '@/lib/utils'
import type { SupplierWithDetails } from '@/types'
import { PRODUCT_TYPES, SPECIES_LIST, CERTIFICATIONS, US_REGIONS, CERT_COLORS } from '@/types'

const schema = z.object({
  projectName:     z.string().min(2, 'Project name required'),
  projectLocation: z.string().min(2, 'Location required'),
  projectSqft:     z.coerce.number().optional(),
  desiredProducts: z.array(z.string()).min(1, 'Select at least one product type'),
  targetSpecies:   z.array(z.string()),
  requiredCerts:   z.array(z.string()),
  targetRegions:   z.array(z.string()).min(1, 'Select at least one region'),
  targetDelivery:  z.string().optional(),
  budgetRange:     z.string().optional(),
  notes:           z.string().optional(),
})

type FormData = z.infer<typeof schema>

interface MatchResult {
  supplier: SupplierWithDetails
  matchScore: number
  matchReasons: string[]
}

function MultiSelect({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly string[]
  value: string[]
  onChange: (v: string[]) => void
  label: string
}) {
  const toggle = (item: string) => {
    onChange(value.includes(item) ? value.filter(v => v !== item) : [...value, item])
  }

  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={opt}
            type="button"
            onClick={() => toggle(opt)}
            className={cn(
              'text-sm px-3 py-1.5 rounded-lg border font-medium transition-all duration-150',
              value.includes(opt)
                ? 'bg-forest-600 border-forest-600 text-white'
                : 'bg-white border-[#E0D5C8] text-bark-700 hover:border-forest-400'
            )}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

function MatchCard({ match, rank }: { match: MatchResult; rank: number }) {
  const { supplier } = match
  return (
    <div className={cn(
      'card overflow-hidden animate-fade-up',
      rank === 1 && 'ring-2 ring-forest-500 ring-offset-1'
    )}>
      {rank === 1 && (
        <div className="bg-forest-600 px-4 py-1.5 flex items-center gap-2">
          <CheckCircle className="w-3.5 h-3.5 text-white" />
          <span className="text-xs font-semibold text-white uppercase tracking-wide">Best Match</span>
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-11 h-11 rounded-xl bg-parchment-200 border border-parchment-300
                          flex items-center justify-center flex-shrink-0">
            <span className="font-display font-semibold text-sm text-bark-600">
              {getInitials(supplier.name)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-semibold text-charcoal">{supplier.name}</h3>
              <span className={cn(
                'text-lg font-bold flex-shrink-0',
                match.matchScore >= 80 ? 'text-forest-600' :
                match.matchScore >= 60 ? 'text-timber-500' : 'text-[#A8937E]'
              )}>
                {match.matchScore}%
              </span>
            </div>
            <p className="text-xs text-[#7A6A58] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3" />
              {supplier.city}, {supplier.state}
            </p>
          </div>
        </div>

        {/* Match reasons */}
        <div className="space-y-1.5 mb-4">
          {match.matchReasons.map((reason, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-[#5A4A38]">
              <CheckCircle className="w-3.5 h-3.5 text-forest-500 flex-shrink-0 mt-0.5" />
              {reason}
            </div>
          ))}
        </div>

        {/* Certs + lead time */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-parchment-100">
          <div className="flex flex-wrap gap-1">
            {supplier.certs?.slice(0, 3).map(c => (
              <span key={c} className={cn('badge text-2xs', CERT_COLORS[c as keyof typeof CERT_COLORS] ?? 'bg-gray-100 text-gray-700 border-gray-200')}>{c}</span>
            ))}
          </div>
          {supplier.typical_lead_time_weeks && (
            <span className="text-xs text-[#A8937E] flex items-center gap-1 flex-shrink-0">
              <Clock className="w-3 h-3" />
              {formatLeadTime(supplier.typical_lead_time_weeks)}
            </span>
          )}
        </div>

        <Link
          href={`/suppliers/${supplier.slug}`}
          className="btn-secondary w-full justify-center mt-4 text-sm"
        >
          View full profile
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}

export default function ProjectMatchPage() {
  const [matches, setMatches] = useState<MatchResult[] | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      desiredProducts: [],
      targetSpecies:   [],
      requiredCerts:   [],
      targetRegions:   [],
    },
  })

  const watchedProducts = watch('desiredProducts')
  const watchedSpecies  = watch('targetSpecies')
  const watchedCerts    = watch('requiredCerts')
  const watchedRegions  = watch('targetRegions')

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)
    setError('')
    try {
      const res = await fetch('/api/suppliers?' + new URLSearchParams({
        ...(data.desiredProducts.length && { products: data.desiredProducts.join(',') }),
        ...(data.targetSpecies.length    && { species:  data.targetSpecies.join(',') }),
        ...(data.requiredCerts.length    && { certs:    data.requiredCerts.join(',') }),
        ...(data.targetRegions.length    && { regions:  data.targetRegions.join(',') }),
        limit: '20',
      }))
      const json = await res.json()
      const suppliers: SupplierWithDetails[] = json.suppliers ?? []

      // Compute match scores
      const scored: MatchResult[] = suppliers.map(s => {
        const reasons: string[] = []
        let score = 30 // base score for appearing in filtered results

        // Product match
        const matchedProducts = data.desiredProducts.filter(p =>
          s.products?.includes(p)
        )
        if (matchedProducts.length) {
          score += matchedProducts.length * 15
          reasons.push(`Produces ${matchedProducts.join(', ')}`)
        }

        // Species match
        const matchedSpecies = data.targetSpecies.filter(sp => s.species?.includes(sp))
        if (matchedSpecies.length) {
          score += matchedSpecies.length * 10
          reasons.push(`Sources ${matchedSpecies.slice(0, 2).join(' and ')}`)
        }

        // Cert match
        const matchedCerts = data.requiredCerts.filter(c => s.certs?.includes(c))
        if (matchedCerts.length) {
          score += matchedCerts.length * 8
          reasons.push(`${matchedCerts.join(', ')} certified`)
        }

        // Region match
        if (data.targetRegions.includes(s.region)) {
          score += 10
          reasons.push(`Located in ${s.region} region`)
        }
        if (s.ships_nationally) {
          score += 5
          reasons.push('Ships nationally')
        }

        // Lead time bonus
        if (s.typical_lead_time_weeks && s.typical_lead_time_weeks <= 10) {
          score += 5
          reasons.push(`Fast lead time (${s.typical_lead_time_weeks} weeks)`)
        }

        // Featured bonus
        if (s.is_featured) score += 5

        return {
          supplier: s,
          matchScore: Math.min(100, score),
          matchReasons: reasons.slice(0, 4),
        }
      })

      scored.sort((a, b) => b.matchScore - a.matchScore)
      setMatches(scored)
    } catch {
      setError('Failed to find matches. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="page-container py-10">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <div className="w-14 h-14 bg-forest-50 border border-forest-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Trees className="w-7 h-7 text-forest-700" />
        </div>
        <h1 className="font-display text-4xl font-bold text-charcoal mb-3">Project Match</h1>
        <p className="text-[#7A6A58] text-lg">
          Tell us about your project and we'll rank the best-fit suppliers across our network.
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

          {/* Project basics */}
          <div className="card p-7">
            <h2 className="font-display font-semibold text-lg text-charcoal mb-5">Project Details</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Project name *</label>
                  <input {...register('projectName')} className="input" placeholder="River Bend Lofts" />
                  {errors.projectName && <p className="text-xs text-red-500 mt-1">{errors.projectName.message}</p>}
                </div>
                <div>
                  <label className="label">Location *</label>
                  <input {...register('projectLocation')} className="input" placeholder="Portland, OR" />
                  {errors.projectLocation && <p className="text-xs text-red-500 mt-1">{errors.projectLocation.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Project SF</label>
                  <input {...register('projectSqft')} type="number" className="input" placeholder="45,000" />
                </div>
                <div>
                  <label className="label">Target delivery</label>
                  <input {...register('targetDelivery')} className="input" placeholder="Q3 2026" />
                </div>
              </div>

              <div>
                <label className="label">Budget range</label>
                <select {...register('budgetRange')} className="input">
                  <option value="">Select...</option>
                  <option>Under $25k</option>
                  <option>$25k - $100k</option>
                  <option>$100k - $500k</option>
                  <option>$500k - $1M</option>
                  <option>Over $1M</option>
                  <option>TBD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="card p-7">
            <h2 className="font-display font-semibold text-lg text-charcoal mb-5">What products do you need?</h2>
            <MultiSelect
              label="Product types *"
              options={PRODUCT_TYPES}
              value={watchedProducts}
              onChange={v => setValue('desiredProducts', v, { shouldValidate: true })}
            />
            {errors.desiredProducts && <p className="text-xs text-red-500 mt-2">{errors.desiredProducts.message}</p>}
          </div>

          {/* Species */}
          <div className="card p-7">
            <h2 className="font-display font-semibold text-lg text-charcoal mb-1">Species preference</h2>
            <p className="text-sm text-[#A8937E] mb-5">Leave blank to match any available species</p>
            <MultiSelect
              label="Preferred species"
              options={SPECIES_LIST}
              value={watchedSpecies}
              onChange={v => setValue('targetSpecies', v)}
            />
          </div>

          {/* Certs + Region */}
          <div className="card p-7 space-y-5">
            <h2 className="font-display font-semibold text-lg text-charcoal mb-1">Certifications and Region</h2>

            <MultiSelect
              label="Required certifications"
              options={CERTIFICATIONS}
              value={watchedCerts}
              onChange={v => setValue('requiredCerts', v)}
            />

            <MultiSelect
              label="Target regions *"
              options={US_REGIONS}
              value={watchedRegions}
              onChange={v => setValue('targetRegions', v, { shouldValidate: true })}
            />
            {errors.targetRegions && <p className="text-xs text-red-500">{errors.targetRegions.message}</p>}
          </div>

          {/* Notes */}
          <div className="card p-7">
            <label className="label">Additional notes</label>
            <textarea
              {...register('notes')}
              rows={3}
              className="input resize-none"
              placeholder="Any specific tolerances, custom sizes, or other requirements..."
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{error}</p>
          )}

          <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center h-12 text-base">
            {isLoading ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Matching suppliers...</>
            ) : (
              <>Find matching suppliers <ArrowRight className="w-5 h-5" /></>
            )}
          </button>
        </form>

        {/* Results */}
        {matches !== null && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-semibold text-2xl text-charcoal">
                {matches.length > 0
                  ? `${matches.length} matched supplier${matches.length !== 1 ? 's' : ''}`
                  : 'No matches found'}
              </h2>
              {matches.length > 0 && (
                <p className="text-sm text-[#A8937E]">Ranked by match score</p>
              )}
            </div>

            {matches.length === 0 ? (
              <div className="text-center py-12 card">
                <p className="text-[#7A6A58] mb-4">No suppliers match all your requirements right now.</p>
                <Link href="/suppliers" className="btn-secondary">Browse all suppliers</Link>
              </div>
            ) : (
              <div className="space-y-4">
                {matches.map((match, i) => (
                  <MatchCard key={match.supplier.id} match={match} rank={i + 1} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
