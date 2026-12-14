'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Briefcase, GraduationCap, Mail, MapPin, Phone } from 'lucide-react'
import { education, jobs, profile, socials, stats } from '@/lib/data'
import { CountUp, Em, Reveal, SectionHeading, SpotlightCard } from './ui'
import { GithubIcon, InstagramIcon, LinkedinIcon } from './icons'

function LiveClock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    const tick = () => setNow(new Date())
    const t0 = setTimeout(tick, 0)
    const t = setInterval(tick, 1000)
    return () => { clearTimeout(t0); clearInterval(t) }
  }, [])

  const fmt = (o: Intl.DateTimeFormatOptions) => now ? new Intl.DateTimeFormat('en-GB', { timeZone: profile.timezone, ...o }).format(now) : '--'
  const hour = now ? Number(fmt({ hour: '2-digit', hour12: false })) : 12
  const awake = hour >= 8 && hour < 23

  return (
    <div>
      <div className="num text-[clamp(36px,4.5vw,52px)] leading-none text-ink">
        {fmt({ hour: '2-digit', minute: '2-digit', hour12: false })}
        <span className="ml-1 text-[0.45em] font-medium text-subtle">:{fmt({ second: '2-digit' }).padStart(2, '0')}</span>
      </div>
      <p className="mt-3 flex items-center gap-2 text-[13px] text-muted">
        <span className={`size-2 rounded-full ${awake ? 'bg-green pulse-dot' : 'bg-subtle'}`} />
        {awake ? 'Probably awake. Replies are quick.' : 'Probably asleep. I’ll reply in the morning.'}
      </p>
    </div>
  )
}

const links = [
  { label: 'GitHub', href: socials.github, icon: <GithubIcon size={17} /> },
  { label: 'LinkedIn', href: socials.linkedin, icon: <LinkedinIcon size={17} /> },
  { label: 'Instagram', href: socials.instagram, icon: <InstagramIcon size={17} /> },
  { label: 'Email', href: socials.email, icon: <Mail size={17} /> },
  { label: profile.phone, href: profile.phoneHref, icon: <Phone size={17} /> },
]

export default function About() {
  const current = jobs.find(j => j.current)!

  return (
    <section id="about" className="relative py-[clamp(90px,12vw,150px)]">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={<>Software people <Em>actually</Em> use.</>}
          intro="Not dashboards that only look good in demos. Systems a finance team opens every pay run, and that change what the business can afford."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4 md:row-span-2">
            <SpotlightCard className="h-full p-7 sm:p-9" hover={false}>
              <p className="eyebrow mb-6">The short version</p>
              <div className="space-y-5 text-[17px] leading-[1.8] text-muted">
                <p>
                  I&apos;m a <strong className="font-semibold text-ink">{profile.headline}</strong> in Guildford, with an MSc in Business Analytics from the
                  University of Surrey and a background in electrical engineering. I take messy data and slow manual processes and turn them
                  into systems that run on their own.
                </p>
                <p>
                  At SD Care I built the payroll engine (a week of work, now a day), the invoicing system (two weeks, now a day) and the
                  cashflow model the CEO used to cut loan repayments by £10,200 a month. I also built the BI dashboards, the HR tools and the
                  company website, and supported the audits that got both entities a Good CQC rating.
                </p>
                <p>
                  Outside work I build with voice and AI: a support agent that takes calls for three optical galleries in 72 languages, and an
                  assistant that answers questions about me in my own cloned voice. <strong className="font-semibold text-ink">I like shipping things that get used.</strong>
                </p>
              </div>
              <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-7 sm:grid-cols-4">
                {stats.map(s => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="num text-[28px] leading-none text-ink"><CountUp to={s.value} suffix={s.suffix} /></dd>
                    <dd className="mt-2 text-[12.5px] leading-snug text-muted">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.05} className="md:col-span-2">
            <SpotlightCard className="h-full p-7" hover={false}>
              <p className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                <MapPin size={13} /> Guildford · local time
              </p>
              <LiveClock />
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-2">
            <SpotlightCard className="h-full p-7" hover={false}>
              <p className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                <Briefcase size={13} /> Currently
              </p>
              <p className="font-display text-[22px] font-bold leading-tight tracking-tight text-ink">{current.title}</p>
              <p className="mt-1 text-[15px] text-muted">{current.company}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[color-mix(in_oklab,var(--green)_12%,transparent)] px-3 py-1 font-mono text-[11px] text-green">
                <span className="size-1.5 rounded-full bg-green pulse-dot" /> {current.period}
              </p>
            </SpotlightCard>
          </Reveal>

          {education.map((e, i) => (
            <Reveal key={e.degree} delay={0.05 * i} className="md:col-span-3">
              <SpotlightCard className="h-full p-7" hover={false}>
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface-2 text-muted"><GraduationCap size={18} /></span>
                  <span className="font-mono text-[11px] text-subtle">{e.period}</span>
                </div>
                <p className="mt-6 font-display text-[21px] font-bold leading-tight tracking-tight text-ink">{e.degree}</p>
                <p className="mt-1 text-[15px] text-muted">{e.school}</p>
                <p className="mt-1 text-[13px] text-subtle">{e.location}</p>
              </SpotlightCard>
            </Reveal>
          ))}

          <Reveal className="md:col-span-6">
            <div className="card flex flex-wrap items-center gap-2 p-3">
              <span className="px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Find me on</span>
              {links.map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 rounded-full border border-line bg-surface-2 py-2 pl-2.5 pr-4 text-[14px] font-medium text-ink transition-colors hover:border-ink"
                >
                  <span className="grid size-7 place-items-center rounded-full bg-surface text-muted">{l.icon}</span>
                  {l.label}
                  <ArrowUpRight size={14} className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
