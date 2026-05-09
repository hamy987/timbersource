import Link from 'next/link'
import { Trees, Mail, ExternalLink } from 'lucide-react'

const footerLinks = {
  Platform: [
    { href: '/suppliers', label: 'Find Suppliers' },
    { href: '/project-match', label: 'Project Match' },
    { href: '/dashboard', label: 'Supplier Dashboard' },
    { href: '/dashboard/new', label: 'List Your Company' },
  ],
  Resources: [
    { href: '/learn/clt', label: 'CLT Guide' },
    { href: '/learn/species', label: 'Species Guide' },
    { href: '/learn/certifications', label: 'Certifications' },
    { href: '/blog', label: 'Industry News' },
  ],
  Company: [
    { href: '/about', label: 'About' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy', label: 'Privacy Policy' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80 mt-20">
      <div className="page-container py-16">

        {/* Top: Brand + links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 bg-forest-600 rounded-lg flex items-center justify-center">
                <Trees className="w-4.5 h-4.5 text-white" strokeWidth={1.75} />
              </div>
              <span className="font-display font-semibold text-lg text-white leading-none">
                Timber<span className="text-timber-300">Source</span>
              </span>
            </Link>
            <p className="text-sm text-white/55 leading-relaxed max-w-xs">
              The sourcing platform for the mass timber industry. Connecting architects, GCs, and developers with quality suppliers.
            </p>
            <div className="flex items-center gap-2 mt-5">
              <a
                href="mailto:hello@timbersource.example.com"
                className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white/80 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                hello@timbersource.example.com
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/35">
            &copy; {new Date().getFullYear()} TimberSource. Built for the AEC industry.
          </p>
          <p className="text-xs text-white/25">
            Species data sourced from AWC NDS and APA standards.
          </p>
        </div>

      </div>
    </footer>
  )
}
