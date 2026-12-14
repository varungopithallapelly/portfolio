'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react'
import { hue, projectCategories, projects, type Project } from '@/lib/data'
import { EASE, Em, SectionHeading, SpotlightCard } from './ui'
import ProjectIcon from './ProjectIcon'

/* Code-built visual for the card header: the pipeline as a strip, or a small chart. */
function Visual({ p, c, big }: { p: Project; c: string; big: boolean }) {
  if (p.flow && p.flow.length) {
    const steps = p.flow.slice(0, big ? 6 : 4)
    return (
      <div className="absolute inset-x-5 bottom-5 flex items-center gap-1.5 overflow-hidden" style={{ maskImage: 'linear-gradient(90deg, #000 85%, transparent)' }}>
        {steps.map((s, i) => (
          <div key={s.label} className="flex items-center gap-1.5">
            <span
              className="whitespace-nowrap rounded-md border px-2 py-1 font-mono text-[10.5px] text-ink transition-transform duration-500 group-hover:-translate-y-0.5"
              style={{ borderColor: `color-mix(in oklab, ${c} 35%, var(--line))`, background: 'color-mix(in oklab, var(--surface) 85%, transparent)', transitionDelay: `${i * 40}ms` }}
            >
              {s.label}
            </span>
            {i < steps.length - 1 && <ChevronRight size={12} className="shrink-0" style={{ color: c }} />}
          </div>
        ))}
      </div>
    )
  }
  if (p.chart === 'cashflow') {
    return (
      <svg viewBox="0 0 200 70" className="absolute bottom-4 left-5 h-[64px] w-[180px]" aria-hidden>
        <g fill={c}>
          <rect x="20" y="8" width="44" height="56" rx="4" opacity="0.4" />
          <rect x="100" y="30" width="44" height="34" rx="4" />
        </g>
        <g fontFamily="var(--font-mono)" fontSize="9" fill="var(--muted)">
          <text x="22" y="4" dominantBaseline="hanging" dy="-9">£25.2k</text>
          <text x="104" y="26">£15k</text>
        </g>
      </svg>
    )
  }
  return null
}

function ProjectCard({ p, big }: { p: Project; big: boolean }) {
  const c = hue(p.hue)
  const cta = p.summary ? 'Read the full case study' : 'Read the build log'
  return (
    <Link href={p.href} className="group block h-full rounded-[20px] focus-visible:outline-offset-4">
      <SpotlightCard spot={c} className="flex h-full flex-col">
        {/* Visual header */}
        <div
          className={`relative overflow-hidden rounded-t-[19px] border-b border-line ${big ? 'h-[250px]' : 'h-[190px]'}`}
          style={{ background: `linear-gradient(140deg, color-mix(in oklab, ${c} 18%, var(--surface)) 0%, color-mix(in oklab, ${c} 5%, var(--surface)) 100%)` }}
        >
          <div
            className="absolute inset-0 opacity-50 transition-transform duration-700 group-hover:scale-105"
            style={{ background: `repeating-radial-gradient(circle at 85% 120%, transparent 0 22px, color-mix(in oklab, ${c} 14%, transparent) 22px 23px)` }}
          />
          <div className="absolute left-5 top-5 flex gap-2">
            <span className="rounded-full border border-line bg-surface/80 px-2.5 py-1 font-mono text-[11px] text-muted backdrop-blur">{p.type}</span>
            <span className="rounded-full border border-line bg-surface/80 px-2.5 py-1 font-mono text-[11px] text-muted backdrop-blur">{p.year}</span>
          </div>
          <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-ink text-bg opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
          <span
            className={`absolute left-5 grid place-items-center rounded-2xl border border-line bg-surface shadow-[var(--shadow-md)] ${big ? 'top-[72px] size-16' : 'top-[62px] size-14'}`}
            style={{ color: c }}
          >
            <ProjectIcon name={p.icon} size={big ? 30 : 26} />
          </span>
          {p.metric && (
            <div className={`absolute right-5 text-right ${p.flow || p.chart ? (big ? 'top-[76px]' : 'top-[64px]') : 'bottom-5'}`}>
              <p className={`num leading-none ${big ? 'text-[42px]' : 'text-[30px]'}`} style={{ color: c }}>{p.metric.value}</p>
              <p className="mt-1 font-mono text-[11px] text-muted">{p.metric.label}</p>
            </div>
          )}
          <Visual p={p} c={c} big={big} />
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className={`font-display font-bold leading-tight tracking-tight text-ink ${big ? 'text-[26px]' : 'text-[20px]'}`}>{p.title}</h3>
          <p className="mt-2 text-[14.5px] leading-snug text-muted">{p.tagline}</p>
          <div className="mt-auto pt-5">
            <div className="flex flex-wrap gap-1.5">
              {p.tech.slice(0, big ? 5 : 3).map(t => <span key={t} className="chip !py-1.5 !text-[11px]">{t}</span>)}
              {p.tech.length > (big ? 5 : 3) && <span className="chip !py-1.5 !text-[11px]">+{p.tech.length - (big ? 5 : 3)}</span>}
            </div>
            <p className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink">
              <span className="underline-draw group-hover:bg-[length:100%_1.5px]">{cta}</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" style={{ color: c }} />
            </p>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const list = useMemo(() => (filter === 'All' ? projects : projects.filter(p => p.category.includes(filter))), [filter])

  return (
    <section id="projects" className="relative border-y border-line bg-[color-mix(in_oklab,var(--bg-2)_70%,transparent)] py-[clamp(90px,12vw,150px)]">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Selected work"
          title={<>Things I&apos;ve <Em>built</Em>.</>}
          intro="Click any project to read the full case study: why we did it, what changed, how it flows, the methods and the trade-offs."
        />

        <LayoutGroup>
          <div className="no-bar mt-10 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter projects">
            {projectCategories.map(cat => {
              const on = filter === cat
              const n = cat === 'All' ? projects.length : projects.filter(p => p.category.includes(cat)).length
              return (
                <button key={cat} role="tab" aria-selected={on} onClick={() => setFilter(cat)}
                  className={`relative isolate flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] font-medium transition-colors ${on ? 'border-ink text-bg' : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink'}`}
                >
                  {on && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                  {cat}
                  <span className={`font-mono text-[11px] ${on ? 'opacity-70' : 'text-subtle'}`}>{n}</span>
                </button>
              )
            })}
          </div>

          <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => {
                const big = filter === 'All' && !!p.featured
                const wide = big && i === 0
                return (
                  <motion.div
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, delay: i * 0.03, ease: EASE }}
                    className={wide ? 'md:col-span-2' : ''}
                  >
                    <ProjectCard p={p} big={big} />
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  )
}
