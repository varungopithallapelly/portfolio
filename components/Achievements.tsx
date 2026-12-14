'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Calendar, ExternalLink, MapPin, Users } from 'lucide-react'
import { awards, metrics, processes } from '@/lib/data'
import { Em, Reveal, SectionHeading } from './ui'

const MAX = 14

export default function Achievements() {
  const [after, setAfter] = useState(true)

  return (
    <section id="achievements" className="relative border-y border-line bg-[color-mix(in_oklab,var(--bg-2)_70%,transparent)] py-[clamp(90px,12vw,150px)]">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Achievements"
          title={<>Shortlisted twice in 2026, <Em>and the numbers behind it</Em>.</>}
          intro="The systems I built at SD Care were shortlisted against the largest care providers in Surrey. Below, the two awards and the figures the business actually saw."
        />

        {/* Awards: portrait photo left, text right */}
        <div className="mt-14 space-y-5">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={0.05 * i}>
              <article className="card card-hover grid overflow-hidden md:grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr]">
                <div className="relative aspect-[4/3] bg-surface-2 sm:aspect-[16/10] md:aspect-auto md:min-h-[420px]">
                  <Image src={a.photo} alt={a.photoAlt} fill sizes="(max-width: 768px) 100vw, 340px" className="object-cover object-[center_25%]" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-bg backdrop-blur">
                    <Award size={12} /> Finalist
                  </span>
                  {a.badge && (
                    <span className="absolute bottom-4 right-4 h-[52px] w-[76px] overflow-hidden rounded-lg border border-white/40 shadow-[var(--shadow-md)]">
                      <Image src={a.badge} alt={a.badgeAlt ?? ''} fill sizes="76px" className="object-cover" />
                    </span>
                  )}
                </div>
                <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">{a.title}</p>
                  <h3 className="mt-2 font-display text-[clamp(24px,2.8vw,34px)] font-bold leading-tight tracking-tight text-ink">{a.category}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="chip">{a.body}</span>
                    <span className="chip"><Calendar size={12} />{a.date}</span>
                    <span className="chip"><MapPin size={12} />{a.venue}</span>
                    {a.with && <span className="chip"><Users size={12} />with {a.with}</span>}
                  </div>
                  <blockquote className="mt-6 border-l-2 border-accent pl-5">
                    <p className="font-serif text-[clamp(19px,2vw,23px)] leading-[1.4] text-ink">&ldquo;{a.quote}&rdquo;</p>
                    <footer className="mt-2 font-mono text-[11px] text-subtle">{a.quoteBy}</footer>
                  </blockquote>
                  <p className="mt-6 max-w-[62ch] text-[15px] leading-relaxed text-muted">{a.note}</p>
                  <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-7">
                    <a href={a.article} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink">
                      <span className="underline-draw">Read the article</span> <ExternalLink size={13} className="text-subtle" />
                    </a>
                    {a.listing && (
                      <a href={a.listing} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-ink">
                        <span className="underline-draw">Official finalist list</span> <ExternalLink size={13} className="text-subtle" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Numbers */}
        <Reveal className="mt-16">
          <div className="mb-6 flex items-center gap-3">
            <span className="eyebrow">The numbers</span>
            <span className="h-px flex-1 bg-line" />
          </div>
          <div className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map(m => {
              const inner = (
                <>
                  <p className="num text-[clamp(26px,2.6vw,34px)] leading-none text-ink">{m.value}</p>
                  <p className="mt-3 text-[13.5px] leading-snug text-muted">{m.label}</p>
                  {m.href && <ArrowUpRight size={15} className="mt-3 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />}
                </>
              )
              const cls = 'group block h-full bg-surface p-6 transition-colors sm:p-7'
              return m.href
                ? <Link key={m.label} href={m.href} className={`${cls} hover:bg-surface-2`}>{inner}</Link>
                : <div key={m.label} className={cls}>{inner}</div>
            })}
          </div>
        </Reveal>

        {/* Process time */}
        <Reveal className="mt-6">
          <div className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[18px] font-semibold text-ink">Process time</p>
                <p className="text-[13.5px] text-muted">Flip the switch to compare.</p>
              </div>
              <div role="radiogroup" aria-label="Before or after" className="flex rounded-full border border-line bg-surface-2 p-1">
                {[false, true].map(v => (
                  <button key={String(v)} role="radio" aria-checked={after === v} onClick={() => setAfter(v)}
                    className={`relative isolate rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${after === v ? 'text-bg' : 'text-muted hover:text-ink'}`}
                  >
                    {after === v && <motion.span layoutId="impact-toggle" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                    {v ? 'After' : 'Before'}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-7 grid gap-7 md:grid-cols-2">
              {processes.map(p => {
                const val = after ? p.after : p.before
                return (
                  <Link key={p.name} href={p.href} className="group block">
                    <div className="mb-2.5 flex items-baseline justify-between gap-3">
                      <span className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
                        {p.name}
                        <ArrowUpRight size={14} className="text-subtle opacity-0 transition-all group-hover:opacity-100" />
                      </span>
                      <motion.span key={val} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="num text-[22px] text-ink">
                        {val} <span className="text-[13px] font-medium text-subtle">{val === 1 ? 'day' : p.unit}</span>
                      </motion.span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-surface-2 ring-1 ring-line">
                      <motion.div className="h-full rounded-full" initial={false}
                        animate={{ width: `${(val / MAX) * 100}%`, backgroundColor: after ? 'var(--green)' : 'var(--subtle)' }}
                        transition={{ type: 'spring', stiffness: 110, damping: 22 }}
                      />
                    </div>
                    <p className="mt-2 text-[12.5px] leading-snug text-subtle">{p.note}</p>
                  </Link>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
