'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle, Loader2 } from 'lucide-react'

const schema = z.object({
  senderName:      z.string().min(2, 'Name is required'),
  senderEmail:     z.string().email('Valid email required'),
  senderCompany:   z.string().optional(),
  senderRole:      z.string().optional(),
  senderPhone:     z.string().optional(),
  message:         z.string().min(10, 'Message must be at least 10 characters'),
  projectName:     z.string().optional(),
  projectLocation: z.string().optional(),
  targetDelivery:  z.string().optional(),
  budgetRange:     z.string().optional(),
})

type FormData = z.infer<typeof schema>

interface ContactFormProps {
  supplierId: string
  supplierEmail: string
  supplierName: string
}

export default function ContactForm({ supplierId, supplierEmail, supplierName }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setServerError('')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          supplierId,
          supplierEmail,
          supplierName,
        }),
      })
      if (!res.ok) {
        const json = await res.json()
        throw new Error(json?.error ?? 'Failed to send')
      }
      setSubmitted(true)
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-6">
        <div className="w-12 h-12 bg-forest-50 rounded-full flex items-center justify-center mx-auto mb-3">
          <CheckCircle className="w-6 h-6 text-forest-600" />
        </div>
        <h4 className="font-semibold text-charcoal mb-1">Inquiry sent!</h4>
        <p className="text-sm text-[#7A6A58]">
          {supplierName} will be in touch at your email address.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Your name *</label>
          <input {...register('senderName')} className="input" placeholder="Jane Smith" />
          {errors.senderName && <p className="text-xs text-red-500 mt-1">{errors.senderName.message}</p>}
        </div>
        <div>
          <label className="label">Email *</label>
          <input {...register('senderEmail')} type="email" className="input" placeholder="jane@firm.com" />
          {errors.senderEmail && <p className="text-xs text-red-500 mt-1">{errors.senderEmail.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Company</label>
          <input {...register('senderCompany')} className="input" placeholder="Smith Architects" />
        </div>
        <div>
          <label className="label">Role</label>
          <select {...register('senderRole')} className="input">
            <option value="">Select...</option>
            <option>Architect</option>
            <option>General Contractor</option>
            <option>Developer</option>
            <option>Structural Engineer</option>
            <option>Owner</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label">Phone</label>
        <input {...register('senderPhone')} type="tel" className="input" placeholder="(503) 555-0100" />
      </div>

      <hr className="border-[#F0E8DC]" />

      <div>
        <label className="label">Project name</label>
        <input {...register('projectName')} className="input" placeholder="Elm Street Mixed-Use" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Location</label>
          <input {...register('projectLocation')} className="input" placeholder="Portland, OR" />
        </div>
        <div>
          <label className="label">Target delivery</label>
          <input {...register('targetDelivery')} className="input" placeholder="Q2 2026" />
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

      <div>
        <label className="label">Message *</label>
        <textarea
          {...register('message')}
          rows={4}
          className="input resize-none"
          placeholder="Describe your project and what you're looking for..."
        />
        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
      </div>

      {serverError && (
        <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full justify-center"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : 'Send inquiry'}
      </button>

      <p className="text-2xs text-[#A8937E] text-center">
        Your message goes directly to the supplier. TimberSource does not share your email.
      </p>
    </form>
  )
}
