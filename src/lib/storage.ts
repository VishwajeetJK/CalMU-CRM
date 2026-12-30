import type { Founder } from './types'

const STORAGE_KEY = 'calmu-founder-crm-v1'

// Leftover demo records from initial testing, including ones whose sample flag was cleared.
function isLeftoverSample(founder: Founder) {
  return (
    founder.isSample ||
    founder.id.startsWith('sample-') ||
    founder.id === '41641454-8150-4b32-8f63-ddc15997f2b4'
  )
}

export function loadFounders(): Founder[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Founder[]
    return Array.isArray(parsed) ? parsed.filter((founder) => !isLeftoverSample(founder)) : []
  } catch {
    return []
  }
}

export function saveFounders(founders: Founder[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(founders))
}

export function createId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function safeUrl(value: string) {
  const url = value.trim()
  if (!url) return ''
  return /^https?:\/\//i.test(url) ? url : `https://${url}`
}

export function todayISO() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatDate(value: string) {
  if (!value) return '—'
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatActivityDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function isFollowUpDue(founder: Founder) {
  if (!founder.nextFollowUp || founder.stage === 'Onboarded') return false
  return founder.nextFollowUp <= todayISO()
}

export function downloadCsv(founders: Founder[]) {
  const headers = [
    'Name',
    'Company',
    'Role',
    'Email',
    'Phone',
    'City',
    'Stage',
    'Priority',
    'Source',
    'Campuses',
    'Offers',
    'Last contact',
    'Next follow-up',
    'Notes',
    'Website',
    'Description',
    'YC profile',
    'Categories',
    'Markets',
    'All founders',
    'Founder LinkedIn',
  ]
  const rows = founders.map((founder) =>
    [
      founder.name,
      founder.company,
      founder.role,
      founder.email,
      founder.phone,
      founder.city,
      founder.stage,
      founder.priority,
      founder.source,
      founder.campuses.join('; '),
      founder.offers.join('; '),
      founder.lastContact,
      founder.nextFollowUp,
      founder.notes.replaceAll('\n', ' '),
      founder.website,
      founder.profile?.description ?? '',
      founder.profile?.ycUrl ?? '',
      founder.profile?.categories ?? '',
      founder.profile?.markets ?? '',
      founder.profile?.team.map((m) => `${m.name} (${m.role})`).join('; ') ?? '',
      founder.profile?.team.map((m) => m.linkedin).filter(Boolean).join('; ') ?? '',
    ]
      .map((cell) => `"${String(cell).replaceAll('"', '""')}"`)
      .join(','),
  )
  const blob = new Blob([[headers.join(','), ...rows].join('\n')], {
    type: 'text/csv;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'calmu-founder-pipeline.csv'
  link.click()
  URL.revokeObjectURL(url)
}
