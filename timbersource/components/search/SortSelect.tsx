'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useTransition } from 'react'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured first' },
  { value: 'lead_time', label: 'Fastest lead time' },
  { value: 'newest', label: 'Newest listing' },
]

export default function SortSelect() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [, startTransition] = useTransition()

  const currentSort = searchParams.get('sort') ?? 'featured'

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === 'featured') {
      params.delete('sort')
    } else {
      params.set('sort', value)
    }
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false })
    })
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-[#A8937E] hidden sm:inline">Sort:</span>
      <select
        value={currentSort}
        onChange={e => handleChange(e.target.value)}
        className="text-sm text-bark-700 bg-white border border-[#E0D5C8] rounded-lg
                   px-3 py-2 focus:outline-none focus:ring-2 focus:ring-forest-500/30
                   focus:border-forest-500 transition-all cursor-pointer"
      >
        {SORT_OPTIONS.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}
