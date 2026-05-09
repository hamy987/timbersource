'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback, useTransition } from 'react'
import { X, SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  PRODUCT_TYPES, SPECIES_LIST, CERTIFICATIONS, US_REGIONS,
  type ProductType, type SpeciesType, type CertificationType, type USRegion,
  PRODUCT_DESCRIPTIONS,
} from '@/types'

interface FilterGroupProps {
  title: string
  children: React.ReactNode
}

function FilterGroup({ title, children }: FilterGroupProps) {
  return (
    <div className="py-5 border-b border-[#E8DDD0] last:border-0">
      <h3 className="text-xs font-semibold text-[#7A6A58] uppercase tracking-wider mb-3.5">
        {title}
      </h3>
      {children}
    </div>
  )
}

interface FilterChipProps {
  label: string
  sublabel?: string
  checked: boolean
  onChange: (checked: boolean) => void
  color?: 'green' | 'amber' | 'neutral'
}

function FilterChip({ label, sublabel, checked, onChange, color = 'neutral' }: FilterChipProps) {
  const colorMap = {
    green: checked
      ? 'bg-forest-600 border-forest-600 text-white'
      : 'bg-white border-[#E0D5C8] text-bark-700 hover:border-forest-400 hover:text-forest-700',
    amber: checked
      ? 'bg-timber-500 border-timber-500 text-white'
      : 'bg-white border-[#E0D5C8] text-bark-700 hover:border-timber-400 hover:text-timber-700',
    neutral: checked
      ? 'bg-charcoal border-charcoal text-white'
      : 'bg-white border-[#E0D5C8] text-bark-700 hover:border-bark-400',
  }

  return (
    <button
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        'flex items-start gap-2 w-full text-left px-3 py-2 rounded-lg border text-sm',
        'transition-all duration-150 cursor-pointer',
        colorMap[color]
      )}
    >
      <div className={cn(
        'mt-0.5 w-4 h-4 rounded flex-shrink-0 border flex items-center justify-center transition-all',
        checked ? 'bg-white/30 border-white/60' : 'border-current opacity-40'
      )}>
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
      <span className="flex flex-col">
        <span className="font-medium leading-tight">{label}</span>
        {sublabel && (
          <span className={cn('text-xs leading-tight mt-0.5', checked ? 'opacity-70' : 'text-[#A8937E]')}>
            {sublabel}
          </span>
        )}
      </span>
    </button>
  )
}

interface SearchFiltersProps {
  className?: string
}

export default function SearchFilters({ className }: SearchFiltersProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const getParam = (key: string) => searchParams.get(key)
  const getArrayParam = (key: string): string[] => {
    const val = searchParams.get(key)
    return val ? val.split(',').filter(Boolean) : []
  }

  const selectedProducts = getArrayParam('products') as ProductType[]
  const selectedSpecies  = getArrayParam('species') as SpeciesType[]
  const selectedCerts    = getArrayParam('certs') as CertificationType[]
  const selectedRegions  = getArrayParam('regions') as USRegion[]
  const shipsNationally  = getParam('national') === '1'

  const totalFilters =
    selectedProducts.length + selectedSpecies.length +
    selectedCerts.length + selectedRegions.length +
    (shipsNationally ? 1 : 0)

  const updateParams = useCallback((
    key: string,
    value: string | string[] | null
  ) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === null || (Array.isArray(value) && value.length === 0)) {
      params.delete(key)
    } else if (Array.isArray(value)) {
      params.set(key, value.join(','))
    } else {
      params.set(key, value)
    }
    // Reset page on filter change
    params.delete('page')
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false })
    })
  }, [router, pathname, searchParams])

  const toggleArrayParam = (key: string, item: string, current: string[]) => {
    const next = current.includes(item)
      ? current.filter(i => i !== item)
      : [...current, item]
    updateParams(key, next)
  }

  const clearAll = () => {
    const params = new URLSearchParams(searchParams.toString())
    ;['products', 'species', 'certs', 'regions', 'national'].forEach(k => params.delete(k))
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false })
    })
  }

  return (
    <aside className={cn('w-full', className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-1 pb-4 border-b border-[#E8DDD0]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-bark-500" />
          <span className="font-semibold text-sm text-charcoal">Filters</span>
          {totalFilters > 0 && (
            <span className="bg-forest-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full leading-none">
              {totalFilters}
            </span>
          )}
        </div>
        {totalFilters > 0 && (
          <button
            onClick={clearAll}
            className="text-xs text-timber-500 hover:text-timber-700 font-medium flex items-center gap-1 transition-colors"
          >
            <X className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Product Type */}
      <FilterGroup title="Product Type">
        <div className="space-y-1.5">
          {PRODUCT_TYPES.map(p => (
            <FilterChip
              key={p}
              label={p}
              sublabel={PRODUCT_DESCRIPTIONS[p]}
              checked={selectedProducts.includes(p)}
              onChange={() => toggleArrayParam('products', p, selectedProducts)}
              color="green"
            />
          ))}
        </div>
      </FilterGroup>

      {/* Species */}
      <FilterGroup title="Species">
        <div className="space-y-1.5">
          {SPECIES_LIST.map(s => (
            <FilterChip
              key={s}
              label={s}
              checked={selectedSpecies.includes(s)}
              onChange={() => toggleArrayParam('species', s, selectedSpecies)}
              color="amber"
            />
          ))}
        </div>
      </FilterGroup>

      {/* Certifications */}
      <FilterGroup title="Certifications">
        <div className="space-y-1.5">
          {CERTIFICATIONS.map(c => (
            <FilterChip
              key={c}
              label={c}
              checked={selectedCerts.includes(c)}
              onChange={() => toggleArrayParam('certs', c, selectedCerts)}
              color="neutral"
            />
          ))}
        </div>
      </FilterGroup>

      {/* Region */}
      <FilterGroup title="US Region">
        <div className="space-y-1.5">
          {US_REGIONS.map(r => (
            <FilterChip
              key={r}
              label={r}
              checked={selectedRegions.includes(r)}
              onChange={() => toggleArrayParam('regions', r, selectedRegions)}
              color="neutral"
            />
          ))}
        </div>
        <label className="flex items-center gap-2.5 mt-3 cursor-pointer group">
          <div
            role="checkbox"
            aria-checked={shipsNationally}
            onClick={() => updateParams('national', shipsNationally ? null : '1')}
            className={cn(
              'w-9 h-5 rounded-full transition-all duration-200 relative flex-shrink-0',
              shipsNationally ? 'bg-forest-600' : 'bg-[#D4C4B0]'
            )}
          >
            <div className={cn(
              'absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200',
              shipsNationally ? 'left-4.5' : 'left-0.5'
            )} />
          </div>
          <span className="text-sm text-bark-700 group-hover:text-charcoal transition-colors">
            Ships nationally
          </span>
        </label>
      </FilterGroup>

      {isPending && (
        <p className="text-xs text-[#A8937E] mt-3 text-center animate-pulse">
          Updating results...
        </p>
      )}
    </aside>
  )
}
