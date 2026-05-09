import Link from 'next/link'
import { ArrowRight, Trees, Award, MapPin, Zap, Building2, Search } from 'lucide-react'
import SearchBar from '@/components/search/SearchBar'
import { Suspense } from 'react'

const stats = [
  { value: '10+', label: 'Verified Suppliers' },
  { value: '8',   label: 'Species Available' },
  { value: '6',   label: 'Product Types' },
  { value: 'US',  label: 'Nationwide Coverage' },
]

const productHighlights = [
  { code: 'CLT',    name: 'Cross-Laminated Timber',  desc: 'Multi-story floors, walls, and roofs' },
  { code: 'Glulam', name: 'Glue-Laminated Timber',   desc: 'Long-span beams and columns' },
  { code: 'NLT',    name: 'Nail-Laminated Timber',   desc: 'Floors and roofs, low-tech fabrication' },
  { code: 'DLT',    name: 'Dowel-Laminated Timber',  desc: 'Excellent acoustics, no adhesives' },
  { code: 'LVL',    name: 'Laminated Veneer Lumber',  desc: 'Headers, beams, and rim boards' },
  { code: 'LSL',    name: 'Laminated Strand Lumber',  desc: 'Studs, plates, and headers' },
]

const howItWorks = [
  {
    icon: Search,
    title: 'Define your needs',
    body: 'Filter by product type, species, grade, certifications, and your project region.',
  },
  {
    icon: Building2,
    title: 'Match with suppliers',
    body: 'Our project match tool ranks suppliers based on your specs, timeline, and budget.',
  },
  {
    icon: Zap,
    title: 'Connect directly',
    body: 'Submit an inquiry and suppliers respond within their typical lead time windows.',
  },
]

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">

      {/* ============ HERO ============ */}
      <section className="relative bg-charcoal overflow-hidden grain-overlay">
        {/* Wood grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 60px,
              rgba(181,114,42,0.3) 60px,
              rgba(181,114,42,0.3) 61px,
              transparent 61px,
              transparent 120px
            ), repeating-linear-gradient(
              180deg,
              transparent,
              transparent 200px,
              rgba(181,114,42,0.1) 200px,
              rgba(181,114,42,0.1) 201px
            )`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal to-forest-900/60" />

        <div className="relative page-container pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 mb-8 animate-fade-up">
              <Trees className="w-3.5 h-3.5 text-timber-300" />
              <span className="text-xs font-medium text-white/80 uppercase tracking-wider">
                Mass Timber Sourcing Platform
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 animate-fade-up delay-100">
              Find the right{' '}
              <span className="text-timber-300 italic">timber</span>
              {' '}supplier
            </h1>

            <p className="text-lg text-white/65 leading-relaxed mb-10 max-w-xl animate-fade-up delay-200">
              TimberSource connects architects, general contractors, and developers with verified mass timber suppliers across the US. Filter by species, product type, certifications, and region.
            </p>

            {/* Search */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl animate-fade-up delay-300">
              <Suspense fallback={<div className="h-14 bg-white/10 rounded-lg flex-1 animate-pulse" />}>
                <SearchBar
                  size="lg"
                  placeholder="Search by supplier, species, or product..."
                  className="flex-1"
                />
              </Suspense>
              <Link href="/project-match" className="btn-timber h-14 px-6 whitespace-nowrap text-base">
                Project Match
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quick product links */}
            <div className="flex items-center flex-wrap gap-2 mt-6 animate-fade-up delay-400">
              <span className="text-xs text-white/40 uppercase tracking-wider">Quick:</span>
              {['CLT', 'Glulam', 'NLT', 'DLT'].map(p => (
                <Link
                  key={p}
                  href={`/suppliers?products=${p}`}
                  className="text-xs font-medium text-white/60 border border-white/15 rounded-full
                             px-3 py-1 hover:bg-white/10 hover:text-white/90 transition-all"
                >
                  {p}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="bg-timber-500 py-5">
        <div className="page-container">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-timber-400/50">
            {stats.map(stat => (
              <div key={stat.label} className="text-center px-6 py-3">
                <div className="font-display text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-white/65 mt-0.5 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="py-20 page-container">
        <div className="text-center mb-14">
          <h2 className="section-heading mb-3">Source smarter, faster</h2>
          <p className="text-[#7A6A58] max-w-lg mx-auto">
            Stop cold-calling mills. TimberSource puts verified suppliers and their full offerings at your fingertips.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {howItWorks.map((step, i) => (
            <div
              key={step.title}
              className="text-center p-8 rounded-2xl bg-white border border-[#E8DDD0] shadow-warm relative"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2
                              w-8 h-8 bg-forest-600 text-white rounded-full
                              flex items-center justify-center text-sm font-bold">
                {i + 1}
              </div>
              <div className="w-12 h-12 bg-parchment-200 rounded-xl flex items-center justify-center mx-auto mb-5">
                <step.icon className="w-5 h-5 text-bark-600" />
              </div>
              <h3 className="font-display font-semibold text-lg text-charcoal mb-2">{step.title}</h3>
              <p className="text-sm text-[#7A6A58] leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ PRODUCT TYPES ============ */}
      <section className="py-20 bg-parchment-100 border-y border-[#E8DDD0]">
        <div className="page-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="section-heading mb-2">All major product types</h2>
              <p className="text-[#7A6A58]">From CLT panels to heavy glulam beams, find suppliers for every engineered wood product.</p>
            </div>
            <Link href="/suppliers" className="btn-secondary shrink-0">
              Browse all suppliers
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {productHighlights.map(p => (
              <Link
                key={p.code}
                href={`/suppliers?products=${p.code}`}
                className="group card-hover p-4 text-center"
              >
                <div className="font-display font-bold text-2xl text-timber-500 mb-1 group-hover:text-timber-600 transition-colors">
                  {p.code}
                </div>
                <div className="text-xs font-semibold text-charcoal mb-1">{p.name}</div>
                <div className="text-2xs text-[#A8937E] leading-snug">{p.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ REGION MAP CTA ============ */}
      <section className="py-20 page-container">
        <div className="rounded-3xl bg-forest-900 overflow-hidden relative grain-overlay">
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(181,114,42,0.6) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(44,110,46,0.4) 0%, transparent 50%)',
            }}
          />
          <div className="relative px-8 py-14 sm:px-14 flex flex-col md:flex-row items-center justify-between gap-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-timber-300" />
                <span className="text-xs font-semibold text-white/50 uppercase tracking-widest">Coverage</span>
              </div>
              <h2 className="font-display text-4xl font-bold text-white mb-4 max-w-md leading-tight">
                Suppliers in every US region
              </h2>
              <p className="text-white/60 max-w-md leading-relaxed">
                From Pacific Northwest Douglas Fir mills to Southern Yellow Pine producers in the Carolinas. Find the regional supplier closest to your project.
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {['Northwest', 'Southeast', 'Midwest', 'Northeast', 'Mountain West', 'Southwest'].map(r => (
                  <Link
                    key={r}
                    href={`/suppliers?regions=${r}`}
                    className="text-xs font-medium text-white/70 border border-white/20 rounded-full
                               px-3 py-1.5 hover:bg-white/10 hover:text-white transition-all"
                  >
                    {r}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/suppliers" className="btn-timber text-base px-8 py-3.5 shrink-0 whitespace-nowrap">
              Explore all suppliers
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ FOR SUPPLIERS CTA ============ */}
      <section className="pb-20 page-container">
        <div className="rounded-3xl bg-parchment-200 border border-[#E0D5C8] p-10 text-center">
          <Award className="w-10 h-10 text-timber-500 mx-auto mb-5" />
          <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
            Are you a mass timber supplier?
          </h2>
          <p className="text-[#7A6A58] max-w-xl mx-auto mb-8">
            Get discovered by architects, GCs, and developers actively sourcing mass timber. Create your free profile and start receiving qualified project inquiries.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/dashboard/new" className="btn-primary">
              List your company free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/pricing" className="btn-ghost">
              View pricing plans
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
