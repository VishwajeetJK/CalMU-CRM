import roster from './pipelineRoster.json'
import { emptyDraft } from './data'
import { saveFounders } from './storage'
import type { Founder, Priority, Stage } from './types'
import { toYcFounder } from './ycImport'
import ycCompanies from './ycF26.json'

const SYNC_KEY = 'calmu-founder-crm-sync-pipeline-2026-12-29'

type RosterRow = {
  company: string
  kind: string
  name: string
  role: string
  city: string
  stage: Stage
  description: string
  sectors: string
  focus: string
  website: string
  linkedin: string
  host: string
  priority: Priority
}

const EXTRA: Record<string, { email?: string; bio?: string; notes?: string[] }> = {
  'corgi.insure': {
    bio: 'Rishav works in Strategy & Special Projects at Corgi. His LinkedIn lists prior insurance roles at HDFC Life, Bajaj Life and Kotak Life, and a Columbia MBA.',
    notes: [
      'Sheet contact: Rishav Barman, core leadership team. He is not listed as a founder.',
      'Founders: Nico Laqua, CEO, and Emily Yuan, COO.',
      'Corgi Cafe is the company community space.',
    ],
  },
  'parityhq.ai': {
    email: 'rishi@parityhq.ai',
    bio: 'Rishi is listed as co-founder of a stealth AI startup. He previously worked as an analyst at 1585 Healthcare, and studied at Columbia and IIT Bombay.',
    notes: ['Contact listed on the Parity site: rishi@parityhq.ai'],
  },
  'vignesh acctech': {
    notes: ['Stealth company. The pipeline sheet lists no website or LinkedIn.'],
  },
}

function host(url: string) {
  return url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split(/[/?#]/)[0]
}

function keyFor(row: RosterRow) {
  return row.host || row.company.trim().toLowerCase()
}

function slugFor(row: RosterRow) {
  return keyFor(row).replace(/[^a-z0-9]+/g, '-')
}

function ycIdFor(row: RosterRow) {
  return ycCompanies.find((company) => host(company.website) === row.host)?.id
}

function applyRow(founder: Founder, row: RosterRow, now: string): Founder {
  const stageChanged = founder.stage !== row.stage
  const lead = founder.profile?.team[0]
  const profile = founder.profile
    ? {
        ...founder.profile,
        description: row.description || founder.profile.description,
        categories: row.sectors || founder.profile.categories,
        team: (founder.profile.team.length ? founder.profile.team : [{ name: '', role: '', bio: '', linkedin: '', twitter: '' }]).map(
          (member, index) =>
            index === 0
              ? {
                  ...member,
                  name: row.name || member.name,
                  role: row.role || member.role,
                  linkedin: row.linkedin || member.linkedin,
                }
              : member,
        ),
      }
    : {
        description: row.description,
        ycUrl: '',
        teamSize: null,
        categories: row.kind === 'Investor' ? 'Investor, Venture Capital' : row.sectors,
        markets: '',
        team: [
          {
            name: row.name,
            role: row.role,
            bio: lead?.bio ?? '',
            linkedin: row.linkedin,
            twitter: '',
          },
        ],
      }

  return {
    ...founder,
    name: row.name || founder.name,
    role: row.role || founder.role,
    company: row.company,
    website: row.website || founder.website,
    city: row.city || founder.city,
    stage: row.stage,
    priority: row.priority,
    profile,
    updatedAt: now,
    activities: stageChanged
      ? [
          {
            id: `${founder.id}-sheet-stage`,
            date: now,
            type: 'Stage change',
            text: `Moved from ${founder.stage} to ${row.stage} to match the 29 December 2026 pipeline sheet.`,
          },
          ...founder.activities,
        ]
      : founder.activities,
  }
}

function createRow(row: RosterRow, now: string): Founder {
  const extra = EXTRA[keyFor(row)] ?? {}
  const ycId = row.host ? ycIdFor(row) : undefined
  const base = (ycId && toYcFounder(ycId, now)) || {
    ...emptyDraft(),
    id: `sheet-${slugFor(row)}`,
    stage: row.stage,
    name: row.name,
    role: row.role,
    company: row.company,
    website: row.website,
    city: row.city,
    campuses: [],
    source: 'Other',
    lastContact: '',
    notes: extra.notes?.join('\n') ?? '',
    email: extra.email ?? '',
    profile: {
      description: row.description,
      ycUrl: '',
      teamSize: null,
      categories: row.kind === 'Investor' ? 'Investor, Venture Capital' : row.sectors,
      markets: '',
      team: [
        {
          name: row.name,
          role: row.role,
          bio: extra.bio ?? '',
          linkedin: row.linkedin,
          twitter: '',
        },
      ],
    },
    activities: [
      {
        id: `sheet-${slugFor(row)}-import`,
        date: now,
        type: 'Note' as const,
        text: `Added from the 29 December 2026 pipeline sheet at ${row.stage}.`,
      },
    ],
    isSample: false,
    createdAt: now,
    updatedAt: now,
  }

  const next = applyRow(
    {
      ...base,
      email: base.email || extra.email || '',
      notes: base.notes || extra.notes?.join('\n') || '',
      profile: base.profile
        ? {
            ...base.profile,
            team: base.profile.team.map((member, index) =>
              index === 0 && extra.bio && !member.bio ? { ...member, bio: extra.bio } : member,
            ),
          }
        : base.profile,
    },
    row,
    now,
  )
  return next
}

const REPAIR_KEY = 'calmu-founder-crm-sync-pipeline-2026-12-29-repair'

// New sheet records were created at Reach Out, then immediately logged a stage move.
function repairSheetActivities(founders: Founder[]): Founder[] {
  if (localStorage.getItem(REPAIR_KEY)) return founders

  const next = founders.map((founder) => {
    if (!founder.id.startsWith('sheet-')) return founder
    const activities = founder.activities.filter((activity) => !activity.id.endsWith('-sheet-stage'))
    return activities.length === founder.activities.length ? founder : { ...founder, activities }
  })
  saveFounders(next)
  localStorage.setItem(REPAIR_KEY, new Date().toISOString())
  return next
}

// Aligns the saved pipeline with the 29 December 2026 sheet, once per browser.
export function syncPipelineSheet(founders: Founder[]): Founder[] {
  if (localStorage.getItem(SYNC_KEY)) return repairSheetActivities(founders)

  const now = new Date().toISOString()
  const rows = roster as RosterRow[]
  const used = new Set<string>()
  const next: Founder[] = []

  for (const row of rows) {
    const match = founders.find((founder) => {
      if (used.has(founder.id)) return false
      if (row.host && host(founder.website) === row.host) return true
      return founder.company.trim().toLowerCase() === row.company.trim().toLowerCase()
    })
    if (match) {
      used.add(match.id)
      next.push(applyRow(match, row, now))
    } else {
      next.push(createRow(row, now))
    }
  }

  saveFounders(next)
  localStorage.setItem(SYNC_KEY, now)
  return next
}
