import companies from './ycF26.json'
import { loadFounders, saveFounders } from './storage'
import type { Founder } from './types'

const IMPORT_KEY = 'calmu-founder-crm-import-yc-f26'
const CLEANUP_KEY = 'calmu-founder-crm-cleanup-yc-f26-no-founders'
const NO_FOUNDERS_IDS = new Set(['yc-33243', 'yc-35951', 'yc-36378', 'yc-36514', 'yc-36081', 'yc-34899'])

function domain(url: string) {
  return url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split(/[/?#]/)[0]
}

export function toYcFounder(id: string, now: string): Founder | undefined {
  const company = companies.find((item) => item.id === id)
  return company ? toFounder(company, now) : undefined
}

function toFounder(company: (typeof companies)[number], now: string): Founder {
  const { id, company: name, website, city, ...profile } = company
  const lead = profile.team[0]
  return {
    id,
    name: lead?.name ?? 'Founder not listed',
    company: name,
    role: lead?.role ?? '',
    email: '',
    phone: '',
    website,
    city,
    campuses: [],
    offers: [],
    stage: 'Reach Out',
    source: 'YC F26',
    priority: 'Medium',
    lastContact: '',
    nextFollowUp: '',
    notes: '',
    profile,
    activities: [
      { id: `${id}-import`, date: now, type: 'Note', text: 'Imported from YC F26 Demo Day at Reach Out.' },
    ],
    isSample: false,
    createdAt: now,
    updatedAt: now,
  }
}

// Removes previously imported companies that still have no known founder.
function dropUnknownFounders(founders: Founder[]) {
  if (localStorage.getItem(CLEANUP_KEY)) return founders
  const kept = founders.filter(
    (founder) => !(NO_FOUNDERS_IDS.has(founder.id) && founder.name === 'Founder not listed'),
  )
  saveFounders(kept)
  localStorage.setItem(CLEANUP_KEY, new Date().toISOString())
  return kept
}

// Runs once per browser so removed or edited records stay that way.
export function loadWithImport(): Founder[] {
  const existing = dropUnknownFounders(loadFounders())
  if (localStorage.getItem(IMPORT_KEY)) return existing

  const ids = new Set(existing.map((founder) => founder.id))
  const domains = new Set(existing.filter((founder) => !founder.isSample).map((founder) => domain(founder.website)))
  domains.delete('')
  const now = new Date().toISOString()
  const added = companies
    .filter((company) => !ids.has(company.id) && !domains.has(domain(company.website)))
    .map((company) => toFounder(company, now))
  const merged = [...existing, ...added]
  saveFounders(merged)
  localStorage.setItem(IMPORT_KEY, now)
  return merged
}
