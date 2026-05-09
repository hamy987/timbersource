"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import {
  PRODUCT_TYPES,
  SPECIES_LIST,
  GRADES,
  CERTIFICATIONS,
  US_REGIONS,
  ProductType,
  SpeciesType,
  GradeType,
  CertificationType,
  USRegion,
} from "@/types";

const offeringSchema = z.object({
  product_type: z.string().min(1),
  species: z.array(z.string()).min(1, "Select at least one species"),
  grades: z.array(z.string()).optional(),
  min_order_mbf: z.number().optional().nullable(),
  lead_time_weeks_min: z.number().min(1).optional().nullable(),
  lead_time_weeks_max: z.number().min(1).optional().nullable(),
  notes: z.string().optional(),
});

const formSchema = z.object({
  name: z.string().min(2),
  tagline: z.string().max(120).optional(),
  description: z.string().min(20),
  city: z.string().min(2),
  state: z.string().length(2),
  website_url: z.string().url().optional().or(z.literal("")),
  contact_email: z.string().email(),
  contact_phone: z.string().optional(),
  ships_nationally: z.boolean(),
  regions_served: z.array(z.string()),
  offerings: z.array(offeringSchema).min(1, "Add at least one product offering"),
  certifications: z.array(z.string()),
});

type FormValues = z.infer<typeof formSchema>;

export default function EditListingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [supplierId, setSupplierId] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ships_nationally: false,
      regions_served: [],
      certifications: [],
      offerings: [{ product_type: "", species: [], grades: [] }],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "offerings" });

  const watchRegions = watch("regions_served");
  const watchCerts = watch("certifications");

  useEffect(() => {
    // In production: fetch current supplier data for the authenticated user
    // For now, simulate loaded state
    setTimeout(() => setLoading(false), 500);
  }, []);

  const toggleRegion = (region: string) => {
    const current = watchRegions ?? [];
    setValue(
      "regions_served",
      current.includes(region) ? current.filter((r) => r !== region) : [...current, region]
    );
  };

  const toggleCert = (cert: string) => {
    const current = watchCerts ?? [];
    setValue(
      "certifications",
      current.includes(cert) ? current.filter((c) => c !== cert) : [...current, cert]
    );
  };

  const toggleOfferingSpecies = (index: number, species: string) => {
    const current = watch(`offerings.${index}.species`) ?? [];
    setValue(
      `offerings.${index}.species`,
      current.includes(species) ? current.filter((s) => s !== species) : [...current, species]
    );
  };

  const onSubmit = async (data: FormValues) => {
    setSaving(true);
    setError(null);
    try {
      const endpoint = supplierId ? `/api/dashboard/suppliers/${supplierId}` : "/api/dashboard/suppliers";
      const method = supplierId ? "PATCH" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      setSuccess(true);
      setTimeout(() => router.push("/dashboard"), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container py-16 text-center">
        <div className="animate-spin w-8 h-8 border-2 border-forest-600 border-t-transparent rounded-full mx-auto" />
        <p className="mt-4 text-bark-500">Loading your listing...</p>
      </div>
    );
  }

  if (success) {
    return (
      <div className="page-container py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-forest-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-forest-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-display font-semibold text-bark-900">Changes saved!</h2>
        <p className="mt-2 text-bark-500">Redirecting to your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="page-container py-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard" className="text-bark-400 hover:text-bark-600">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-display font-semibold text-bark-900">Edit your listing</h1>
            <p className="text-sm text-bark-500 mt-0.5">Keep your profile up to date so buyers can find you.</p>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Company Info */}
          <div className="card p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-bark-900">Company information</h2>
            <div>
              <label className="label">Company name *</label>
              <input {...register("name")} className="input" placeholder="Cascadia Mass Timber" />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
            </div>
            <div>
              <label className="label">Tagline <span className="text-bark-400">(120 chars max)</span></label>
              <input {...register("tagline")} className="input" placeholder="Premium Douglas Fir CLT from the Pacific Northwest" />
            </div>
            <div>
              <label className="label">Description *</label>
              <textarea
                {...register("description")}
                rows={4}
                className="input resize-none"
                placeholder="Tell buyers about your company, production capacity, specialty products, and what makes you different..."
              />
              {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>}
            </div>
          </div>

          {/* Contact & Location */}
          <div className="card p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-bark-900">Contact and location</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">City *</label>
                <input {...register("city")} className="input" placeholder="Eugene" />
              </div>
              <div>
                <label className="label">State (2-letter) *</label>
                <input {...register("state")} maxLength={2} className="input uppercase" placeholder="OR" />
              </div>
            </div>
            <div>
              <label className="label">Contact email *</label>
              <input {...register("contact_email")} type="email" className="input" placeholder="sales@yourcompany.com" />
              {errors.contact_email && <p className="mt-1 text-xs text-red-600">{errors.contact_email.message}</p>}
            </div>
            <div>
              <label className="label">Phone</label>
              <input {...register("contact_phone")} type="tel" className="input" placeholder="(503) 555-0100" />
            </div>
            <div>
              <label className="label">Website</label>
              <input {...register("website_url")} type="url" className="input" placeholder="https://yourcompany.com" />
            </div>
          </div>

          {/* Service Area */}
          <div className="card p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-bark-900">Service area</h2>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" {...register("ships_nationally")} className="w-4 h-4 text-forest-600 rounded" />
              <span className="text-sm font-medium text-bark-700">Ships / delivers nationally</span>
            </label>
            <div>
              <label className="label mb-2">Regions served</label>
              <div className="flex flex-wrap gap-2">
                {US_REGIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => toggleRegion(r)}
                    className={`badge transition-all ${
                      watchRegions?.includes(r)
                        ? "bg-forest-700 text-white border-forest-700"
                        : "bg-parchment-100 text-bark-600 border-parchment-200 hover:border-forest-300"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-bark-900">Products and species</h2>
              <button
                type="button"
                onClick={() => append({ product_type: "", species: [], grades: [] })}
                className="btn-ghost text-sm"
              >
                + Add product
              </button>
            </div>

            {fields.map((field, index) => (
              <div key={field.id} className="border border-parchment-200 rounded-xl p-4 space-y-4 bg-parchment-50">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-bark-700">Product {index + 1}</span>
                  {fields.length > 1 && (
                    <button type="button" onClick={() => remove(index)} className="text-xs text-red-500 hover:text-red-700">
                      Remove
                    </button>
                  )}
                </div>
                <div>
                  <label className="label">Product type *</label>
                  <select {...register(`offerings.${index}.product_type`)} className="input">
                    <option value="">Select product type</option>
                    {PRODUCT_TYPES.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Species available *</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {SPECIES_LIST.slice(0, 8).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleOfferingSpecies(index, s)}
                        className={`badge text-xs transition-all ${
                          watch(`offerings.${index}.species`)?.includes(s)
                            ? "bg-timber-600 text-white border-timber-600"
                            : "bg-white text-bark-600 border-parchment-200 hover:border-timber-300"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Min lead (weeks)</label>
                    <input
                      type="number"
                      {...register(`offerings.${index}.lead_time_weeks_min`, { valueAsNumber: true })}
                      className="input"
                      placeholder="8"
                    />
                  </div>
                  <div>
                    <label className="label">Max lead (weeks)</label>
                    <input
                      type="number"
                      {...register(`offerings.${index}.lead_time_weeks_max`, { valueAsNumber: true })}
                      className="input"
                      placeholder="14"
                    />
                  </div>
                </div>
                <div>
                  <label className="label">Notes</label>
                  <input {...register(`offerings.${index}.notes`)} className="input" placeholder="E.g. custom sizes available, FSC chain of custody" />
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="card p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-bark-900">Certifications</h2>
            <div className="flex flex-wrap gap-2">
              {CERTIFICATIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggleCert(c)}
                  className={`badge transition-all ${
                    watchCerts?.includes(c)
                      ? "bg-forest-700 text-white border-forest-700"
                      : "bg-parchment-100 text-bark-600 border-parchment-200 hover:border-forest-300"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Link href="/dashboard" className="btn-ghost">
              Cancel
            </Link>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
