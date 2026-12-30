import { emptyDraft } from './data'
import { saveFounders } from './storage'
import type { Founder } from './types'
import { syncPipelineSheet } from './pipelineSync'
import { loadWithImport, toYcFounder } from './ycImport'

type Seed = {
  slug: string
  company: string
  domain: string
  city: string
  name: string
  role: string
  bio: string
  linkedin: string
  email?: string
  twitter?: string
  description: string
  teamSize: number | null
  categories: string
  markets: string
  notes: string[]
}

const SEEDS: Seed[] = [
  {
    slug: 'axiom-studio',
    company: 'Axiom Studio',
    domain: 'axiomstudio.ai',
    city: 'San Jose',
    name: 'Ranjan Parthasarathy',
    role: 'Co-Founder & CEO',
    bio: 'Ranjan co-founded Axiom Studio and leads its product vision and engineering strategy. He was briefly CEO of Devtron in 2025, after serving as Chief Product and Technology Officer and a board member at Apica. Apica acquired his observability company LOGIQ.AI in 2023, and his earlier startup ClusterUP was acqui-hired by Nutanix, where he was a Technical Director. He also held engineering roles at Oracle and Sun Microsystems. He has an MS in Electrical Engineering from Stanford and a BTech in Computer Science and Engineering from IIT Kanpur.',
    linkedin: 'https://www.linkedin.com/in/ranjanp',
    description: 'AI code review and agents for secure software delivery',
    teamSize: 3,
    categories: 'B2B, Developer Tools, AI Governance',
    markets: 'Global',
    notes: [
      'Products: Vera (free AI code review) and VibeFlow (AI agents for planning, coding, testing and security). Also offers LLM and MCP gateways for enterprise AI governance.',
      'Co-founder: Bill L. Brown, Chief Revenue Officer.',
      'General contact: contactus@axiomstudio.ai',
      'Company LinkedIn: https://www.linkedin.com/company/axiomstudio-ai',
    ],
  },
  {
    slug: 'b21',
    company: 'B21.ai',
    domain: 'b21.ai',
    city: 'San Jose',
    name: 'Anil Pali',
    role: 'Co-Founder',
    bio: 'Anil co-founded B21.ai in 2025 and has more than 25 years of experience building enterprise software. He led engineering at Mondee AI Labs and Purplegrids, after more than 11 years at Apple, where he worked on App Store commerce and payments engineering and rose from architect to Senior Engineering Manager. Earlier, he consulted at Capgemini for Merrill Lynch and Discover, and at TCS for Qualcomm. He has a Master of Management Science in IT from Devi Ahilya Vishwavidyalaya and a BSc in Mathematics from Rani Durgavati Vishwavidyalaya.',
    linkedin: 'https://www.linkedin.com/in/anilpali',
    description: 'AI agents for small business growth and credit insights',
    teamSize: 5,
    categories: 'B2B, Fintech, Sales, AI Agents',
    markets: '',
    notes: [
      'Product: Goal-first AI agents that find ideal customers, track product-market fit and grow the sales pipeline for small and mid-sized businesses.',
      'Lending angle: Uses pipeline and receivables data to project demand 180 and 360 days out, giving lenders a forward-looking signal for credit underwriting.',
      'Anil is personally based in Cupertino. LinkedIn lists his B21.ai role in San Jose.',
    ],
  },
  {
    slug: 'pintel',
    company: 'Pintel.ai',
    domain: 'pintel.ai',
    city: 'San Francisco',
    name: 'Aman Garg',
    role: 'Co-Founder & CEO',
    bio: 'Aman co-founded Pintel and leads it as CEO. Before that, he led go-to-market for a new product analytics line at Whatfix that grew to $1M ARR. He was a payments product manager at Paytm and the first product manager at LambdaTest. Earlier, he co-founded Greymeter, a VC-backed career platform with a community of more than 150,000 students. He has a BTech from IIT Delhi.',
    linkedin: '',
    description: 'AI data and automation for go-to-market teams',
    teamSize: 22,
    categories: 'B2B, SaaS, Sales, AI',
    markets: '',
    notes: [
      'Product: Account discovery, buying signals, contact enrichment, prospect research and personalized outreach across business, government and education.',
      'Funding: $1M seed in July 2024, led by IvyCap Ventures.',
      'Offices: Headquartered in San Francisco, with a team in Bengaluru. Aman attended the TiE Silicon Valley Immersion Program in 2024.',
      'Team: Rohan Koundal is listed as CTO on LinkedIn. Original co-founder and CTO Nirmal Vatsyayan left in late 2024.',
      'General contact: data@pintel.ai',
      'Company LinkedIn: https://www.linkedin.com/company/pintelai',
    ],
  },
  {
    slug: 'openstages',
    company: 'OpenStages',
    domain: 'openstagesai.com',
    city: 'San Francisco',
    name: 'Toronto Duan',
    role: 'Co-Founder',
    bio: 'Toronto Duan co-founded OpenStages in 2026 after about seven years in strategy and operations across six countries. Most recently VP of Strategy & Operations at logistics company Artemis, Toronto previously worked in platform operations at Lalamove and held earlier roles at the United Nations (ESCAP), ByteDance and Mercedes-Benz. Toronto holds a master\'s in International Management and Sustainability from Sciences Po, a bachelor\'s in International Economics and Trade from Northeastern University in China, and a Stanford Ignite certificate.',
    linkedin: 'https://www.linkedin.com/in/yuxuan-duan-dyx526',
    description: 'Community-led growth and GTM events for AI companies',
    teamSize: null,
    categories: 'B2B, Events, Community, GTM',
    markets: 'San Francisco Bay Area',
    notes: [
      'Offering: Curated, application-only salons, panels, demo nights and summits for AI and SaaS companies, plus a board that matches founders with speaking opportunities.',
      'Traction: The site reports 8 events, 1,450+ attendees and 66 speakers, including a Dec 2026 demo night at Stanford.',
      'LinkedIn display name: Toronto D.',
      'Partnership contact: partnership@openstagesai.com',
      'Company LinkedIn: https://www.linkedin.com/company/openstages',
      'Luma: https://luma.com/user/torontoduan',
    ],
  },
  {
    slug: 'ekline',
    company: 'EkLine',
    domain: 'ekline.io',
    city: 'Sunnyvale',
    name: 'Puneet Arora',
    role: 'Co-Founder & CEO',
    bio: 'Puneet co-founded EkLine in 2024 after eight years at Atlassian, where he rose to Senior Engineering Manager on Confluence AI following work on the Atlassian Marketplace. He was also an Entrepreneur in Residence at Antler, a founding lead engineer at The COOL Company, and a software engineer at Accenture. He has a master\'s in Computer Science from the University at Buffalo and a BTech in Computer Science from Rajasthan Technical University.',
    linkedin: 'https://www.linkedin.com/in/puneetarora2',
    twitter: 'https://x.com/aroraify',
    description: 'Keeps software docs accurate so AI recommends the product',
    teamSize: 9,
    categories: 'B2B, Developer Tools, Documentation, AI Search',
    markets: '',
    notes: [
      'Product: Tracks how AI assistants recommend a software product and whether coding agents can use it. Turns code changes into draft updates for docs, help centers and blogs, delivered as pull requests.',
      'Customers: API-first software teams, especially in fintech and developer tools. Examples cited on the site include Socure and ContextQA. Paid plans start at $50/month.',
      'Funding: Pre-seed stage, founded in 2024.',
      'Co-founder: Arun Bhalla, CTO, https://www.linkedin.com/in/arunbhalla',
      'General contact: support@ekline.io',
      'Company LinkedIn: https://www.linkedin.com/company/ekline',
    ],
  },
  {
    slug: 'elara',
    company: 'Elara AI',
    domain: 'joinelara.com',
    city: 'New York',
    name: 'Mehul Agarwal',
    role: 'Founder & CEO',
    email: 'mehul@joinelara.com',
    bio: 'Mehul founded Elara and was a Founder-in-Residence in Startup Foundry\'s first cohort in 2026. Before that, he was a product manager at 3Y Health, which acquired Amorcer, where he was on the founding product team. He also designed products at Dyte (now part of Cloudflare), Lightmatter and Kyzo.AI. He has an MS in Human-Computer Interaction from Indiana University and a BTech in Computer Science from VIT.',
    linkedin: 'https://www.linkedin.com/in/mehulagarwal23',
    description: 'AI personal stylist for shoppers and fashion brands',
    teamSize: 4,
    categories: 'Consumer, E-commerce, Fashion, AI',
    markets: 'US, India',
    notes: [
      'Product: An AI stylist app on iOS and Android that builds outfits from a user\'s wardrobe and lets them try looks on virtually before buying.',
      'B2B: An AI stylist for Shopify fashion brands at https://www.joinelara.shop',
      'Traction: Mehul\'s LinkedIn reports 8,000+ app users. Company founded in 2025.',
      'Company LinkedIn: https://www.linkedin.com/company/joinelara',
    ],
  },
  {
    slug: 'floodgate',
    company: 'Floodgate',
    domain: 'floodgate.com',
    city: 'Menlo Park',
    name: 'Sam Beskind',
    role: 'Senior Associate',
    email: 'sam@floodgate.com',
    bio: 'Sam invests at Floodgate, where he joined in 2024 and spent about two years as Chief of Staff to Mike Maples Jr. Before that, he was a part-time associate at Incite, sourcing startups and nonprofits in climate tech and social impact, and started the climate tech podcast Built for Earth. He is also growing The Victory Club. He has a BS and MS in Management Science and Engineering from Stanford and an MS in Advanced Energy Systems from Colorado School of Mines, and played varsity basketball at both.',
    linkedin: 'https://www.linkedin.com/in/samuelbeskind',
    twitter: 'https://x.com/sambeskind',
    description: 'Early-stage venture capital firm',
    teamSize: null,
    categories: 'Investor, Venture Capital, Pre-seed, Seed',
    markets: '',
    notes: [
      'Investor contact: Floodgate backs technology companies at the earliest stage. Early investments include Lyft, Twitter and Okta.',
      'Partners: Mike Maples Jr., Ann Miura-Ko, Iris Choi and Mike Heller.',
      'Floodgate profile: https://www.floodgate.com/team/sam-beskind',
      'Personal site: https://sambeskind.info',
      'Company LinkedIn: https://www.linkedin.com/company/floodgate',
    ],
  },
  {
    slug: 'zeon-labs',
    company: 'Zeon Labs',
    domain: 'zeonlabs.co',
    city: 'Bengaluru',
    name: 'Rudransh Tripathi',
    role: 'Founder',
    bio: 'Rudransh is the solo founder of Zeon Labs, which he has been building since 2025. He was previously an AI resident at Lossfunk, worked on growth at WeCP, co-founded Coffy, and was a software developer at Groww. He has a BTech in Computer Science from IIIT Nagpur, where he led the CodeChef chapter, and is a former top-3,000 Valorant player in Asia.',
    linkedin: 'https://www.linkedin.com/in/rudransh-tripathi/',
    twitter: 'https://x.com/rt_2422',
    description: 'Gameplay data for world models and physical AI',
    teamSize: null,
    categories: 'AI, Physical AI, Gaming, Data',
    markets: '',
    notes: [
      'Product: Captures gameplay video synced with player actions to train world models. Zeon Games turns prompts into playable games, and Game Logger records play in existing games.',
      'Traction: The company says its products have 1M+ accounts. It was built solo and bootstrapped, and its research is not yet published.',
      'Name on LinkedIn: Rudransh Tripathii.',
      'Connection: Previously worked at WeCP, founded by Sherlock\'s Abhishek Kaushik.',
      'General contact: hi@gamesbyzeon.com',
      'Company LinkedIn: https://www.linkedin.com/company/zeonai',
    ],
  },
  {
    slug: 'sherlock',
    company: 'Sherlock',
    domain: 'sherlock.sh',
    city: 'San Francisco',
    name: 'Abhishek Kaushik',
    role: 'Founder & CEO',
    bio: 'Abhishek founded Sherlock in 2025 and is also an investor. He previously founded and led WeCP (We Create Problems), which grew from a college AI research project into a technical assessment and AI evaluation company acquired by Invisible Technologies in 2026. He then worked as an AI research scientist at Invisible. He studied at NIT Tiruchirappalli.',
    linkedin: 'https://www.linkedin.com/in/skabhi/',
    description: 'Fraud detection for video interviews',
    teamSize: null,
    categories: 'B2B, HR Tech, Fraud Detection, AI',
    markets: '',
    notes: [
      'Product: An AI agent that joins Zoom, Google Meet and Teams interviews to flag AI copilots, deepfakes and proxy candidates in real time. It also scores AI fluency and takes interview notes.',
      'Offices: Headquartered in San Francisco, with an India office in HSR Layout, Bengaluru, where Abhishek hosts AI founder and researcher events.',
      'Personal site: https://skabhi.com',
      'Company LinkedIn: https://www.linkedin.com/company/sherlock-sh',
    ],
  },
  {
    slug: 'wysbryx',
    company: 'Wysbryx',
    domain: 'wysbryx.com',
    city: 'Bengaluru',
    name: 'Praveen Kumar',
    role: 'Founder & CEO',
    bio: 'Praveen founded Wysbryx in Bengaluru in 2020 with Krishna Chaitanya. He leads company strategy, commercial partnerships, delivery and client relationships.',
    linkedin: '',
    description: 'Custom business applications and applied AI',
    teamSize: null,
    categories: 'B2B, Software Services, Enterprise Software, Applied AI',
    markets: '',
    notes: [
      'Offering: Designs, builds and runs custom software for HR, sales operations, resource management and AI, on its reusable WysOP platform.',
      'Traction: The site reports 50+ technical staff and 20+ active client engagements. Clients include Geberit, NirnaiTech.ai and Industree Foundation. Tracxn lists the company as unfunded.',
      'Co-founder: Krishna Chaitanya, CTO.',
      'Pronounced "wise bricks".',
      'General contact: hello@wysbryx.com',
      'Company LinkedIn: https://www.linkedin.com/company/wysbryx',
    ],
  },
]

function host(url: string) {
  return url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split(/[/?#]/)[0]
}

function toFounder(seed: Seed, now: string): Founder {
  const id = `company-${seed.slug}`
  return {
    ...emptyDraft(),
    id,
    name: seed.name,
    role: seed.role,
    email: seed.email ?? '',
    company: seed.company,
    website: `https://${seed.domain}/`,
    city: seed.city,
    campuses: [],
    stage: 'Introduction',
    source: 'Other',
    lastContact: '2026-12-28',
    notes: seed.notes.join('\n'),
    profile: {
      description: seed.description,
      ycUrl: '',
      teamSize: seed.teamSize,
      categories: seed.categories,
      markets: seed.markets,
      team: [{ name: seed.name, role: seed.role, bio: seed.bio, linkedin: seed.linkedin, twitter: seed.twitter ?? '' }],
    },
    activities: [{ id: `${id}-import`, date: now, type: 'Note', text: 'Added to pipeline at Introduction.' }],
    isSample: false,
    createdAt: now,
    updatedAt: now,
  }
}

// Untouched copy left in local storage by a discarded draft of the OpenStages import.
const STALE_CREATED = '2026-12-29T01:49:48.608Z'

function refresh(founder: Founder) {
  const seed = SEEDS.find((item) => `company-${item.slug}` === founder.id)
  return seed ? toFounder(seed, new Date().toISOString()) : founder
}

// YC companies already in the pipeline that have moved on to Introduction.
const YC_INTROS = [
  {
    id: 'yc-37896',
    domain: 'aucert.ai',
    note: 'Education: MS in Computer Science from Georgia Tech and a degree from VIT.\nGeneral contact: contact@aucert.ai',
  },
]

function promoteYc(founders: Founder[]) {
  for (const intro of YC_INTROS) {
    const key = `calmu-founder-crm-intro-${intro.id}`
    if (localStorage.getItem(key)) continue

    const now = new Date().toISOString()
    const current =
      founders.find((f) => f.id === intro.id || host(f.website) === intro.domain) ?? toYcFounder(intro.id, now)
    if (current?.stage === 'Reach Out') {
      const moved: Founder = {
        ...current,
        stage: 'Introduction',
        lastContact: current.lastContact || '2026-12-28',
        notes: [current.notes, intro.note].filter(Boolean).join('\n'),
        updatedAt: now,
        activities: [
          { id: `${intro.id}-intro`, date: now, type: 'Stage change', text: 'Moved from Reach Out to Introduction.' },
          ...current.activities,
        ],
      }
      founders = [moved, ...founders.filter((f) => f.id !== current.id)]
      saveFounders(founders)
    }
    localStorage.setItem(key, now)
  }
  return founders
}

// Each record is added once per browser so later edits or removal are respected.
export function loadPipeline(): Founder[] {
  let founders = loadWithImport().map((f) => (f.createdAt === STALE_CREATED && f.updatedAt === STALE_CREATED ? refresh(f) : f))
  for (const seed of SEEDS) {
    const key = `calmu-founder-crm-import-${seed.slug}`
    if (localStorage.getItem(key)) continue

    const now = new Date().toISOString()
    const added = toFounder(seed, now)
    if (!founders.some((f) => f.id === added.id || host(f.website) === seed.domain)) {
      founders = [added, ...founders]
      saveFounders(founders)
    }
    localStorage.setItem(key, now)
  }
  return syncPipelineSheet(promoteYc(founders))
}
