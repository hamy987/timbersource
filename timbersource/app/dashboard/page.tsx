'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  LayoutDashboard, Plus, Eye, MessageSquare, TrendingUp,
  Settings, Award, Package, Star, AlertCircle, ChevronRight, Clock,
  CheckCircle, ExternalLink
} from 'lucide-react'
import { cn, formatLeadTime } from '@/lib/utils'
import type { SupplierWithDetails, Lead } from '@/types'
import { CERT_COLORS } from '@/types'

// Mock data for dashboard demo (replace with Supabase auth + real data in production)
const MOCK_SUPPLIER: SupplierWithDetails = {
  id: '11111111-1111-1111-1111-111111111111',
  owner_id: null,
  name: 'Cascadia Mass Timber',
  slug: 'cascadia-mass-timber',
  tagline: 'Pacific Northwest CLT and glulam, mill-direct quality',
  description: 'Founded in Eugene...',
  logo_url: null,
  cover_image_url: null,
  website: 'https://cascadiamt.example.com',
  city: 'Eugene', state: 'OR', region: 'Northwest',
  contact_name: 'Sarah Holloway',
  contact_email: 'sarah@cascadiamt.example.com',
  contact_phone: '(541) 555-0182',
  founded_year: 2009, employee_count: '51-200',
  min_order_size: '2,000 SF or 50 pieces', typical_lead_time_weeks: 14,
  ships_nationally: true, service_area_notes: 'Pacific Northwest primary.',
  subscription_tier: 'featured', is_featured: true,
  featured_until: null, lead_count: 47,
  is_active: true, is_verified: true,
  created_at: '2024-01-01', updated_at: '2024-01-01',
  offerings: [
    { id: '1', supplier_id: '1', product_type: 'CLT', species: 'Douglas Fir', grade: 'V2', notes: null, created_at: '' },
    { id: '2', supplier_id: '1', product_type: 'Glulam', species: 'Douglas Fir', grade: '24F-V4', notes: null, created_at: '' },
    { id: '3', supplier_id: '1', product_type: 'CLT', species: 'Western Hemlock', grade: 'V2', notes: null, created_at: '' },
  ],
  certifications: [
    { id: '1', supplier_id: '1', certification: 'FSC', cert_number: 'FSC-C123456', expires_at: '2026-12-31', created_at: '' },
    { id: '2', supplier_id: '1', certification: 'APA EWS', cert_number: null, expires_at: null, created_at: '' },
  ],
  products: ['CLT', 'Glulam'],
  species: ['Douglas Fir', 'Western Hemlock'],
  grades: ['V2', '24F-V4'],
  certs: ['FSC', 'APA EWS'],
}

const MOCK_LEADS: Lead[] = [
  {
    id: 'l1', supplier_id: '1',
    sender_name: 'Priya Mehta', sender_email: 'priya@designworks.example.com',
    sender_company: 'DesignWorks Architects', sender_phone: null, sender_role: 'Architect',
    message: 'We are looking for CLT panels for a 6-story multifamily project in Portland. Approximately 45,000 SF of 5-ply CLT floor panels required.',
    project_name: 'River Bend Lofts', project_location: 'Portland, OR', project_sqft: 45000,
    desired_products: ['CLT'], target_species: ['Douglas Fir'], required_certs: ['FSC'],
    target_delivery: 'Q2 2026', budget_range: '$500k - $1M',
    is_read: false, created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'l2', supplier_id: '1',
    sender_name: 'Marcus Webb', sender_email: 'mwebb@blueridge.example.com',
    sender_company: 'Blue Ridge Construction', sender_phone: '(503) 555-0300', sender_role: 'General Contractor',
    message: 'Need glulam beams for a warehouse project. Looking for 24F-V4 Douglas Fir beams up to 60 feet in length.',
    project_name: 'Columbia Logistics Center', project_location: 'Vancouver, WA', project_sqft: 120000,
    desired_products: ['Glulam'], target_species: ['Douglas Fir'], required_certs: [],
    target_delivery: 'Q1 2026', budget_range: '$100k - $500k',
    is_read: true, created_at: new Date(Date.now() - 3600000 * 48).toISOString(),
  },
  {
    id: 'l3', supplier_id: '1',
    sender_name: 'Diane Torres', sender_email: 'diane@pnwdev.example.com',
    sender_company: 'PNW Development Group', sender_phone: null, sender_role: 'Developer',
    message: 'Interested in pricing for CLT and glulam package for mixed-use project. Can we set up a call?',
    project_name: null, project_location: 'Seattle, WA', project_sqft: null,
    desired_products: ['CLT', 'Glulam'], target_species: [], required_certs: ['FSC'],
    target_delivery: 'Q3 2026', budget_range: 'Over $1M',
    is_read: true, created_at: new Date(Date.now() - 3600000 * 96).toISOString(),
  },
]

function StatCard({
  label, value, icon: Icon, sub, accent = false
}: { label: string; value: string | number; icon: React.ElementType; sub?: string; accent?: boolean }) {
  return (
    <div className={cn('card p-5', accent && 'bg-forest-600 border-forest-500')}>
      <div className="flex items-center justify-between mb-3">
        <span className={cn('text-sm font-medium', accent ? 'text-white/70' : 'text-[#7A6A58]')}>{label}</span>
        <Icon className={cn('w-4 h-4', accent ? 'text-white/50' : 'text-[#A8937E]')} />
      </div>
      <p className={cn('font-display text-3xl font-bold', accent ? 'text-white' : 'text-charcoal')}>{value}</p>
      {sub && <p className={cn('text-xs mt-1', accent ? 'text-white/60' : 'text-[#A8937E]')}>{sub}</p>}
    </div>
  )
}

function LeadRow({ lead }: { lead: Lead }) {
  const timeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime()
    const hours = Math.floor(diff / 3600000)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  return (
    <div className={cn(
      'flex items-start gap-4 px-5 py-4 border-b border-[#F0E8DC] last:border-0',
      !lead.is_read && 'bg-forest-50/50'
    )}>
      <div className={cn(
        'w-2 h-2 rounded-full mt-2 flex-shrink-0',
        !lead.is_read ? 'bg-forest-500' : 'bg-transparent'
      )} />
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <span className="font-semibold text-sm text-charcoal">{lead.sender_name}</span>
            {lead.sender_company && (
              <span className="text-xs text-[#A8937E] ml-2">{lead.sender_company}</span>
            )}
          </div>
          <span className="text-xs text-[#A8937E] flex-shrink-0">{timeAgo(lead.created_at)}</span>
        </div>
        {lead.project_name && (
          <p className="text-xs font-medium text-timber-600 mt-0.5">{lead.project_name}
            {lead.project_location && ` -- ${lead.project_location}`}
          </p>
        )}
        <p className="text-sm text-[#7A6A58] mt-1.5 line-clamp-2">{lead.message}</p>
        {(lead.desired_products?.length || lead.target_delivery) && (
          <div className="flex items-center gap-3 mt-2 text-xs text-[#A8937E]">
            {lead.desired_products?.map(p => (
              <span key={p} className="badge-product">{p}</span>
            ))}
            {lead.target_delivery && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> {lead.target_delivery}
              </span>
            )}
          </div>
        )}
      </div>
      <a
        href={`mailto:${lead.sender_email}`}
        className="flex-shrink-0 btn-ghost text-xs px-3 py-1.5"
      >
        Reply
      </a>
    </div>
  )
}

export default function DashboardPage() {
  const supplier = MOCK_SUPPLIER
  const leads = MOCK_LEADS
  const unreadLeads = leads.filter(l => !l.is_read).length

  return (
    <div className="page-container py-8">

      {/* Demo notice */}
      <div className="flex items-start gap-3 bg-timber-50 border border-timber-200 rounded-xl p-4 mb-8">
        <AlertCircle className="w-4 h-4 text-timber-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-timber-700">
          This is a demo dashboard using seed data. In production, connect your Supabase auth to show your real supplier account.
        </p>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-charcoal">{supplier.name}</h1>
          <p className="text-[#7A6A58] mt-0.5 flex items-center gap-2">
            {supplier.city}, {supplier.state}
            {supplier.is_featured && (
              <span className="flex items-center gap-1 text-timber-600 text-xs font-semibold">
                <Star className="w-3 h-3 fill-timber-500" /> Featured
              </span>
            )}
            {supplier.is_verified && (
              <span className="flex items-center gap-1 text-forest-600 text-xs font-semibold">
                <CheckCircle className="w-3 h-3" /> Verified
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href={`/suppliers/${supplier.slug}`} className="btn-ghost gap-2">
            <Eye className="w-4 h-4" />
            View listing
          </Link>
          <Link href="/dashboard/edit" className="btn-secondary gap-2">
            <Settings className="w-4 h-4" />
            Edit profile
          </Link>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total leads" value={supplier.lead_count} icon={MessageSquare} sub="All time" accent />
        <StatCard label="Unread" value={unreadLeads} icon={TrendingUp} sub="Need reply" />
        <StatCard label="Lead time" value={`${supplier.typical_lead_time_weeks}w`} icon={Clock} sub="Current estimate" />
        <StatCard label="Plan" value={supplier.subscription_tier.toUpperCase()} icon={Award} sub="Listing tier" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Leads */}
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8DDD0]">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-bark-500" />
              <h2 className="font-semibold text-charcoal">Recent Inquiries</h2>
              {unreadLeads > 0 && (
                <span className="bg-forest-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {unreadLeads}
                </span>
              )}
            </div>
            <span className="text-xs text-[#A8937E]">{leads.length} total</span>
          </div>
          <div>
            {leads.map(lead => (
              <LeadRow key={lead.id} lead={lead} />
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">

          {/* Profile completeness */}
          <div className="card p-5">
            <h3 className="font-semibold text-sm text-charcoal mb-4">Profile Completeness</h3>
            <div className="space-y-3">
              {[
                { label: 'Contact info', done: true },
                { label: 'Products and species', done: supplier.offerings?.length > 0 },
                { label: 'Certifications', done: supplier.certifications?.length > 0 },
                { label: 'Description', done: !!supplier.description },
                { label: 'Logo uploaded', done: !!supplier.logo_url },
                { label: 'Website linked', done: !!supplier.website },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className={item.done ? 'text-charcoal' : 'text-[#A8937E]'}>{item.label}</span>
                  {item.done
                    ? <CheckCircle className="w-4 h-4 text-forest-500" />
                    : <div className="w-4 h-4 rounded-full border-2 border-[#D4C4B0]" />
                  }
                </div>
              ))}
            </div>
            <Link href="/dashboard/edit" className="btn-secondary w-full justify-center mt-4 text-sm">
              Complete profile
            </Link>
          </div>

          {/* Offerings summary */}
          <div className="card p-5">
            <h3 className="font-semibold text-sm text-charcoal mb-4 flex items-center gap-2">
              <Package className="w-4 h-4 text-bark-500" />
              Your offerings
            </h3>
            <div className="space-y-2">
              {supplier.offerings?.map((o, i) => (
                <div key={i} className="flex items-center justify-between text-sm bg-parchment-100 rounded-lg px-3 py-2">
                  <span className="font-medium text-charcoal">{o.product_type}</span>
                  <span className="text-xs text-[#7A6A58]">{o.species}{o.grade ? ` -- ${o.grade}` : ''}</span>
                </div>
              ))}
            </div>
            <Link href="/dashboard/edit#offerings" className="flex items-center gap-1.5 text-xs text-forest-700 hover:text-forest-800 mt-3 transition-colors">
              <Plus className="w-3.5 h-3.5" /> Add offering
            </Link>
          </div>

          {/* Upgrade CTA */}
          {supplier.subscription_tier === 'free' && (
            <div className="card p-5 bg-gradient-to-br from-timber-50 to-parchment-100 border-timber-200">
              <Star className="w-8 h-8 text-timber-500 mb-3" />
              <h3 className="font-display font-semibold text-charcoal mb-2">Go Featured</h3>
              <p className="text-sm text-[#7A6A58] mb-4">
                Featured suppliers appear at the top of every search. Get 3x more inquiries.
              </p>
              <Link href="/pricing" className="btn-timber w-full justify-center text-sm">
                Upgrade plan
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
