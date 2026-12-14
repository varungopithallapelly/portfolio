// Single source of truth for portfolio content.
// Facts here were checked against the real code and SD Care's published articles.
// Don't add numbers, clients or tools that aren't confirmed by Varun.

export type Hue = 'accent' | 'green' | 'blue' | 'violet' | 'amber' | 'pink' | 'orange'
export const hue = (h: Hue) => `var(--${h})`

export const profile = {
  name: 'Varun Thallapelly',
  first: 'Varun',
  last: 'Thallapelly',
  headline: 'Data & AI Engineer',
  label: 'Data & AI at SD Care Agency',
  tagline: 'I build data pipelines, automations and AI agents that teams use every day.',
  location: 'Guildford, United Kingdom',
  timezone: 'Europe/London',
  email: 'thallapellyvarun@gmail.com',
  phone: '+44 7471 301 412',
  phoneHref: 'tel:+447471301412',
  cv: '/varun-thallapelly-cv.pdf',
  photo: '/images/varun_profile.avif',
  github: 'varungopithallapelly',
}

export const socials = {
  github: 'https://github.com/varungopithallapelly',
  linkedin: 'https://www.linkedin.com/in/varun-gopi-thallapelly/',
  instagram: 'https://www.instagram.com/__varun._/',
  email: `mailto:${profile.email}`,
}

export const stats = [
  { value: 3, suffix: '+', label: 'Years experience' },
  { value: 8, suffix: '+', label: 'Shipped products' },
  { value: 85, suffix: '%', label: 'Process time reduced' },
  { value: 3, suffix: '', label: 'Freelance clients' },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'ai', label: 'Ask my AI' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

/* ───────────────────────── Achievements ───────────────────────── */

export type Award = {
  title: string
  category: string
  body: string
  date: string
  venue: string
  with?: string
  quote: string
  quoteBy: string
  article: string
  listing?: string
  badge?: string
  badgeAlt?: string
  photo: string
  photoAlt: string
  note: string
}

export const awards: Award[] = [
  {
    title: 'Surrey Care Awards 2026',
    category: 'Digital & Technology Innovation',
    body: 'Surrey Care Association',
    date: '6 Nov 2026',
    venue: 'Denbies Wine Estate, Dorking',
    with: 'Rijul Gupta',
    quote: 'Varun’s technical skill and reliability have played a key role in turning everyday challenges into practical, working systems.',
    quoteBy: 'SD Care Agency',
    article: 'https://sdcare.co.uk/the-surrey-care-awards-2026/',
    listing: 'https://surreycare.org.uk/surrey-care-awards-2026-finalists/',
    badge: '/images/awards/sca-finalist-badge.jpg',
    badgeAlt: 'Surrey Care Awards 2026 finalist badge',
    photo: '/images/awards/Digital-Technology-Innovation.webp',
    photoAlt: 'Varun Thallapelly being interviewed on camera at a care sector event',
    note: 'Shortlisted with Rijul Gupta for the systems behind SD Care: payroll, the live Power BI dashboard, field supervision reports, the hiring tracker and workflow automation.',
  },
  {
    title: 'Stars of Social Care Awards 2026',
    category: 'The Awesome Administrator Award',
    body: 'Home Care category',
    date: '12 Jun 2026',
    venue: 'Leonardo Royal London St Paul’s',
    quote: 'Varun’s exceptional organisation, reliability, and behind-the-scenes brilliance keep everything running smoothly.',
    quoteBy: 'SD Care Agency',
    article: 'https://sdcare.co.uk/social-care-awards-2026-finalists/',
    photo: '/images/awards/The-Awesome-Administrator-Award.webp',
    photoAlt: 'Varun Thallapelly',
    note: 'A national award for the people who keep care businesses running. Nominated by SD Care for the tools and systems behind the office.',
  },
]

// Before/after process times. Only figures Varun has confirmed.
export const processes = [
  { name: 'Payroll run', before: 7, after: 1, unit: 'days', href: '/projects/payroll', note: 'A week of manual work. The calculation now takes under 10 seconds and the whole run is done in a day.' },
  { name: 'Invoicing cycle', before: 14, after: 1, unit: 'days', href: '/projects/invoicing', note: 'Two weeks of compiling rota data by hand. Now one day, including checks.' },
]

export type Metric = { value: string; label: string; href?: string }

export const metrics: Metric[] = [
  { value: '£25.2k → £15k', label: 'Monthly loan repayments after the cashflow model', href: '/projects/cashflow' },
  { value: '1 wk → 1 day', label: 'Payroll run, computed in under 10 seconds', href: '/projects/payroll' },
  { value: '2 wk → 1 day', label: 'Invoicing cycle for council, NHS and private clients', href: '/projects/invoicing' },
  { value: '72', label: 'Languages handled by one AI voice agent, 24/7', href: '/projects/ai-agent' },
  { value: 'Good', label: 'CQC rating for both SD Care entities, after audits I supported' },
  { value: '+27%', label: 'Pricing accuracy in my MSc insurance model, cost of risk down 15%', href: '/projects/insurance-analytics' },
]

/* ───────────────────────── Experience ───────────────────────── */

export type Job = {
  title: string
  company: string
  fullCompany: string
  location: string
  period: string
  current: boolean
  summary: string
  highlights: { value: string; label: string }[]
  bullets: string[]
  tech: string[]
}

export const jobs: Job[] = [
  {
    title: 'Data Analyst',
    company: 'SD Care Agency',
    fullCompany: 'San Damiano Corporation Ltd.',
    location: 'Guildford, UK',
    period: 'Oct 2024 – Present',
    current: true,
    summary: 'The engineer behind the company’s finance and operations systems: payroll, invoicing, cashflow, BI and the website.',
    highlights: [
      { value: '1 wk → 1 day', label: 'Payroll run' },
      { value: '2 wk → 1 day', label: 'Invoicing cycle' },
      { value: '£25.2k → £15k', label: 'Monthly loan repayments' },
    ],
    bullets: [
      'Built the in-house payroll system: Python rules engine, React front end and MongoDB. It merges clock-in data from several platforms, computes pay for the whole company in under 10 seconds and produces a computation sheet and PDF per employee. A one-week manual process now takes a day.',
      'Built the invoicing system: reads the Nourish rota export and client settings from a Google Sheet, applies billing rules for council, NHS and private clients, and writes Excel and PDF invoices straight to SharePoint. A two-week cycle now takes a day.',
      'Built a cashflow model with three funding streams, best and worst cases and sensitivity tests. The CEO used it to renegotiate loans: monthly repayments fell from £25,200 to £15,000.',
      'Worked with the CEO and Finance Manager on a 5-year business plan and financial restructuring model for group-level expansion.',
      'Designed the business intelligence setup: KPI frameworks and Power BI dashboards covering HR, finance and operations in real time.',
      'Consolidated two company websites into one Next.js site with AI smart search, SEO, Google and Meta Ads, Tag Manager and GA4.',
      'Delivered an HR automation suite covering training tracking, recruitment, annual leave, appraisals and QCS policy compliance.',
      'Supported ISO 9001:2015 audits and CQC inspections. Both SD Care entities were rated Good.',
      'Built and shipped an AI companion app (web, Android, iOS) for care clients.',
    ],
    tech: ['Python', 'pandas', 'Streamlit', 'React', 'MongoDB', 'Next.js', 'Power BI', 'PostgreSQL', 'SharePoint', 'Microsoft Graph', 'Docker', 'GA4'],
  },
  {
    title: 'IT Executive',
    company: 'SD Care Agency',
    fullCompany: 'San Damiano Corporation Ltd.',
    location: 'Guildford, UK',
    period: 'Nov 2023 – Sep 2024',
    current: false,
    summary: 'The first technical hire. Built the internal apps HR and the care team still use.',
    highlights: [
      { value: '5+', label: 'Internal apps shipped' },
      { value: '4', label: 'Departments supported' },
      { value: 'Minutes', label: 'HR paperwork turnaround' },
    ],
    bullets: [
      'Built a Field Supervision Report app (phone, tablet, desktop) for the domiciliary care team: live carer supervision, ratings, feedback and offline report generation.',
      'Built an HR operations app that computes annual leave, generates meeting invitations and processes resignation acceptances, so HR can prepare and send documents in minutes.',
      'Built an appraisal app in AppSheet: HR sets objectives, the line manager reviews and rates, and a formatted PDF is generated on completion.',
      'Built a training tracker connected to CareSkills with live completion dashboards, targeted emails and weekly reminders.',
      'Set up the hiring tracker on Monday.com, from CV receipt to onboarding, with a central employee database.',
      'Managed Mindbody CRM for Omnia Lifestyle: pricing, bookings, therapist management and the website chatbot.',
      'Acted as the technical lead between business needs and delivery across HR, finance, operations and marketing.',
    ],
    tech: ['AppSheet', 'Monday.com', 'CareSkills', 'Mindbody CRM', 'Power BI', 'SharePoint', 'System administration'],
  },
  {
    title: 'Data Analyst',
    company: 'Trade Wins Ltd',
    fullCompany: 'Trade Wins Ltd',
    location: 'Remote',
    period: 'Oct 2022 – Jul 2023',
    current: false,
    summary: 'Dashboards, reporting and admin automation for a distributed team.',
    highlights: [
      { value: 'BI', label: 'Dashboards & reporting' },
      { value: 'HR + Fin', label: 'Workflows automated' },
      { value: 'Remote', label: 'Distributed team' },
    ],
    bullets: [
      'Designed dashboards and reporting templates for decision-making and performance tracking.',
      'Managed and tidied SharePoint and database systems so data was easier to find and trust.',
      'Automated admin workflows, cutting manual effort for HR and finance.',
      'Provided analysis for project planning, recruitment admin and performance management.',
    ],
    tech: ['Python', 'Power BI', 'Excel', 'SharePoint', 'SQL'],
  },
]

export const education = [
  { degree: 'MSc Business Analytics', school: 'University of Surrey', location: 'Guildford, United Kingdom', period: 'Sep 2021 – Sep 2022' },
  { degree: 'BSc Electrical Engineering', school: 'Kakatiya Institute of Technology & Science', location: 'Warangal, India', period: 'Jun 2016 – Jun 2020' },
]

/* ───────────────────────── Projects ───────────────────────── */

export type ProjectIconName =
  | 'voice' | 'payroll' | 'invoice' | 'cashflow' | 'agent' | 'lora' | 'hr' | 'companion' | 'web' | 'interview' | 'insurance'

export type FlowIcon = 'csv' | 'sheet' | 'rules' | 'excel' | 'pdf' | 'cloud' | 'lock' | 'phone' | 'brain' | 'voice' | 'bridge' | 'db' | 'ui' | 'chart' | 'mail' | 'users'
export type FlowStep = { label: string; detail: string; icon?: FlowIcon }
export type TimelineStep = { label: string; detail?: string }
export type Fact = { label: string; value: string }
export type Method = { title: string; detail: string }
export type Decision = { choice: string; why: string }
export type Measure = { label: string; before: string; after: string }

export type Project = {
  slug: string
  href: string
  title: string
  category: string[]
  type: string
  year: string
  hue: Hue
  icon: ProjectIconName
  tagline: string
  metric?: { value: string; label: string }
  tech: string[]
  featured?: boolean
  repo?: string
  // Case study
  summary?: string
  facts?: Fact[]
  cause?: string
  before?: string[]
  changed?: string[]
  flow?: FlowStep[]
  methods?: Method[]
  decisions?: Decision[]
  measures?: Measure[]
  results?: string[]
  timeline?: { before: TimelineStep[]; after: TimelineStep[] }
  chart?: 'cashflow'
  shots?: { src: string; caption: string }[]
  role?: string
  lessons?: string[]
}

export const projectCategories = ['All', 'AI & Automation', 'Data & Finance', 'Software', 'Web & Marketing', 'Freelance']

export const projects: Project[] = [
  {
    slug: 'payroll',
    href: '/projects/payroll',
    title: 'Payroll automation',
    category: ['Software', 'Data & Finance'],
    type: 'SD Care', year: '2025', hue: 'amber', icon: 'payroll', featured: true,
    tagline: 'A week of manual payroll, now computed in under ten seconds and finished in a day.',
    metric: { value: '<10s', label: 'to compute the whole company' },
    tech: ['Python', 'pandas', 'React', 'MongoDB', 'Streamlit', 'xlsxwriter', 'LibreOffice', 'Microsoft Graph', 'QuickBooks CSV'],
    summary: 'The in-house payroll system for SD Care. It takes clock-in data from several platforms, applies the company’s pay rules and produces a payroll computation sheet and PDF for every employee, plus a QuickBooks bulk-import file for payslips.',
    facts: [
      { label: 'For', value: 'SD Care Agency, HR and finance' },
      { label: 'Users', value: 'Payroll admin, finance manager' },
      { label: 'My role', value: 'Designed and built it end to end' },
      { label: 'Status', value: 'In use every pay period' },
    ],
    cause: 'Payroll took HR and finance up to a week each period. Office staff clocked in on one system and carers’ visits lived in the care software, so the first job every month was exporting both and lining them up by hand. Then came the rules: unpaid breaks on long shifts, travel time between visits, half-day leave, bank holidays at double pay, hours that didn’t match the contract. Each one was applied in a spreadsheet, by memory. Mistakes surfaced after payslips had gone out, which meant corrections, awkward conversations and a finance team that dreaded the 24th.',
    before: [
      'Two exports (office clock-ins, carer visits) tidied by hand in Excel',
      'Breaks, travel, leave and bank-holiday rules applied line by line',
      'Totals checked by eye; errors found after payslips went out',
      'Up to five working days per period',
    ],
    changed: [
      'Upload the exports, press run: pay for the whole company in under 10 seconds',
      'Every rule applied the same way every time, with a flag on anything unusual',
      'A computation sheet and PDF per employee, saved to SharePoint automatically',
      'A QuickBooks bulk-import CSV for payslips; the run is done in a day',
    ],
    flow: [
      { label: 'Clock-ins', detail: 'Blip exports for office staff. Nourish visit exports for domiciliary carers.', icon: 'csv' },
      { label: 'Contracts', detail: 'Hours, rates and roles from the staff sheets. The engine reads them each run so changes don’t need a code release.', icon: 'sheet' },
      { label: 'Rules engine', detail: 'Pay period, unpaid breaks, daily caps, half-day leave, travel time, bank holidays. Anything over two hours away from contract is flagged.', icon: 'rules' },
      { label: 'Computation sheet', detail: 'One Excel sheet per employee, written with xlsxwriter, then rendered to PDF through LibreOffice.', icon: 'excel' },
      { label: 'Payslips', detail: 'A QuickBooks bulk-import CSV so payslips are generated without retyping.', icon: 'db' },
      { label: 'SharePoint', detail: 'Everything saved to the finance folders through Microsoft Graph. Nothing lives on a laptop.', icon: 'cloud' },
    ],
    methods: [
      { title: 'Two pipelines, one engine', detail: 'Office staff and carers have different source systems and different rules, so each has its own loader. Both feed the same rules engine and the same output format.' },
      { title: 'Rules as data, not if-statements', detail: 'Break thresholds, caps and holiday multipliers sit in configuration the finance team can read. The code applies them; it doesn’t hide them.' },
      { title: 'Flag, don’t guess', detail: 'If logged hours differ from the contract by more than two hours, the line is flagged for a human. The engine never silently decides.' },
      { title: 'Parallel running', detail: 'For the first periods the engine ran alongside the manual process. Every difference was traced to a rule or a data error before the old way was switched off.' },
      { title: 'Front end for the team', detail: 'A React interface on MongoDB for day-to-day use, with a Streamlit runner for the engine. Login uses salted hashes and locks after five failed attempts.' },
    ],
    decisions: [
      { choice: 'Python and pandas for the engine', why: 'The rules are tabular: joins, group-bys and conditions. pandas makes them readable and testable.' },
      { choice: 'Excel and PDF as the output', why: 'Finance already worked in Excel and the accountant wanted PDFs. Meeting them where they were made adoption easy.' },
      { choice: 'SharePoint through Microsoft Graph', why: 'The company runs on Microsoft 365. Writing to the existing folders meant no new place to look and no new permissions model.' },
      { choice: 'QuickBooks CSV rather than an API integration', why: 'The bulk-import file is supported, simple and auditable. An API would have added a credential to manage for little gain.' },
    ],
    measures: [
      { label: 'Time per payroll run', before: 'Up to 5 days', after: '1 day' },
      { label: 'Pay computation', before: 'Manual, hours', after: 'Under 10 seconds' },
      { label: 'Rule errors reaching payslips', before: 'Found after the fact', after: 'Flagged before approval' },
      { label: 'Output per employee', before: 'Spreadsheet rows', after: 'Computation sheet + PDF' },
    ],
    results: ['Pay computed for the whole company in under 10 seconds', 'The full payroll run, including checks, done in one day instead of a week', 'A computation sheet and PDF for every employee, every period', 'Bank holidays, breaks, travel time and leave handled by rules, not memory', 'Gaps of over two hours against contract flagged automatically', 'QuickBooks bulk-import CSV for payslips'],
    timeline: {
      before: [
        { label: 'Day 1–2', detail: 'Export clock-ins from each system, tidy them by hand' },
        { label: 'Day 3–4', detail: 'Apply breaks, leave, travel and bank-holiday rules in spreadsheets' },
        { label: 'Day 5', detail: 'Check totals, fix errors, prepare payslips' },
      ],
      after: [
        { label: 'Seconds', detail: 'Upload exports, run the engine' },
        { label: 'Same day', detail: 'Review the flagged lines, approve, send payslips' },
      ],
    },
    role: 'Everything: the pay rules, the loaders, the engine, the front end, the SharePoint integration, and the parallel run with finance until the numbers matched.',
    lessons: ['Put period cut-off dates in configuration from day one. They change, and a code release is the wrong place for them.', 'Write the rules as tests first. Payroll rules are easy to describe and easy to get subtly wrong.'],
  },
  {
    slug: 'invoicing',
    href: '/projects/invoicing',
    title: 'Invoicing automation',
    category: ['Software', 'Data & Finance'],
    type: 'SD Care', year: '2026', hue: 'orange', icon: 'invoice', featured: true,
    tagline: 'Two weeks of invoicing across council, NHS and private clients, now one day.',
    metric: { value: '14×', label: 'faster cycle' },
    tech: ['Python', 'pandas', 'Streamlit', 'Google Sheets', 'openpyxl', 'LibreOffice', 'Docker', 'Render', 'Microsoft Graph'],
    summary: 'Invoice generation for SD Care’s three funding streams: council-funded care (fortnightly), NHS continuing healthcare (fortnightly) and private clients (monthly). It reads the care rota export and each client’s billing settings, applies the rules and produces finished Excel and PDF invoices.',
    facts: [
      { label: 'For', value: 'SD Care Agency, finance' },
      { label: 'Users', value: 'Finance team, approved by Google sign-in' },
      { label: 'My role', value: 'Billing rules, engine, app, hosting' },
      { label: 'Hosting', value: 'Docker on Render, EU region' },
    ],
    cause: 'Every cycle, the finance team pulled visit records out of the care software client by client, worked out what each funder should be charged, and typed up the invoices. Council and NHS clients bill fortnightly, private clients monthly, and each has its own rates, rounding and paperwork. It took two weeks, and because every invoice was built the same slow way, mistakes were hard to spot. Late invoices meant late cash, which fed straight into the cashflow problem the business was fighting at the same time.',
    before: [
      'Visits compiled by hand from the care software, one client at a time',
      'Rates and funding rules held in people’s heads and old invoices',
      'Two weeks per cycle, with the same errors repeating',
      'No single place to see what had been billed',
    ],
    changed: [
      'Export the rota, pick the period, press run',
      'Client rates and funding stream live in a Google Sheet the finance team owns',
      'Excel and PDF invoices written straight to the SharePoint finance folder',
      'Pre-checks and a run log show what was billed and why; one day per cycle',
    ],
    flow: [
      { label: 'Rota export', detail: 'A CSV of visits for the period from Nourish, the care software. No API access was needed.', icon: 'csv' },
      { label: 'Client settings', detail: 'Rates, funding stream, billing contact and invoice format per client, in a Google Sheet.', icon: 'sheet' },
      { label: 'Pre-checks', detail: 'Missing clients, unknown visit types and odd durations are listed before anything is generated.', icon: 'rules' },
      { label: 'Billing rules', detail: 'Council fortnightly, NHS continuing healthcare fortnightly, private monthly. Each stream has its own template and totals.', icon: 'rules' },
      { label: 'Invoices', detail: 'Excel built with openpyxl, PDF rendered through LibreOffice, both named and dated consistently.', icon: 'pdf' },
      { label: 'SharePoint', detail: 'Written to the finance output folder through Microsoft Graph, with access limited to two folders.', icon: 'cloud' },
    ],
    methods: [
      { title: 'Config in a sheet, logic in code', detail: 'Anything finance might change (a rate, a funding stream, a contact) sits in the Google Sheet. Anything that must be consistent (how a fortnight is cut, how a total is rounded) sits in code.' },
      { title: 'Validate against the last real cycle', detail: 'Before go-live, the engine reproduced a full cycle of hand-made invoices. 45 of 59 matched exactly; every other difference was traced, and several turned out to be errors in the manual invoices.' },
      { title: 'Pre-checks before generation', detail: 'The app refuses to run if a client in the rota has no settings, or a visit type is unknown. Finance fixes the sheet and runs again.' },
      { title: 'Data stays in the EU', detail: 'Invoices carry NHS numbers. The app runs in Docker on Render’s EU region, reads and writes only two SharePoint folders, and uses Google sign-in restricted to approved accounts.' },
    ],
    decisions: [
      { choice: 'CSV export instead of the Nourish API', why: 'The export was available on day one and contains everything needed. An API integration would have meant waiting on access and adding a credential to manage.' },
      { choice: 'Streamlit for the interface', why: 'The finance team needed a date picker, a run button and a log. Streamlit gave that in days, with Google sign-in in front of it.' },
      { choice: 'Not Streamlit Community Cloud', why: 'It is US-hosted and shared. With NHS numbers in the data, EU hosting under the company’s control was the only option.' },
      { choice: 'openpyxl + LibreOffice over a PDF library', why: 'Finance wanted editable Excel as well as PDF. Building the Excel once and rendering it keeps both identical.' },
    ],
    measures: [
      { label: 'Cycle time', before: '2 weeks', after: '1 day' },
      { label: 'Funding streams handled', before: 'Each by hand', after: 'Three, from one engine' },
      { label: 'Check before sending', before: 'Eyeballing totals', after: 'Pre-checks + run log' },
      { label: 'Where invoices live', before: 'Local files, email', after: 'SharePoint finance folder' },
    ],
    results: ['Two-week cycle cut to one day', 'Council, NHS and private invoices from one engine', 'Checked against the hand-made invoices before go-live; differences traced and errors in the manual invoices found', 'Google sign-in, EU hosting, SharePoint access limited to two folders', 'Excel and PDF invoices saved straight to the finance folders'],
    timeline: {
      before: [
        { label: 'Week 1', detail: 'Pull visits per client from the care software, reconcile by hand' },
        { label: 'Week 2', detail: 'Type up invoices, check totals, send' },
      ],
      after: [
        { label: 'Minutes', detail: 'Choose the period, run pre-checks, generate' },
        { label: 'Same day', detail: 'Review the log and exceptions, send' },
      ],
    },
    role: 'Everything, from the billing rules to hosting. I worked through every difference against the manual invoices with the finance team.',
    lessons: ['Validate against last cycle’s real output before anyone trusts the new one. That step found errors in the old process too.', 'Keep client settings in a sheet the finance team owns. It kept me out of the loop for routine changes.'],
  },
  {
    slug: 'cashflow',
    href: '/projects/cashflow',
    title: 'Cashflow and loan model',
    category: ['Data & Finance'],
    type: 'SD Care', year: '2025', hue: 'violet', icon: 'cashflow', featured: true,
    tagline: 'The model the CEO used to cut monthly loan repayments from £25,200 to £15,000.',
    metric: { value: '−40%', label: 'monthly repayments' },
    tech: ['Financial modelling', 'Scenario planning', 'Sensitivity analysis', 'Excel'],
    chart: 'cashflow',
    summary: 'A cashflow model for SD Care with its three funding streams, best and worst cases and sensitivity tests. The CEO used it to renegotiate the company’s loans.',
    facts: [
      { label: 'For', value: 'CEO and Finance Manager' },
      { label: 'Used in', value: 'Lender negotiations' },
      { label: 'My role', value: 'Built the model, presented the scenarios' },
      { label: 'Outcome', value: '£10,200 a month saved' },
    ],
    cause: 'Income arrives on different cycles from councils, the NHS and private clients, and each pays with its own delay. Loan repayments had been set without a clear view of that timing, so some months were tight for reasons nobody could point to. The CEO needed to show lenders, with numbers, what the business could sustain even in a bad month.',
    before: [
      'Repayments fixed with no model of when cash actually arrived',
      'Tight months explained after the fact',
      'No agreed worst case to negotiate from',
    ],
    changed: [
      'Each funding stream modelled with its real payment timing and risk',
      'Best case, worst case, and tests for late payers, client numbers and rates',
      'A repayment schedule the business could support under the worst case',
      'Monthly repayments renegotiated from £25,200 to £15,000',
    ],
    flow: [
      { label: 'Income streams', detail: 'Council, NHS and private, each with its own billing cycle and typical payment delay.', icon: 'chart' },
      { label: 'Scenarios', detail: 'Best and worst case for client numbers, rates and payment delays.', icon: 'rules' },
      { label: 'Sensitivity', detail: 'What happens to cash if one funder pays 30 days late, or the private client count drops.', icon: 'chart' },
      { label: 'Repayment schedule', detail: 'The highest monthly repayment that stays safe in the worst case.', icon: 'db' },
      { label: 'Negotiation', detail: 'The CEO took the schedule to lenders. Repayments came down by £10,200 a month.', icon: 'users' },
    ],
    methods: [
      { title: 'Model the timing, not just the totals', detail: 'Annual revenue looked fine. The problem was when it landed. Modelling each stream’s cycle and delay showed the real low points.' },
      { title: 'Worst case first', detail: 'Lenders care about the floor, not the forecast. Building the worst case explicitly gave a number everyone could defend.' },
      { title: 'One-variable sensitivity', detail: 'Changing one input at a time (late payment, client count, rate) showed which risk mattered most and which didn’t.' },
    ],
    decisions: [
      { choice: 'A spreadsheet model the CEO could open and change', why: 'This had to be used in a meeting, by people who don’t run code. Excel with clear inputs beat a script.' },
    ],
    measures: [
      { label: 'Monthly loan repayment', before: '£25,200', after: '£15,000' },
      { label: 'Cash view', before: 'Annual totals', after: 'Monthly, by funding stream' },
      { label: 'Basis for negotiation', before: 'None', after: 'Worst-case schedule' },
    ],
    results: ['Monthly repayments renegotiated from £25,200 to £15,000', 'Three funding streams modelled with their real payment timing', 'Best case, worst case and sensitivity tests', 'Used directly by the CEO in lender negotiations'],
    role: 'Built the model with the CEO and Finance Manager and presented the scenarios.',
    lessons: ['Show the worst month, not the average. That was the number that changed the conversation.'],
  },
  {
    slug: 'voice-assistant',
    href: '/projects/voice-assistant',
    title: 'My own-voice AI assistant',
    category: ['AI & Automation'],
    type: 'Personal', year: '2026', hue: 'accent', icon: 'voice', featured: true,
    repo: 'https://github.com/varungopithallapelly/vapi-inworld-voice',
    tagline: 'Answers recruiter calls in my cloned voice, from my CV. You can interview it on this site.',
    metric: { value: 'Live', label: 'try it on this page' },
    tech: ['Vapi', 'Inworld TTS-2', 'Vercel Edge Functions', 'TypeScript', 'Streaming audio', 'Prompt design'],
    summary: 'A phone and web assistant that speaks in my own cloned voice. It answers questions about my experience from my CV and an FAQ, takes messages, and can transfer a caller to my mobile.',
    facts: [
      { label: 'For', value: 'Recruiters and anyone curious' },
      { label: 'Where', value: 'Phone number and this website' },
      { label: 'My role', value: 'Assistant, prompts, voice bridge, deployment' },
      { label: 'Code', value: 'Bridge is open source' },
    ],
    cause: 'Recruiters call at odd times and ask the same first questions. I wanted something that could answer honestly from my CV, in my voice, and hand over to me when it mattered. Vapi runs the conversation well, but its built-in voices are stock. I had a professional clone of my voice on Inworld, and no way to connect the two.',
    before: [
      'Missed calls, or the same five questions answered by text',
      'Stock voices that sounded like nobody',
    ],
    changed: [
      'An assistant that answers from my CV and a short FAQ, and says when it doesn’t know',
      'My own voice on every reply, streamed so it starts speaking quickly',
      'Takes a message, or transfers the caller to my mobile',
    ],
    flow: [
      { label: 'Caller', detail: 'A phone call, or the button on this site. Nothing starts until someone clicks.', icon: 'phone' },
      { label: 'Vapi', detail: 'Transcribes speech, runs the assistant with my CV and FAQ, decides what to say.', icon: 'brain' },
      { label: 'Bridge', detail: 'A Vercel Edge function. Vapi sends the reply text as a custom-voice request, authenticated with a shared secret.', icon: 'bridge' },
      { label: 'Inworld TTS-2', detail: 'Generates audio in my cloned voice. The bridge streams raw PCM straight back to Vapi.', icon: 'voice' },
      { label: 'Tools', detail: 'Take a message, or transfer the call to my mobile.', icon: 'cloud' },
    ],
    methods: [
      { title: 'Stream everything', detail: 'The bridge forwards audio chunks as they arrive rather than waiting for the full clip. That is the difference between a natural pause and an awkward one.' },
      { title: 'Small, honest knowledge', detail: 'The assistant knows my CV and a short FAQ. It is told to say “I don’t know, I’ll pass that on” rather than guess.' },
      { title: 'Secrets stay server-side', detail: 'The Inworld key and the Vapi secret live in Vercel environment variables. The browser only ever sees Vapi’s public key.' },
      { title: 'Measure end to end', detail: 'I timed from end of speech to first audio, not per service. The bridge and chunk size mattered more than the model.' },
    ],
    decisions: [
      { choice: 'Vapi for the call layer', why: 'It handles telephony, transcription and turn-taking, and supports custom voices through a webhook. That left me only the voice to solve.' },
      { choice: 'Inworld TTS-2 for the voice', why: 'Professional voice clones need TTS-2; the stock models don’t support them.' },
      { choice: 'Vercel Edge for the bridge', why: 'Low cold-start latency, streaming responses, and the same platform as this site.' },
    ],
    measures: [
      { label: 'Voice', before: 'Stock', after: 'Mine' },
      { label: 'Availability', before: 'When I can pick up', after: 'Always' },
      { label: 'Handover', before: 'None', after: 'Message or transfer' },
    ],
    results: ['Speaks in my cloned voice on phone and web', 'Answers from my CV and FAQ, and says when it doesn’t know', 'Takes messages and can transfer callers to my mobile', 'Streams audio, so replies start quickly', 'Bridge code is open source on GitHub'],
    role: 'Everything: assistant design, prompts, the voice bridge, deployment and testing.',
    lessons: ['Keep the FAQ short and specific. The assistant is only as honest as its notes.', 'Measure latency end to end, not per service.'],
  },
  {
    slug: 'ai-agent',
    href: '/projects/ai-agent',
    title: 'Multi-client AI voice agent',
    category: ['AI & Automation', 'Freelance'],
    type: 'Freelance', year: '2024', hue: 'green', icon: 'agent',
    tagline: 'One inbound voice agent for three optical gallery franchises, 72 languages, around the clock.',
    metric: { value: '72', label: 'languages, one agent' },
    tech: ['Vapi', 'Agentic AI', 'Voice AI', 'NLP', 'Python', 'Sentiment analysis', 'Real-time analytics'],
    summary: 'An inbound voice agent that serves three optical gallery franchises from one system, around the clock, with a separate outbound agent for follow-ups.',
    facts: [
      { label: 'For', value: 'Three optical gallery franchises' },
      { label: 'Users', value: 'Their customers, by phone' },
      { label: 'My role', value: 'Agent design, tenant logic, booking rules' },
      { label: 'Demo', value: 'Live on this site' },
    ],
    cause: 'Three independent franchises needed phone cover outside opening hours and could not each afford a team. Their bookings overlapped, their customers spoke different languages, and each store had its own prices and services. Hiring was out; a generic answering service couldn’t book appointments.',
    before: [
      'Calls missed outside opening hours',
      'Each store answering the same questions in its own way',
      'Customers who didn’t speak English left to call back',
    ],
    changed: [
      'One agent that knows which store is being called and answers as that store',
      'Bookings resolved in real time against each store’s calendar',
      'Language switched mid-call to match the caller',
      'Tone picked up during the call; sentiment scored afterwards to improve the prompts',
    ],
    flow: [
      { label: 'Inbound call', detail: 'The number dialled tells the agent which franchise it is speaking for.', icon: 'phone' },
      { label: 'Tenant context', detail: 'That store’s services, prices, hours and booking rules are loaded for the call.', icon: 'db' },
      { label: 'Conversation', detail: 'Transcription, intent and language detection, with the reply spoken in the caller’s language.', icon: 'brain' },
      { label: 'Booking', detail: 'Slots checked and confirmed against the store’s calendar during the call.', icon: 'rules' },
      { label: 'After the call', detail: 'Sentiment scored and logged; confirmations sent; outbound agent handles follow-ups and dues.', icon: 'mail' },
    ],
    methods: [
      { title: 'Multi-tenant by design', detail: 'One agent, one prompt structure, per-store context injected at call start. Adding a fourth store means adding data, not code.' },
      { title: 'Language as a runtime choice', detail: 'The agent detects the caller’s language and switches voice and transcription to match, within the same call.' },
      { title: 'Feedback loop', detail: 'Post-call sentiment scores are reviewed to adjust prompts and promotions, so the agent improves with use.' },
    ],
    decisions: [
      { choice: 'Separate inbound and outbound agents', why: 'Different goals, different tone. Keeping them apart made each one simpler and safer to change.' },
    ],
    measures: [
      { label: 'Out-of-hours cover', before: 'Voicemail', after: '24/7, with bookings' },
      { label: 'Languages', before: 'English', after: '72' },
      { label: 'Stores served', before: 'Each on its own', after: 'Three from one agent' },
    ],
    results: ['24/7 inbound call handling with no staff out of hours', '72 languages, switched within a single call', 'Tone analysis triggers personalised promotions', 'Post-call sentiment scoring feeds back into tuning', 'Automated booking confirmations and calendar updates', 'Separate outbound agent for follow-ups and campaigns'],
    role: 'Designed and built the agent, the tenant detection and the booking logic for the three clients.',
  },
  {
    slug: 'hr-suite',
    href: '/projects/hr-suite',
    title: 'HR automation suite',
    category: ['AI & Automation', 'Software'],
    type: 'SD Care', year: '2024', hue: 'blue', icon: 'hr',
    tagline: 'Training, leave, appraisals, paperwork and hiring, in one connected set of tools.',
    tech: ['Python', 'AppSheet', 'Monday.com', 'CareSkills', 'Email automation', 'SharePoint', 'Power BI'],
    summary: 'A set of connected tools covering training tracking, annual leave, appraisals, HR paperwork and the recruitment pipeline.',
    facts: [
      { label: 'For', value: 'SD Care Agency, HR' },
      { label: 'Users', value: 'HR team, line managers, carers' },
      { label: 'My role', value: 'Built each tool with HR, then connected them' },
    ],
    cause: 'HR ran on disconnected spreadsheets and emails. Nobody could say, without checking, which carers were overdue on training. Leave was calculated by hand, appraisals were a Word document passed around, and recruitment meant watching several job boards and chasing candidates one by one. In a regulated sector, that is a compliance risk as well as a time sink.',
    before: [
      'Training status checked manually against CareSkills',
      'Leave worked out by hand; letters typed from scratch',
      'Appraisals as documents passed by email',
      'Candidates tracked across job boards and inboxes',
    ],
    changed: [
      'Live training completion for every member of staff, with weekly reminders',
      'Leave, meeting invitations and resignation letters generated in minutes',
      'Appraisals routed HR → manager → PDF automatically',
      'One recruitment board from CV receipt to onboarding',
    ],
    flow: [
      { label: 'CareSkills', detail: 'Training completion pulled into a live dashboard; overdue staff get targeted emails.', icon: 'users' },
      { label: 'HR operations app', detail: 'Annual leave calculation, meeting invitations and resignation processing from one form.', icon: 'ui' },
      { label: 'Appraisals', detail: 'AppSheet form: HR sets objectives, the manager rates, a formatted PDF is produced.', icon: 'pdf' },
      { label: 'Hiring tracker', detail: 'Monday.com board covering the full pipeline, with a central employee database.', icon: 'db' },
      { label: 'Policies', detail: 'QCS policy links attached where staff need them.', icon: 'lock' },
    ],
    methods: [
      { title: 'Build the smallest tool that removes a chore', detail: 'Each piece started as one form replacing one spreadsheet. Only once HR used it daily did I connect it to the next.' },
      { title: 'Low-code where it fits', detail: 'AppSheet and Monday.com handled forms and boards well. Python handled the parts they couldn’t: calculations, emails, reports.' },
    ],
    measures: [
      { label: 'Training visibility', before: 'Manual checks', after: 'Live dashboard' },
      { label: 'HR letters', before: 'Typed each time', after: 'Minutes, from a form' },
      { label: 'Recruitment', before: 'Spread across inboxes', after: 'One pipeline' },
    ],
    results: ['Live training completion for all staff', 'Automatic emails to employees and managers', 'HR documents prepared in minutes', 'Full recruitment pipeline in one board', 'Leave and appraisals handled by the apps', 'QCS policy links for compliance'],
    role: 'Built each tool with the HR team and connected them.',
  },
  {
    slug: 'ai-buddy',
    href: '/projects/ai-buddy',
    title: 'AI companion app for care clients',
    category: ['AI & Automation', 'Software'],
    type: 'SD Care', year: '2024', hue: 'green', icon: 'companion',
    tagline: 'A friendly check-in app for older clients, live on web, Android and iOS.',
    metric: { value: '3', label: 'platforms, one codebase' },
    tech: ['React', 'React Native', 'AI integration', 'MongoDB', 'Accessible design'],
    summary: 'An AI companion app for care clients, built for people who find most apps hard to use.',
    facts: [
      { label: 'For', value: 'SD Care clients' },
      { label: 'Platforms', value: 'Web, Android, iOS' },
      { label: 'My role', value: 'Design, build, store release' },
    ],
    cause: 'Clients wanted a friendly check-in and simple support outside care hours. The apps available were built for younger users: small text, deep menus, clinical tone. Something warmer and simpler was needed, and it had to work on whatever device the client already had.',
    before: ['Support only during visits', 'Apps too fiddly for the target users'],
    changed: ['Large text, few screens, natural conversation', 'One codebase shipped to web, Android and iOS', 'Better day-to-day contact between clients and the agency'],
    flow: [
      { label: 'Client', detail: 'Opens the app on a phone, tablet or the web.', icon: 'ui' },
      { label: 'Conversation', detail: 'An LLM holds a simple, friendly chat with guardrails on topics.', icon: 'brain' },
      { label: 'Records', detail: 'Preferences and check-ins stored in MongoDB.', icon: 'db' },
      { label: 'Agency', detail: 'Patterns surfaced to the care team.', icon: 'users' },
    ],
    methods: [
      { title: 'Accessibility first', detail: 'Large touch targets, high contrast, a handful of screens. Tested with the people who would use it.' },
      { title: 'One codebase', detail: 'React Native for the apps and React for the web, sharing logic.' },
    ],
    results: ['Live on web, Android and iOS', 'Designed for non-technical users', 'Natural conversation powered by an LLM', 'Better engagement and day-to-day communication with clients'],
    role: 'Designed and built the app and shipped it to the stores.',
  },
  {
    slug: 'website',
    href: '/projects/website',
    title: 'Unified company website',
    category: ['Web & Marketing'],
    type: 'SD Care', year: '2024', hue: 'pink', icon: 'web',
    tagline: 'Two company sites merged into one fast Next.js site with AI search and tracked ads.',
    tech: ['Next.js', 'Technical SEO', 'Core Web Vitals', 'AI smart search', 'Google Ads', 'Meta Ads', 'GA4'],
    summary: 'Two company websites merged into one fast site with AI search, ads tracking and solid SEO.',
    facts: [
      { label: 'For', value: 'SD Care and SD Care Agency' },
      { label: 'My role', value: 'Led design, build, SEO and ads' },
    ],
    cause: 'SD Care and SD Care Agency had separate websites. That split search authority between two domains, confused families looking for care, and doubled every content update. Ads ran without proper attribution, so nobody knew which campaigns brought enquiries.',
    before: ['Two sites, two domains, duplicated content', 'Ads with no end-to-end tracking', 'Slow pages on mobile'],
    changed: ['One Next.js site built for Core Web Vitals', 'AI smart search that answers common questions before they become calls', 'Google and Meta Ads with landing pages and GA4 attribution'],
    flow: [
      { label: 'Content audit', detail: 'Mapped every page on both sites and decided what to keep, merge or drop.', icon: 'sheet' },
      { label: 'Build', detail: 'Next.js, static where possible, with technical SEO baked in.', icon: 'ui' },
      { label: 'AI search', detail: 'Visitors ask a question and get an answer from the site’s content.', icon: 'brain' },
      { label: 'Ads', detail: 'Google and Meta campaigns with dedicated landing pages, tracked through Tag Manager and GA4.', icon: 'chart' },
    ],
    methods: [
      { title: 'Redirect everything', detail: 'Every old URL on both domains redirects to its new home, so search authority carried over.' },
      { title: 'Measure before and after', detail: 'Core Web Vitals and enquiry attribution were recorded before launch and compared after.' },
    ],
    results: ['Top Core Web Vitals scores', 'One brand, one domain, stronger SEO', 'AI search answers common questions before they become calls', 'Ads tracked end to end', 'A landing page for each service line'],
    role: 'Led the project: design, build, SEO and ads setup.',
  },
  {
    slug: 'interview-sim',
    href: '/projects/interview-sim',
    title: 'AI interview simulator',
    category: ['AI & Automation', 'Freelance'],
    type: 'Product', year: '2024', hue: 'violet', icon: 'interview',
    tagline: 'Upload a CV and a job ad; an AI recruiter interviews you for that role and scores the answers.',
    tech: ['LLM integration', 'Prompt engineering', 'React', 'Python', 'NLP'],
    summary: 'Upload a CV and a job description, and an AI recruiter interviews you for that role, then scores the answers and coaches you.',
    facts: [
      { label: 'For', value: 'Job candidates' },
      { label: 'My role', value: 'Designed and built the product' },
    ],
    cause: 'Candidates have no realistic way to practise interviews for a specific role and get honest feedback. Friends are kind, and generic question lists ignore the job description.',
    before: ['Generic question lists', 'No feedback on the actual answers'],
    changed: ['Questions built from the candidate’s CV and the target role', 'Each answer scored with specific feedback', 'Repeatable practice until the weak areas improve'],
    flow: [
      { label: 'Upload', detail: 'CV and job description.', icon: 'csv' },
      { label: 'Plan', detail: 'The LLM builds a question plan for that role and that candidate.', icon: 'brain' },
      { label: 'Interview', detail: 'Multi-question interview with follow-ups.', icon: 'ui' },
      { label: 'Score', detail: 'Each answer rated, with what to improve.', icon: 'chart' },
    ],
    methods: [
      { title: 'Ground every question in the documents', detail: 'The prompt cites the CV line or job requirement each question comes from, so the interview feels specific.' },
    ],
    results: ['Questions built from the candidate’s CV and the target role', 'Multi-question interviews with follow-ups', 'Scored feedback per answer', 'Coaching on weak areas', 'Repeatable practice'],
    role: 'Designed and built the product.',
  },
  {
    slug: 'insurance-analytics',
    href: '/projects/insurance-analytics',
    title: 'Motor insurance pricing analytics',
    category: ['Data & Finance'],
    type: 'MSc project', year: '2022', hue: 'orange', icon: 'insurance',
    tagline: 'Predicting claim cost per risk profile so prices compete without under-covering risk.',
    metric: { value: '+27%', label: 'pricing accuracy' },
    tech: ['R', 'Power BI', 'Excel', 'Predictive modelling', 'Statistics', 'Market research'],
    summary: 'Forecast the expected claim cost per vehicle and risk profile for a motor insurer, so prices could compete without under-covering risk.',
    facts: [
      { label: 'For', value: 'MSc Business Analytics, University of Surrey' },
      { label: 'My role', value: 'Solo project' },
    ],
    cause: 'Pricing built on thin historical analysis led to mispriced policies: too high to win business, or too low to cover claims. The insurer needed a model that explained claim cost by the things it could actually price on.',
    before: ['Prices set from broad averages', 'Risk differences between drivers and vehicles not captured'],
    changed: ['Claim cost predicted by vehicle type, age and driver history', 'Pricing benchmarked against market data', '27% better pricing accuracy; cost of risk down 15%'],
    flow: [
      { label: 'Historical data', detail: 'Sales and claims history, cleaned and joined.', icon: 'csv' },
      { label: 'Modelling', detail: 'Predictive models for claim cost and risk profile in R.', icon: 'chart' },
      { label: 'Benchmark', detail: 'Compared against competitor pricing from market research.', icon: 'sheet' },
      { label: 'Pricing framework', detail: 'Recommended prices by risk segment, presented in Power BI.', icon: 'ui' },
    ],
    methods: [
      { title: 'Segment, then model', detail: 'Risk profiles were defined first, then claim cost modelled within each, which kept the model explainable.' },
    ],
    measures: [
      { label: 'Pricing accuracy', before: 'Baseline', after: '+27%' },
      { label: 'Cost of risk', before: 'Baseline', after: '−15%' },
    ],
    results: ['27% better pricing accuracy', '15% lower cost of risk', 'Pricing benchmarked against competitors', 'Risk profiles by vehicle type, age and driver history'],
    role: 'Solo MSc project at the University of Surrey.',
  },
  {
    slug: 'intel-arc-lora',
    href: '/work/intel-arc-lora',
    title: 'Local LoRA training on Intel Arc',
    category: ['AI & Automation'],
    type: 'Build log', year: '2026', hue: 'blue', icon: 'lora',
    tagline: 'Own your AI likeness: a character model trained on a laptop GPU in about 25 minutes.',
    metric: { value: '~25m', label: 'to train a LoRA' },
    tech: ['ComfyUI', 'Stable Diffusion', 'LoRA', 'Python', 'Intel XPU', 'AnimateDiff'],
  },
]

/* ───────────────────────── Skills ───────────────────────── */

export type SkillGroup = { category: string; hue: Hue; blurb: string; skills: { name: string; match?: string[] }[] }

export const skillGroups: SkillGroup[] = [
  {
    category: 'Data engineering & analytics', hue: 'accent', blurb: 'Pipelines, models and dashboards people act on.',
    skills: [
      { name: 'Python (pandas, NumPy)', match: ['Python', 'pandas'] }, { name: 'SQL / PostgreSQL' }, { name: 'Power BI', match: ['Power BI'] },
      { name: 'R', match: ['R'] }, { name: 'Excel (advanced)', match: ['Excel'] }, { name: 'Predictive modelling', match: ['Predictive modelling', 'Statistics'] },
      { name: 'Financial modelling', match: ['Financial modelling', 'Scenario planning', 'Sensitivity analysis'] }, { name: 'KPI design' }, { name: 'Scikit-learn' }, { name: 'IBM SPSS Modeler' }, { name: 'Stata' }, { name: 'SIMUL8' },
    ],
  },
  {
    category: 'AI & automation', hue: 'green', blurb: 'Agents and pipelines that do real work, unattended.',
    skills: [
      { name: 'Voice agents (Vapi)', match: ['Vapi', 'Voice AI'] }, { name: 'Agentic systems', match: ['Agentic AI'] }, { name: 'LLM integration', match: ['LLM integration', 'AI integration'] },
      { name: 'Prompt design', match: ['Prompt design', 'Prompt engineering'] }, { name: 'Speech & TTS', match: ['Inworld TTS-2', 'Streaming audio'] }, { name: 'NLP & sentiment', match: ['NLP', 'Sentiment analysis'] },
      { name: 'Workflow automation', match: ['Email automation', 'AppSheet', 'Monday.com'] }, { name: 'LoRA training', match: ['LoRA'] }, { name: 'AI search', match: ['AI smart search'] },
    ],
  },
  {
    category: 'Software & cloud', hue: 'blue', blurb: 'Apps that teams open every day, hosted properly.',
    skills: [
      { name: 'React / React Native', match: ['React', 'React Native'] }, { name: 'Next.js', match: ['Next.js'] }, { name: 'TypeScript', match: ['TypeScript'] },
      { name: 'Streamlit', match: ['Streamlit'] }, { name: 'MongoDB', match: ['MongoDB'] }, { name: 'Docker & Render', match: ['Docker', 'Render'] },
      { name: 'Vercel Edge Functions', match: ['Vercel Edge Functions'] }, { name: 'Microsoft Graph & SharePoint', match: ['Microsoft Graph', 'SharePoint'] }, { name: 'Google Sheets API', match: ['Google Sheets'] },
      { name: 'Excel & PDF generation', match: ['xlsxwriter', 'openpyxl', 'LibreOffice'] }, { name: 'Core Web Vitals & SEO', match: ['Core Web Vitals', 'Technical SEO'] },
    ],
  },
  {
    category: 'Business & compliance', hue: 'violet', blurb: 'Finance, audits and the language of operations.',
    skills: [
      { name: 'Process analysis' }, { name: '5-year business planning' }, { name: 'ISO 9001:2015' }, { name: 'CQC audit support' },
      { name: 'Payroll & invoicing rules', match: ['QuickBooks CSV'] }, { name: 'Stakeholder work (CEO, finance)' },
    ],
  },
  {
    category: 'Marketing & ads', hue: 'pink', blurb: 'Getting the right people to the thing you built.',
    skills: [
      { name: 'Google Ads', match: ['Google Ads'] }, { name: 'Meta Ads', match: ['Meta Ads'] }, { name: 'GA4 & Tag Manager', match: ['GA4'] },
      { name: 'Landing pages' }, { name: 'Attribution & conversion tracking' },
    ],
  },
]

export const marqueeTech = ['Python', 'pandas', 'Power BI', 'React', 'Next.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Streamlit', 'Docker', 'Vapi', 'Inworld', 'Microsoft Graph', 'ComfyUI', 'R', 'Excel']

/* ───────────────────────── Beyond the day job ───────────────────────── */

export type Drawing = { src: string; caption: string; tool: string }
export const drawings: Drawing[] = []

export const beyond = {
  intro: 'Before data, I trained as an electrical engineer and spent a lot of time drawing. I still do: floor plans in AutoCAD, 3D models in SketchUp and renders in V-Ray.',
  tools: ['AutoCAD', 'SketchUp Pro', 'V-Ray'],
}

/* ───────────────────────── GitHub ───────────────────────── */

export const githubRepos = [
  'vapi-inworld-voice',
  'portfolio',
  'Online-Shoppers-purchasing-prediction',
  'Airline-Passenger-Satisfaction',
  'Effect-of-Apps-on-Users',
  'Market-Share-of-Cryptocurrencies',
]
