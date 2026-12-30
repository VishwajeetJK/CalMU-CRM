export const STAGES = [
  'Reach Out',
  'Introduction',
  'NDA signed',
  'Advanced Conversation',
  'Onboarded',
] as const

export type Stage = (typeof STAGES)[number]

export const CAMPUSES = [
  'San Jose',
  'Mumbai',
  'Dubai',
  'Singapore',
  'London',
  'Sydney',
] as const

export type Campus = (typeof CAMPUSES)[number]

export const OFFERS = [
  'Limited Partners Consortium',
  'Customer network exposure',
  'Free university HQ',
  'Silicon Valley stage',
  'Proof for investors',
  'Student talent exposure',
] as const

export type Offer = (typeof OFFERS)[number]

export const SOURCES = [
  'LinkedIn',
  'YC F26',
  'Referral',
  'Event',
  'Cold outreach',
  'Campus',
  'Other',
] as const

export type Source = (typeof SOURCES)[number]

export const PRIORITIES = ['High', 'Medium', 'Low'] as const
export type Priority = (typeof PRIORITIES)[number]

export const ACTIVITY_TYPES = ['Email', 'Call', 'Meeting', 'Note', 'Stage change'] as const
export type ActivityType = (typeof ACTIVITY_TYPES)[number]

export type Activity = {
  id: string
  date: string
  type: ActivityType
  text: string
}

export type TeamMember = {
  name: string
  role: string
  bio: string
  linkedin: string
  twitter: string
}

export type CompanyProfile = {
  description: string
  ycUrl: string
  teamSize: number | null
  categories: string
  markets: string
  team: TeamMember[]
}

export type Founder = {
  profile?: CompanyProfile
  id: string
  name: string
  company: string
  role: string
  email: string
  phone: string
  website: string
  city: string
  campuses: Campus[]
  offers: Offer[]
  stage: Stage
  source: Source
  priority: Priority
  lastContact: string
  nextFollowUp: string
  notes: string
  activities: Activity[]
  isSample: boolean
  createdAt: string
  updatedAt: string
}

export type FounderDraft = Omit<Founder, 'id' | 'activities' | 'createdAt' | 'updatedAt' | 'isSample'> & {
  isSample?: boolean
}

export type ViewMode = 'pipeline' | 'directory'
