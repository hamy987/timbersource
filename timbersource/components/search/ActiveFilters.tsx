'use client'

import { X } from 'lucide-react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useTransition } from 'react'

const FILTER_LABELS: Record<string, string> = {
  products: 'Product',
  species: 'Species',
  certs: 'Cert',
  regions: 'Region',
}

export default function ActiveFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [, startTransition] = useTransition()

  const chips: Array<{ key: string; value: string; label: string }> = []

  for (const [key, label] of Object.entries(FILTER_LABELS)) {
    const val = searchParams.get(key)
    if (val) {
      val.split(',').filter(Boolean).forEach(v => {
        chips.push({ key, value: v, label: `${label}: ${v}` })
      })
    }
  }

  if (searchParams.get('national') === '1') {
    chips.push({ key: 'national', value: '1', label: 'Ships nationally' })
  }

  if (chips.length === 0) return null

  const removeFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (key === 'national') {
      params.delete('national')
    } else {
      const current = params.get(key)?.split(',').filter(Boolean) ?? []
      const next = current.filter(v => v !== value)
      if (next.length === 0) params.delete(key)
      else params.set(key, next.join(','))
    }
    params.delete('page')
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false })
    })
  }

  return (
    <div className="flex items-center flex-wrap gap-2">
      <span className="text-xs text-[#A8937E] font-medium">Active:</span>
      {chips.map(chip => (
        <button
          key={`${chip.key}-${chip.value}`}
          onClick={() => removeFilter(chip.key, chip.value)}
          className="flex items-center gap-1.5 text-xs font-medium
                     bg-forest-50 text-forest-700 border border-forest-200
                     px-2.5 py-1 rounded-full
                     hover:bg-forest-100 hover:border-forest-300
                     transition-all duration-150 group"
        >
          {chip.label}
          <X className="w-3 h-3 opacity-60 group-hover:opacity-100" />
        </button>
      ))}
    </div>
  )
}
