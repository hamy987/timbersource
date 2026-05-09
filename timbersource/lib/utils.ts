import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function formatLeadTime(weeks: number | null): string {
  if (!weeks) return 'Contact for lead time'
  if (weeks <= 4) return `${weeks} weeks (fast)`
  if (weeks <= 12) return `${weeks} weeks`
  return `${weeks} weeks (${Math.round(weeks / 4)} months)`
}

export function formatSince(year: number | null): string {
  if (!year) return ''
  return `Est. ${year}`
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? `${count} ${singular}` : `${count} ${plural ?? singular + 's'}`
}
