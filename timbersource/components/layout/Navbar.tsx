'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, Trees, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/suppliers', label: 'Find Suppliers' },
  { href: '/project-match', label: 'Project Match' },
  { href: '/dashboard', label: 'Supplier Dashboard' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E8DDD0]">
      <div className="page-container">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 bg-forest-600 rounded-lg flex items-center justify-center
                            group-hover:bg-forest-700 transition-colors">
              <Trees className="w-4.5 h-4.5 text-white" strokeWidth={1.75} />
            </div>
            <span className="font-display font-semibold text-lg text-charcoal leading-none">
              Timber<span className="text-timber-500">Source</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150',
                  pathname?.startsWith(link.href)
                    ? 'bg-parchment-200 text-charcoal'
                    : 'text-bark-600 hover:text-charcoal hover:bg-parchment-100'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/auth/login" className="btn-ghost text-sm">
              Sign in
            </Link>
            <Link href="/dashboard/new" className="btn-primary text-sm">
              List Your Company
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-bark-600 hover:bg-parchment-200 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-[#E8DDD0] mt-0.5 pt-3 space-y-0.5 animate-fade-in">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  pathname?.startsWith(link.href)
                    ? 'bg-parchment-200 text-charcoal'
                    : 'text-bark-600 hover:bg-parchment-100'
                )}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <Link href="/auth/login" className="btn-ghost justify-center">Sign in</Link>
              <Link href="/dashboard/new" className="btn-primary justify-center">List Your Company</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
