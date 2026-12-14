import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import ThemeProvider from '@/components/ThemeProvider'
import VapiProvider from '@/components/VapiProvider'
import Background from '@/components/Background'
import CommandPalette from '@/components/CommandPalette'
import RecruiterPanel from '@/components/RecruiterPanel'
import './globals.css'

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' })
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap' })
const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Varun Thallapelly',
  url: 'https://varunthallapelly.com',
  jobTitle: 'Data & AI Engineer',
  description: 'Builds data pipelines, automations and AI voice agents. Finalist at the Surrey Care Awards 2026 and Stars of Social Care 2026.',
  image: 'https://varunthallapelly.com/images/varun_profile.avif',
  address: { '@type': 'PostalAddress', addressLocality: 'Guildford', addressCountry: 'GB' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'University of Surrey' },
    { '@type': 'CollegeOrUniversity', name: 'Kakatiya Institute of Technology & Science' },
  ],
  award: [
    'Finalist, Surrey Care Awards 2026 (Digital & Technology Innovation)',
    'Finalist, Stars of Social Care Awards 2026 (The Awesome Administrator Award)',
  ],
  knowsAbout: ['Data Engineering', 'Python', 'Power BI', 'Workflow Automation', 'AI Voice Agents', 'LLM Integration', 'Financial Modelling', 'React', 'Next.js'],
  sameAs: ['https://github.com/varungopithallapelly', 'https://www.linkedin.com/in/varun-gopi-thallapelly/'],
}

const title = 'Varun Thallapelly | Data & AI Engineer, Guildford UK'
const description = 'I build data pipelines, automations and AI agents that teams use every day. Payroll cut from a week to a day, invoicing from two weeks to one, and an AI that answers in my own voice.'

export const metadata: Metadata = {
  metadataBase: new URL('https://varunthallapelly.com'),
  alternates: { canonical: '/' },
  title,
  description,
  keywords: ['Data Engineer', 'AI Engineer', 'Automation', 'Python', 'Power BI', 'Voice AI', 'Guildford', 'Surrey'],
  authors: [{ name: 'Varun Thallapelly' }],
  openGraph: { title, description, url: 'https://varunthallapelly.com', siteName: 'Varun Thallapelly', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3EFE7' },
    { media: '(prefers-color-scheme: dark)', color: '#121110' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${bricolage.variable} ${instrument.variable} ${geist.variable} ${geistMono.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-ND4Z9NR5');`,
        }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Theme: light by default; respects a saved choice. Runs before paint. */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light');}catch(e){}})();`,
        }} />
      </head>
      <body>
        <noscript dangerouslySetInnerHTML={{
          __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-ND4Z9NR5" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
        }} />
        <ThemeProvider>
          <VapiProvider>
            <Background />
            <div className="relative z-10">{children}</div>
            <CommandPalette />
            <RecruiterPanel />
          </VapiProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
