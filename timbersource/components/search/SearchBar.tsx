'use client'

import { Search, X } from 'lucide-react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useState, useTransition, useRef } from 'react'

interface SearchBarProps {
  placeholder?: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function SearchBar({
  placeholder = 'Search suppliers, species, or product types...',
  className = '',
  size = 'md',
}: SearchBarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const [value, setValue] = useState(searchParams.get('q') ?? '')
  const inputRef = useRef<HTMLInputElement>(null)

  const sizes = {
    sm: 'h-9 text-sm pl-9 pr-8',
    md: 'h-11 text-sm pl-10 pr-10',
    lg: 'h-14 text-base pl-12 pr-12',
  }

  const iconSizes = {
    sm: 'w-4 h-4 left-2.5',
    md: 'w-4 h-4 left-3',
    lg: 'w-5 h-5 left-3.5',
  }

  const handleSearch = (val: string) => {
    setValue(val)
    const params = new URLSearchParams(searchParams.toString())
    if (val) {
      params.set('q', val)
    } else {
      params.delete('q')
    }
    params.delete('page')
    const target = pathname === '/' ? '/suppliers' : pathname
    startTransition(() => {
      router.push(`${target}?${params.toString()}`, { scroll: false })
    })
  }

  const handleClear = () => {
    setValue('')
    handleSearch('')
    inputRef.current?.focus()
  }

  return (
    <div className={`relative ${className}`}>
      <Search
        className={`absolute top-1/2 -translate-y-1/2 text-[#A8937E] pointer-events-none ${iconSizes[size]}`}
        strokeWidth={2}
      />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={e => handleSearch(e.target.value)}
        placeholder={placeholder}
        className={`
          input ${sizes[size]}
          ${isPending ? 'opacity-70' : ''}
        `}
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute top-1/2 -translate-y-1/2 right-3 text-[#A8937E] hover:text-bark-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
