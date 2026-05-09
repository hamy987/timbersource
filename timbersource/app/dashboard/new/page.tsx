'use client'

import { useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus, Trash2, Loader2, CheckCircle, Trees } from 'lucide-react'
import type { ProductType, SpeciesType, GradeType, CertificationType, USRegion } from '@/types'
import { PRODUCT_TYPES, SPECIES_LIST, GRADES, CERTIFICATIONS, US_REGIONS } from '@/types'
import { cn } from '@/lib/utils'

const offeringSchema = z.object({
  product_type: z.string().min(1, 'Required'),
  species:      z.string().min(1, 'Required'),
  grade:        z.string().optional(),
})

const schema = z.object({
  name:                    z.string().min(2, 'Required'),
  tagline:                 z.string().optional(),
  description:             z.string().optional(),
  city:                    z.string().min(1, 'Required'),
  state:                   z.string().min(2, 'Required').max(2, 'Use 2-letter state code'),
  region:                  z.string().min(1, 'Required'),
  contact_name:            z.string().optional(),
  contact_email:           z.string().email('Valid email required'),
  contact_phone:           z.string().optional(),
  website:                 z.string().url('Must be a valid URL').optional().or(z.literal('')),
  founded_year:            z.coerce.number().int().min(1900).max(2100).optional(),
  employee_count:          z.string().optional(),
  min_order_size:          z.string().optional(),
  typical_lead_time_weeks: z.coerce.number().int().min(1).max(104).optional(),
  ships_nationally:        z.boolean(),
  service_area_notes:      z.string().optional(),
  offerings:               z.array(offeringSchema).min(1, 'Add at least one offering'),
  certifications:          z.array(z.string()),
})

type FormData = z.infer<typeof schema>

export default function NewSupplierPage() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      ships_nationally: false,
      offerings: [{ product_type: '', species: '', grade: '' }],
      certifications: [],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'offerings' })
  const selectedCerts = watch('certifications')

  const toggleCert = (cert: string) => {
    const current = selectedCerts ?? []
    const next = current.includes(cert) ? current.filter(c => c !== cert) : [...current, cert]
    setValue('certifications', next)
  }

  const onSubmit = async (data: FormData) => {
    setServerError('')
    // In production: POST to /api/dashboard/suppliers with auth token
    console.log('Submitting supplier:', data)
    await new Promise(r => setTimeout(r, 1200))
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="page-container py-20 text-center">
        <div className="w-20 h-20 bg-forest-50 border border-forest-200 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-forest-600" />
        </div>
        <h1 className="font-display text-3xl font-bold text-charcoal mb-3">Listing submitted!</h1>
        <p className="text-[#7A6A58] max-w-md mx-auto mb-8">
          Your supplier profile is under review. We typically verify listings within 1 business day.
        </p>
        <a href="/dashboard" className="btn-primary">Go to dashboard</a>
      </div>
    )
  }

  return (
    <div className="page-container py-10">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-forest-50 border border-forest-200 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Trees className="w-7 h-7 text-forest-700" />
          </div>
          <h1 className="font-display text-3xl font-bold text-charcoal mb-2">List your company</h1>
          <p className="text-[#7A6A58]">Create your free supplier profile and start receiving project inquiries.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

          {/* Company basics */}
          <div className="card p-7">
            <h2 className="font-display font-semibold text-lg text-charcoal mb-5">Company Info</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Company name *</label>
                <input {...register('name')} className="input" placeholder="Cascadia Mass Timber" />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="label">Tagline</label>
                <input {...register('tagline')} className="input" placeholder="Pacific Northwest CLT and glulam, mill-direct quality" />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea {...register('description')} rows={4} className="input resize-none"
                  placeholder="Tell buyers about your company, capabilities, and what makes you stand out..." />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="label">City *</label>
                  <input {...register('city')} className="input" placeholder="Eugene" />
                  {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city.message}</p>}
                </div>
                <div>
                  <label className="label">State *</label>
                  <input {...register('state')} className="input uppercase" placeholder="OR" maxLength={2} />
                  {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state.message}</p>}
                </div>
                <div>
                  <label className="label">Region *</label>
                  <select {...register('region')} className="input">
                    <option value="">Select...</option>
                    {US_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.region && <p className="text-xs text-red-500 mt-1">{errors.region.message}</p>}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Founded year</label>
                  <input {...register('founded_year')} type="number" className="input" placeholder="2009" />
                </div>
                <div>
                  <label className="label">Employees</label>
                  <select {...register('employee_count')} className="input">
                    <option value="">Select...</option>
                    <option>1-10</option>
                    <option>11-50</option>
                    <option>51-200</option>
                    <option>200+</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Website</label>
                <input {...register('website')} type="url" className="input" placeholder="https://yourcompany.com" />
                {errors.website && <p className="text-xs text-red-500 mt-1">{errors.website.message}</p>}
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="card p-7">
            <h2 className="font-display font-semibold text-lg text-charcoal mb-5">Contact Info</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Contact name</label>
                <input {...register('contact_name')} className="input" placeholder="Sarah Holloway" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Contact email *</label>
                  <input {...register('contact_email')} type="email" className="input" placeholder="sarah@company.com" />
                  {errors.contact_email && <p className="text-xs text-red-500 mt-1">{errors.contact_email.message}</p>}
                </div>
                <div>
                  <label className="label">Phone</label>
                  <input {...register('contact_phone')} type="tel" className="input" placeholder="(541) 555-0100" />
                </div>
              </div>
            </div>
          </div>

          {/* Operational */}
          <div className="card p-7">
            <h2 className="font-display font-semibold text-lg text-charcoal mb-5">Operations</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Typical lead time (weeks)</label>
                  <input {...register('typical_lead_time_weeks')} type="number" className="input" placeholder="12" />
                </div>
                <div>
                  <label className="label">Minimum order size</label>
                  <input {...register('min_order_size')} className="input" placeholder="2,000 SF" />
                </div>
              </div>
              <div>
                <label className="label">Service area notes</label>
                <textarea {...register('service_area_notes')} rows={2} className="input resize-none"
                  placeholder="Primary service area: Pacific Northwest. National shipping for large projects." />
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input {...register('ships_nationally')} type="checkbox"
                  className="w-4 h-4 rounded border-[#D4C4B0] text-forest-600 focus:ring-forest-500" />
                <span className="text-sm font-medium text-charcoal">Ships nationally</span>
              </label>
            </div>
          </div>

          {/* Offerings */}
          <div className="card p-7">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-semibold text-lg text-charcoal">Products and Species</h2>
              <button
                type="button"
                onClick={() => append({ product_type: '', species: '', grade: '' })}
                className="btn-ghost text-sm gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>
            {errors.offerings?.root && (
              <p className="text-xs text-red-500 mb-3">{errors.offerings.root.message}</p>
            )}
            <div className="space-y-3">
              {fields.map((field, i) => (
                <div key={field.id} className="grid grid-cols-7 gap-2 items-start">
                  <div className="col-span-2">
                    <select {...register(`offerings.${i}.product_type`)} className="input text-sm">
                      <option value="">Product...</option>
                      {PRODUCT_TYPES.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                  <div className="col-span-3">
                    <select {...register(`offerings.${i}.species`)} className="input text-sm">
                      <option value="">Species...</option>
                      {SPECIES_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="col-span-1">
                    <select {...register(`offerings.${i}.grade`)} className="input text-sm">
                      <option value="">Grade</option>
                      {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div>
                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(i)}
                        className="p-2.5 text-[#A8937E] hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="card p-7">
            <h2 className="font-display font-semibold text-lg text-charcoal mb-5">Certifications</h2>
            <div className="flex flex-wrap gap-2">
              {CERTIFICATIONS.map(cert => (
                <button
                  key={cert}
                  type="button"
                  onClick={() => toggleCert(cert)}
                  className={cn(
                    'text-sm px-4 py-2 rounded-lg border font-medium transition-all duration-150',
                    selectedCerts?.includes(cert)
                      ? 'bg-forest-600 border-forest-600 text-white'
                      : 'bg-white border-[#E0D5C8] text-bark-700 hover:border-forest-400'
                  )}
                >
                  {cert}
                </button>
              ))}
            </div>
          </div>

          {serverError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{serverError}</p>
          )}

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center h-12 text-base">
            {isSubmitting ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
            ) : 'Submit listing for review'}
          </button>

          <p className="text-xs text-[#A8937E] text-center">
            Free listings are reviewed within 1 business day. By submitting you agree to our terms of service.
          </p>
        </form>
      </div>
    </div>
  )
}
