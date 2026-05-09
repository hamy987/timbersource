// ============================================================
// TimberSource -- Core Types
// ============================================================

export type ProductType = 'CLT' | 'Glulam' | 'NLT' | 'DLT' | 'LVL' | 'LSL' | 'Mass Plywood' | 'Timber Frame'

export type SpeciesType =
  | 'Douglas Fir'
  | 'Southern Yellow Pine'
  | 'Spruce-Pine-Fir'
  | 'Western Hemlock'
  | 'Alaskan Yellow Cedar'
  | 'Engelmann Spruce'
  | 'Ponderosa Pine'
  | 'White Oak'
  | 'Hard Maple'
  | 'Radiata Pine'
  | 'Yellow Poplar'
  | 'Western Red Cedar'

export type GradeType =
  | 'V1' | 'V2' | 'V3' | 'V4'
  | 'E1' | 'E2' | 'E3'
  | '24F-V4' | '24F-V8'
  | 'Select Structural'
  | 'No. 1'
  | 'No. 2'
  | 'Industrial'

export type CertificationType = 'FSC' | 'SFI' | 'PEFC' | 'APA EWS' | 'CCMC' | 'ICC-ES'

export type USRegion =
  | 'Northwest'
  | 'Southwest'
  | 'Mountain West'
  | 'Midwest'
  | 'Southeast'
  | 'Northeast'
  | 'Mid-Atlantic'
  | 'National'

export type SubscriptionTier = 'free' | 'pro' | 'featured'

// ============================================================
// Database row types
// ============================================================

export interface Supplier {
  id: string
  owner_id: string | null

  name: string
  slug: string
  tagline: string | null
  description: string | null
  logo_url: string | null
  cover_image_url: string | null
  website: string | null

  city: string
  state: string
  region: USRegion

  contact_name: string | null
  contact_email: string
  contact_phone: string | null

  founded_year: number | null
  employee_count: string | null
  min_order_size: string | null
  typical_lead_time_weeks: number | null
  ships_nationally: boolean
  service_area_notes: string | null

  subscription_tier: SubscriptionTier
  is_featured: boolean
  featured_until: string | null
  lead_count: number

  is_active: boolean
  is_verified: boolean
  created_at: string
  updated_at: string
}

export interface SupplierOffering {
  id: string
  supplier_id: string
  product_type: ProductType
  species: SpeciesType
  grade: GradeType | null
  notes: string | null
  created_at: string
}

export interface SupplierCertification {
  id: string
  supplier_id: string
  certification: CertificationType
  cert_number: string | null
  expires_at: string | null
  created_at: string
}

export interface Lead {
  id: string
  supplier_id: string

  sender_name: string
  sender_email: string
  sender_company: string | null
  sender_phone: string | null
  sender_role: string | null

  message: string
  project_name: string | null
  project_location: string | null
  project_sqft: number | null
  desired_products: string[] | null
  target_species: string[] | null
  required_certs: string[] | null
  target_delivery: string | null
  budget_range: string | null

  is_read: boolean
  created_at: string
}

// ============================================================
// Aggregated / view types
// ============================================================

export interface SupplierWithDetails extends Supplier {
  offerings: SupplierOffering[]
  certifications: SupplierCertification[]
  // Convenience arrays (from view or aggregation)
  products?: string[]
  species?: string[]
  grades?: string[]
  certs?: string[]
}

// ============================================================
// Search / filter types
// ============================================================

export interface SupplierFilters {
  query?: string
  products?: ProductType[]
  species?: SpeciesType[]
  grades?: GradeType[]
  certifications?: CertificationType[]
  regions?: USRegion[]
  shipsNationally?: boolean
}

// ============================================================
// Project match types
// ============================================================

export interface ProjectSpec {
  projectName: string
  projectLocation: string
  projectSqft?: number
  desiredProducts: ProductType[]
  targetSpecies: SpeciesType[]
  requiredCerts: CertificationType[]
  targetRegions: USRegion[]
  targetDelivery: string
  budgetRange: string
  notes: string
}

export interface MatchedSupplier {
  supplier: SupplierWithDetails
  matchScore: number
  matchReasons: string[]
}

// ============================================================
// Form types
// ============================================================

export interface ContactFormData {
  senderName: string
  senderEmail: string
  senderCompany?: string
  senderPhone?: string
  senderRole?: string
  message: string
  projectName?: string
  projectLocation?: string
  projectSqft?: number
  desiredProducts?: string[]
  targetDelivery?: string
  budgetRange?: string
}

export interface SupplierFormData {
  name: string
  tagline?: string
  description?: string
  city: string
  state: string
  region: USRegion
  contactName?: string
  contactEmail: string
  contactPhone?: string
  website?: string
  foundedYear?: number
  employeeCount?: string
  minOrderSize?: string
  typicalLeadTimeWeeks?: number
  shipsNationally: boolean
  serviceAreaNotes?: string
  offerings: Array<{
    productType: ProductType
    species: SpeciesType
    grade?: GradeType
  }>
  certifications: CertificationType[]
}

// ============================================================
// Constants
// ============================================================

export const PRODUCT_TYPES: ProductType[] = [
  'CLT', 'Glulam', 'NLT', 'DLT', 'LVL', 'LSL', 'Mass Plywood', 'Timber Frame'
]

export const SPECIES_LIST: SpeciesType[] = [
  'Douglas Fir',
  'Southern Yellow Pine',
  'Spruce-Pine-Fir',
  'Western Hemlock',
  'Alaskan Yellow Cedar',
  'Engelmann Spruce',
  'Ponderosa Pine',
  'White Oak',
  'Hard Maple',
  'Radiata Pine',
  'Yellow Poplar',
  'Western Red Cedar',
]

export const GRADES: GradeType[] = [
  'V1', 'V2', 'V3', 'V4',
  'E1', 'E2', 'E3',
  '24F-V4', '24F-V8',
  'Select Structural', 'No. 1', 'No. 2', 'Industrial',
]

export const CERTIFICATIONS: CertificationType[] = [
  'FSC', 'SFI', 'PEFC', 'APA EWS', 'CCMC', 'ICC-ES'
]

export const US_REGIONS: USRegion[] = [
  'Northwest', 'Southwest', 'Mountain West', 'Midwest',
  'Southeast', 'Northeast', 'Mid-Atlantic', 'National',
]

export const PRODUCT_DESCRIPTIONS: Record<ProductType, string> = {
  'CLT': 'Cross-Laminated Timber',
  'Glulam': 'Glue-Laminated Timber',
  'NLT': 'Nail-Laminated Timber',
  'DLT': 'Dowel-Laminated Timber',
  'LVL': 'Laminated Veneer Lumber',
  'LSL': 'Laminated Strand Lumber',
  'Mass Plywood': 'Mass Plywood Panel',
  'Timber Frame': 'Heavy Timber Frame',
}

export const CERT_COLORS: Record<CertificationType, string> = {
  'FSC':     'bg-forest-100 text-forest-700 border-forest-200',
  'SFI':     'bg-timber-100 text-timber-700 border-timber-200',
  'PEFC':    'bg-green-100 text-green-700 border-green-200',
  'APA EWS': 'bg-blue-100 text-blue-700 border-blue-200',
  'CCMC':    'bg-purple-100 text-purple-700 border-purple-200',
  'ICC-ES':  'bg-amber-100 text-amber-700 border-amber-200',
}

export const REGION_STATES: Record<USRegion, string[]> = {
  'Northwest':     ['WA', 'OR', 'ID'],
  'Southwest':     ['CA', 'AZ', 'NM', 'NV'],
  'Mountain West': ['CO', 'UT', 'MT', 'WY'],
  'Midwest':       ['IL', 'WI', 'MN', 'MI', 'OH', 'IN', 'IA', 'MO', 'ND', 'SD', 'NE', 'KS'],
  'Southeast':     ['FL', 'GA', 'AL', 'MS', 'SC', 'NC', 'TN', 'AR', 'LA', 'KY', 'WV', 'VA'],
  'Northeast':     ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA'],
  'Mid-Atlantic':  ['MD', 'DE', 'DC', 'VA'],
  'National':      [],
}
