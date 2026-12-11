/**
 * Copy and data for the homepage ("The 2030 board meeting").
 * Customer-facing text: no em or en dashes.
 * Dates follow the DPDP Rules, 2025 notified on 13 November 2025:
 * Consent Manager registration from 13 November 2026, most Data Fiduciary duties from 13 May 2027.
 */
import type { DpdpFaqItem } from '@/lib/dpdp-faqs'

export const CONSENT_MANAGER_OPENS = '2026-11-13T00:00:00+05:30'
export const FIDUCIARY_DUTIES_BEGIN = '2027-05-13T00:00:00+05:30'

export type TimelineEntry = { when: string; text: string }

export const WAITED: TimelineEntry[] = [
  { when: '2026', text: 'A policy on paper. No record of who agreed to what.' },
  { when: '13 May 2027', text: 'The deadline passes. A banner goes up in a rush.' },
  { when: '2028', text: 'A breach. Weak safeguards and no consent trail.' },
  { when: '2030', text: 'The Data Protection Board reviews it. The ceiling is ₹250 crore.' },
]

export const STARTED: TimelineEntry[] = [
  { when: '2026', text: 'A free scan shows the gaps. Consent Cockpit goes live on the website.' },
  { when: '13 May 2027', text: 'The deadline passes quietly. Notices, consent and requests are already on record.' },
  { when: '2028', text: 'An incident is contained. Safeguards and records show what happened and when.' },
  { when: '2030', text: 'The board asks for proof. The answer is a report, not a scramble.' },
]

export const PENALTIES = [
  { amount: 250, label: 'Security safeguards', section: 'Sec 8(5)' },
  { amount: 200, label: 'Breach notice, children', section: 'Sec 8(6), 9' },
  { amount: 150, label: 'Significant Data Fiduciary', section: 'Sec 10' },
  { amount: 50, label: 'Any other provision', section: 'Schedule' },
] as const

export type SuiteProduct = {
  group: 'Outside in' | 'Inside' | "In people's hands"
  name: string
  tagline: string
  status: string
  body: string
  href?: string
  featured?: boolean
}

export const SUITE: SuiteProduct[] = [
  {
    group: 'Outside in',
    name: 'Privacy Exposed',
    tagline: 'Free scan of what your website reveals',
    status: 'Free · Live',
    body: 'A real-time public scan of what your website reveals: notices, cookies, trackers and banners.',
    href: '/privacy-exposed',
  },
  {
    group: 'Outside in',
    name: 'Privacy Pitstop',
    tagline: 'Gap check and fix plan',
    status: 'Live',
    body: 'Protects the company from the outside in: outside-in checks, a guided review, a gap register and a fix plan.',
    href: '/privacy-pitstop',
  },
  {
    group: 'Inside',
    name: 'Privacy Runway',
    tagline: 'Find and follow personal data',
    status: 'Live',
    body: 'Data lineage for data discovery: follow personal data from source to destination, then retain or erase it with proof.',
    href: '/data-discovery',
  },
  {
    group: 'Inside',
    name: 'Consent Cockpit',
    tagline: 'Consent, notices and rights requests',
    status: 'Live',
    body: 'End-to-end consent management: notices, purpose-wise consent, withdrawal and proof of every choice.',
    href: '/consent-management',
    featured: true,
  },
  {
    group: 'Inside',
    name: 'Cloud Guardrail',
    tagline: 'Safeguards for your cloud',
    status: 'Live',
    body: 'Data sovereignty and safeguards for your cloud: storage, access and identities checked against your DPDP duties.',
    href: '/infra-posture',
  },
  {
    group: 'Inside',
    name: 'AI Governance',
    tagline: 'Oversight for AI models and decisions',
    status: 'In development',
    body: 'Oversight for AI models and automated decisions: the personal data they use, the consent behind it, and the evidence.',
  },
  {
    group: "In people's hands",
    name: 'Privacy Passport',
    tagline: 'One place for people to manage consent',
    status: 'Coming',
    body: 'For Data Principals: one place to see, change and withdraw every consent, and raise rights requests.',
  },
]

export const SCAN_CHECKS = [
  { text: 'A privacy notice people can find and understand', section: 'Sec 5' },
  { text: 'Consent asked before tracking or marketing starts', section: 'Sec 6' },
  { text: 'Withdrawal as easy as giving consent', section: 'Sec 6(4)' },
  { text: 'A contact for privacy questions', section: 'Sec 8(9)' },
  { text: 'A grievance route that answers', section: 'Sec 13' },
  { text: 'Third parties receiving visitor data', section: 'Sec 8(2)' },
] as const

export type Industry = {
  id: string
  name: string
  headline: string
  holds: string[]
  risk: string
  riskSection: string
  firstStep: string
  product: string
  href: string
}

/** Industries in plain words: the data you hold, the biggest risk, and what we would do first. */
export const INDUSTRIES: Industry[] = [
  {
    id: 'bfsi',
    name: 'Banking and fintech',
    headline: 'For banks, NBFCs, insurers and fintech companies.',
    holds: ['KYC documents', 'Account and transaction data', 'Credit information', 'Nominee details'],
    risk: 'Consent taken when an account is opened gets reused to sell other products or shared with partners. Each new purpose needs its own consent.',
    riskSection: 'Sec 6',
    firstStep: 'Set up consent by purpose for onboarding, offers and partners, with proof of every choice.',
    product: 'Consent Cockpit',
    href: '/consent-management',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    headline: 'For hospitals, clinics, labs and health apps.',
    holds: ['Patient records', 'Medical reports', 'Insurance claims', 'Contact details'],
    risk: 'Medical reports are shared with labs, insurers and apps without a clear record of what the patient agreed to.',
    riskSection: 'Sec 6',
    firstStep: 'Find where patient data sits across your systems, files and cloud, then put consent by purpose in place.',
    product: 'Privacy Runway',
    href: '/data-discovery',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce and retail',
    headline: 'For online stores, D2C brands and retail chains.',
    holds: ['Order and delivery details', 'Payment references', 'Browsing history', 'Loyalty profiles'],
    risk: 'Tracking pixels and ad tools start collecting shopper data before anyone has said yes.',
    riskSection: 'Sec 6',
    firstStep: 'Scan your website free to see which trackers fire today, then block them until people agree.',
    product: 'Privacy Exposed',
    href: '/privacy-exposed',
  },
  {
    id: 'education',
    name: 'Education and EdTech',
    headline: 'For schools, colleges and learning apps.',
    holds: ['Student records', 'Exam results', 'Parent contact details', 'Learning activity'],
    risk: 'Using a child’s data without a parent’s verifiable consent. The Act also bans tracking and targeted ads aimed at children.',
    riskSection: 'Sec 9',
    firstStep: 'Put parental consent and clear notices for parents in place, on your website and apps.',
    product: 'Consent Cockpit',
    href: '/consent-management',
  },
  {
    id: 'telecom',
    name: 'Telecom and media',
    headline: 'For telecom operators, OTT platforms and publishers.',
    holds: ['Subscriber KYC', 'Viewing and usage history', 'Location data', 'Billing details'],
    risk: 'One consent screen covers service, analytics and advertising together, so no one can tell what each subscriber agreed to.',
    riskSection: 'Sec 6',
    firstStep: 'Separate consent for each purpose across web and mobile apps, through our SDKs.',
    product: 'Consent Cockpit',
    href: '/consent-management',
  },
  {
    id: 'startups',
    name: 'Startups and SMEs',
    headline: 'For growing teams without a privacy department.',
    holds: ['Customer sign-ups', 'Contact details', 'Payment references', 'App analytics'],
    risk: 'No privacy notice, no contact for privacy questions, and no way to answer when someone asks to see or delete their data.',
    riskSection: 'Sec 5, 8(9), 11 and 12',
    firstStep: 'Start with the free scan and the free Consent Cockpit plan. It covers notice, consent and requests at no cost.',
    product: 'Consent Cockpit Free',
    href: '#cockpit-free',
  },
]

export const ELIGIBILITY = [
  'We are a company incorporated in India',
  'Our net worth is at least ₹2 crore',
  'We have the technical, operational and financial capacity to run a consent platform',
  'Our directors and senior management have a record of fairness and integrity',
] as const

export const CM_OFFER = [
  { title: 'Technology', body: 'A white-label Consent Manager platform, licensed to you and run under your brand.' },
  { title: 'Registration', body: 'Application, documents and a readiness review before you file with the Board.' },
  { title: 'Operations', body: 'Privacy engineers and DPDP experts alongside your team after go-live.' },
  { title: 'Business model', body: 'Plan how you onboard Data Fiduciaries and grow a consent business.' },
] as const

export const CM_FITS = [
  'Account Aggregators',
  'Banks and NBFCs',
  'Telecom operators',
  'Data centre and cloud companies',
  'Consumer platforms',
  'IT services firms',
] as const

export const FAQ_ACT: DpdpFaqItem[] = [
  {
    question: 'What is the DPDP Act, 2023, and when do the DPDP Rules, 2025 apply?',
    answer:
      'The Digital Personal Data Protection Act, 2023 governs how organisations process digital personal data in India. The DPDP Rules, 2025 were notified on 13 November 2025. Consent Manager registration opened on 13 November 2026, and most duties of Data Fiduciaries apply from 13 May 2027.',
  },
  {
    question: 'What is the maximum penalty under the DPDP Act?',
    answer:
      'Up to ₹250 crore for failing to take reasonable security safeguards to prevent a breach. The Schedule also sets up to ₹200 crore for not notifying a breach or for breaking the duties towards children, up to ₹150 crore for the added duties of a Significant Data Fiduciary, and up to ₹50 crore for any other provision. The Data Protection Board decides each case.',
  },
  {
    question: 'What does a DPDP compliance checklist include?',
    answer:
      'A clear privacy notice (Sec 5), consent by purpose with easy withdrawal (Sec 6), reasonable security safeguards (Sec 8(5)), breach notice to the Board and to affected people (Sec 8(6)), erasure once the purpose is served (Sec 8(7)), a contact for privacy questions (Sec 8(9)), a grievance route (Sec 13), contracts with processors (Sec 8(2)) and verifiable parental consent for children (Sec 9).',
  },
  {
    question: 'Does the DPDP Act apply to startups and small businesses?',
    answer:
      'Yes. The Act applies to any organisation that processes digital personal data in India, whatever its size. The government can exempt notified classes of Data Fiduciaries, including startups, from some duties under Sec 17(3), but only through a notification. Until then, plan to comply.',
  },
  {
    question: 'Do we need a Data Protection Officer?',
    answer:
      'Only a Significant Data Fiduciary must appoint a Data Protection Officer based in India (Sec 10). Every other Data Fiduciary must publish the contact of a person who can answer questions about how it processes personal data (Sec 8(9)).',
  },
  {
    question: 'What rights do people have under the DPDP Act?',
    answer:
      'People can withdraw consent as easily as they gave it (Sec 6(4)), ask what data is held about them and who it was shared with (Sec 11), ask for correction, completion, updating and erasure (Sec 12), raise a grievance (Sec 13) and nominate someone to act for them (Sec 14).',
  },
]

export const FAQ_CONSENT: DpdpFaqItem[] = [
  {
    question: 'How do I make my website DPDP compliant?',
    answer:
      'Publish a clear privacy notice, ask for consent before any non-essential tracking or marketing starts, make withdrawal one click, show a contact for privacy questions and give people a grievance route. Start with a free Privacy Exposed scan to see what your website does today.',
  },
  {
    question: 'What does a consent management platform do for DPDP compliance?',
    answer:
      'It shows people a clear notice, asks for consent purpose by purpose, lets them withdraw as easily as they agreed, handles their rights requests, and keeps proof of every choice with the notice version they saw. Consent Cockpit does this for your websites and apps.',
  },
  {
    question: 'Is a cookie consent banner enough for DPDP compliance?',
    answer:
      'No. A banner is one part. The Act also expects a clear notice, consent recorded by purpose, withdrawal as easy as consent, a way to handle rights requests and grievances, and reasonable safeguards for the data you collect.',
  },
  {
    question: 'How can a company prove customer consent during an audit?',
    answer:
      'Under Sec 6(10) the Data Fiduciary must prove that notice was given and consent was obtained. Keep a record for each person and purpose with the notice version shown, the time of the choice and any later withdrawal. Consent Cockpit keeps this record for you.',
  },
  {
    question: 'What is a Consent Manager under the DPDP Act?',
    answer:
      'A Consent Manager is registered with the Data Protection Board and lets people give, manage, review and withdraw consent through one accessible, transparent and interoperable platform (Sec 2(g)).',
  },
  {
    question: 'How is a Consent Manager different from a consent management platform?',
    answer:
      'A consent management platform, such as Consent Cockpit, is software a business uses to manage consent for its own customers. A Consent Manager is a company registered with the Board that people use to manage their consent across many businesses.',
  },
  {
    question: 'Who can register as a Consent Manager in India?',
    answer:
      'Under the DPDP Rules, 2025, an applicant must be a company incorporated in India with a net worth of at least ₹2 crore, enough technical, operational and financial capacity, and directors and senior management with a record of fairness and integrity. The Data Protection Board decides every registration.',
  },
  {
    question: 'What should Indian businesses look for in a consent platform?',
    answer:
      'Look for a platform built for the DPDP Act: notices in English and Indian languages, consent by purpose, one-click withdrawal, rights requests, proof of every choice with the notice version, and the option to keep data in your own environment. Consent Cockpit does all of this.',
  },
]

/** The six questions a first-time visitor asks most; also published as FAQ structured data. */
const pick = (list: DpdpFaqItem[], q: string) => list.find((f) => f.question.startsWith(q)) as DpdpFaqItem

/** Questions about Consent Managers, for the /consent-manager page. */
export const CONSENT_MANAGER_FAQS: DpdpFaqItem[] = FAQ_CONSENT.filter((f) => /Consent Manager/.test(f.question))

export const HOME_BOARD_FAQS: DpdpFaqItem[] = [
  pick(FAQ_ACT, 'What is the DPDP Act'),
  pick(FAQ_ACT, 'What is the maximum penalty'),
  pick(FAQ_ACT, 'Does the DPDP Act apply to startups'),
  pick(FAQ_CONSENT, 'Is a cookie consent banner enough'),
  pick(FAQ_CONSENT, 'How can a company prove customer consent'),
  pick(FAQ_CONSENT, 'What does a consent management platform do'),
]

/* ---------- Story chapters ---------- */

export const CHAPTERS = [
  { id: 'story', label: 'Prologue' },
  { id: 'who-we-help', label: 'Who we help' },
  { id: 'problem', label: 'The problem' },
  { id: 'why-we-exist', label: 'Why we exist' },
  { id: 'industries', label: 'Your industry' },
  { id: 'products', label: 'Products' },
  { id: 'how-we-work', label: 'How we work' },
  { id: 'free-journey', label: 'Start free' },
  { id: 'consent-manager', label: 'Consent Manager' },
  { id: 'faq', label: 'Answers' },
  { id: 'contact', label: 'Contact us' },
] as const

export type WallQuestion = { q: string; product: string; href: string; answer: string }

/** The questions on the boardroom wall the night the notice arrives. */
export const WALL_QUESTIONS: WallQuestion[] = [
  {
    q: 'Where is consent recorded, purpose by purpose?',
    product: 'Consent Cockpit',
    href: '/consent-management',
    answer: 'Every notice, choice and withdrawal is on record, with the notice version the person saw.',
  },
  {
    q: 'Which personal data crossed which border, and under what rule?',
    product: 'Cloud Guardrail',
    href: '/infra-posture',
    answer: 'Checks where your cloud stores and sends data, and the safeguards around it.',
  },
  {
    q: 'Was children’s data used without a parent’s consent?',
    product: 'Privacy Runway',
    href: '/data-discovery',
    answer: 'Finds where personal data sits across your systems and follows it to every place it goes.',
  },
  {
    q: 'Who is accountable: the CISO, the DPO, legal or the vendor?',
    product: 'Privacy Pitstop',
    href: '/privacy-pitstop',
    answer: 'A gap register and a fix plan, so every gap has a next step and an owner to agree.',
  },
  {
    q: 'Which automated decision used this person’s data?',
    product: 'AI governance review',
    href: '/services',
    answer: 'We map models and decisions to the data and consent behind them.',
  },
  {
    q: 'Can we prove purpose, retention and safeguards?',
    product: 'Privacy Auto Pilot',
    href: '/products',
    answer: 'One evidence trail across the products, ready when the Board asks.',
  },
]

export type Team = {
  role: string
  asks: string
  today: string
  withUs: string
  product: string
  href: string
}

/** Every team that answers for DPDP: the gap each one lives with today, and what changes. */
export const TEAMS: Team[] = [
  {
    role: 'CEO and the board',
    asks: 'What is our exposure?',
    today: 'Updates arrive as slides, with no way to check them.',
    withUs: 'One readiness and risk view the board can read at a glance, backed by evidence.',
    product: 'Privacy Auto Pilot',
    href: '/products',
  },
  {
    role: 'DPO and privacy',
    asks: 'Is consent working on every channel?',
    today: 'Clauses and policies, but no view of what systems actually do.',
    withUs: 'Notices, purpose-wise consent and rights requests running live, with proof of every choice.',
    product: 'Consent Cockpit',
    href: '/consent-management',
  },
  {
    role: 'Legal and General Counsel',
    asks: 'Can we defend this before the Board?',
    today: 'Promises in contracts, but no technical proof behind them.',
    withUs: 'A gap register and fix plan tied to the sections of the Act, with the evidence for each.',
    product: 'Privacy Pitstop',
    href: '/privacy-pitstop',
  },
  {
    role: 'CISO and security',
    asks: 'Are our safeguards reasonable?',
    today: 'Security dashboards that show incidents, not DPDP duties.',
    withUs: 'Cloud safeguards and data sovereignty checked against Sec 8(5), account by account.',
    product: 'Cloud Guardrail',
    href: '/infra-posture',
  },
  {
    role: 'Engineering and data',
    asks: 'Where does personal data actually go?',
    today: 'Configs and pipelines, but nothing that reads the law.',
    withUs: 'Data found and followed across 47 connector types, plus SDKs for web and mobile apps.',
    product: 'Privacy Runway',
    href: '/data-discovery',
  },
  {
    role: 'Audit and risk',
    asks: 'Are we ready today, not last year?',
    today: 'Last year’s evidence in a binder, already out of date.',
    withUs: 'A live evidence trail, ready on any day of the year.',
    product: 'Privacy Pitstop',
    href: '/privacy-pitstop',
  },
]

export const PATCHWORK = [
  { label: 'Security spreadsheet', kind: 'sheet' },
  { label: 'Privacy policy PDF', kind: 'pdf' },
  { label: 'To do: update AI policy', kind: 'note' },
  { label: 'GRC tool', kind: 'app' },
  { label: 'DPDP assessment 2026: complete', kind: 'binder' },
  { label: 'Ticketing system', kind: 'app' },
  { label: 'Vendor portal config', kind: 'note' },
  { label: 'Risk assessment', kind: 'sheet' },
  { label: 'Legal policy PDF', kind: 'pdf' },
] as const

export type LawExample = {
  id: string
  tab: string
  law: string
  section: string
  systems: string
  proof: string
  product: string
  href: string
}

/** Three everyday duties under the DPDP Act, explained in plain words. */
export const LAW_EXAMPLES: LawExample[] = [
  {
    id: 'consent',
    tab: 'Asking permission',
    law: 'Ask people before you use their data, for a clear purpose, and let them change their mind as easily as they said yes.',
    section: 'Sec 5 and 6',
    systems: 'Your website and apps show a clear notice and ask for each purpose separately. A “no” reaches every tool you use.',
    proof: 'Every yes and every no is saved with the time and the exact notice the person saw.',
    product: 'Consent Cockpit',
    href: '/consent-management',
  },
  {
    id: 'erasure',
    tab: 'Deleting data',
    law: 'Delete personal data once you no longer need it for the purpose it was collected, unless another law says to keep it.',
    section: 'Sec 8(7)',
    systems: 'Personal data is found across your databases, files and cloud, and removed on schedule or when someone asks.',
    proof: 'A record shows what was deleted, from where and when.',
    product: 'Privacy Runway',
    href: '/data-discovery',
  },
  {
    id: 'breach',
    tab: 'Keeping data safe',
    law: 'Protect personal data with reasonable safeguards, and tell the Data Protection Board and the people affected if there is a breach.',
    section: 'Sec 8(5) and 8(6)',
    systems: 'Your cloud is checked for weak spots, and a breach plan is ready before anything goes wrong.',
    proof: 'Checks, alerts and notices are logged, so you can show what you did and when.',
    product: 'Cloud Guardrail',
    href: '/infra-posture',
  },
]

export const BELIEFS = [
  { title: 'Made for India', body: 'Built around the DPDP Act and the DPDP Rules, 2025, not adapted from a foreign law.' },
  { title: 'Proof, not paperwork', body: 'A policy says what you intend. We help you show what actually happens.' },
  { title: 'Fits your systems', body: 'Your clouds, your apps, your vendors. No forced template.' },
] as const

export const SERVICES = [
  { title: 'DPDP Readiness Sprint', body: 'Your gaps against the Act and the Rules, a prioritised plan and quick wins, in weeks.' },
  { title: 'AI use-case review', body: 'Your models and automated decisions checked against consent, purpose and fairness.' },
  { title: 'Vendor and cross-border risk', body: 'Processors, contracts and data flows reviewed for Sec 8(2) and transfer rules.' },
  { title: 'DPO as a service', body: 'An experienced privacy officer and grievance desk, without a full-time hire.' },
  { title: 'Privacy by design', body: 'Notices, consent and retention built into new products from the first sprint.' },
] as const

export const PARTNER_TYPES = [
  'Law firms',
  'Consulting firms',
  'Audit and compliance firms',
  'MSSPs and cyber firms',
  'Technology and platform partners',
] as const
