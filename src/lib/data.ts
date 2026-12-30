import { todayISO } from './storage'
import type { Campus, Founder, Offer, Stage } from './types'

export const STAGE_META: Record<
  Stage,
  { step: string; hint: string }
> = {
  'Reach Out': { step: '01', hint: 'Prospects to contact' },
  Introduction: { step: '02', hint: 'Call or meeting booked' },
  'NDA signed': { step: '03', hint: 'Commercial terms can open' },
  'Advanced Conversation': { step: '04', hint: 'Fit, pilots, agreement' },
  Onboarded: { step: '05', hint: 'Residency started' },
}

export const CAMPUS_META: Record<Campus, string> = {
  'San Jose': 'Silicon Valley HQ',
  Mumbai: 'India',
  Dubai: 'Middle East',
  Singapore: 'Southeast Asia',
  London: 'UK & Europe',
  Sydney: 'Australia',
}

export const OFFER_BLURBS: Record<Offer, string> = {
  'Limited Partners Consortium':
    'Partner products and services, pooled and deployed as credits to prove the venture.',
  'Customer network exposure':
    'Meet network businesses. No revenue, no share. Commercial terms shared under NDA.',
  'Free university HQ':
    'Desks at a CalMU location under a separate agreement, free until revenue share begins.',
  'Silicon Valley stage':
    'Host a signature event series at the Incubator. We run rooms, registration, and promotion.',
  'Proof for investors':
    'Case studies from pilots, published with consent, plus investor introductions and mentoring.',
  'Student talent exposure':
    'Meet CalMU students in AI and business who can support research, pilots, and launches.',
}

export const PITCH_POINTS = [
  {
    title: 'Limited Partners Consortium',
    body: 'Partner products and services, pooled and deployed alongside the founder as credits to prove the venture.',
  },
  {
    title: 'Customer network exposure',
    body: 'Meet our networks’ businesses. No revenue, no share. Commercial terms are shared under NDA.',
  },
  {
    title: 'Free university HQ',
    body: 'Desks at a CalMU location under a separate agreement, free until revenue share begins.',
  },
  {
    title: 'Your own Silicon Valley stage',
    body: 'Host a signature event series at the Incubator. We run the rooms, registration, and promotion.',
  },
  {
    title: 'Proof for investors',
    body: 'Case studies from pilots, published with consent, plus investor introductions and mentoring.',
  },
  {
    title: 'Student talent exposure',
    body: 'Meet CalMU students in AI and business who can support research, pilots, and launches.',
  },
]

export function emptyDraft(): Omit<Founder, 'id' | 'activities' | 'createdAt' | 'updatedAt'> {
  return {
    name: '',
    company: '',
    role: '',
    email: '',
    phone: '',
    website: '',
    city: '',
    campuses: ['San Jose'],
    offers: [],
    stage: 'Reach Out',
    source: 'LinkedIn',
    priority: 'Medium',
    lastContact: todayISO(),
    nextFollowUp: '',
    notes: '',
    isSample: false,
  }
}
