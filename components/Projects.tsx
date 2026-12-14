'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { hue, projectCategories, projects, type Project } from '@/lib/data'
import { EASE, Em, Reveal, SectionHeading } from './ui'
import ProjectIcon from './ProjectIcon'

/* Code-built preview panel for the hovered project */
function Preview({ p }: { p: Project }) {
  const c = hue(p.hue)
  return (
    <motion.div
      key={p.slug}
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: EASE }}
      className="card flex h-full flex-col overflow-hidden"
    >
      <div className="relative flex-1 overflow-hidden p-7" style={{ background: `linear-gradient(160deg, color-mix(in oklab, ${c} 16%, var(--surface)) 0%, var(--surface) 70%)` }}>
        <div className="flex items-start justify-between">
          <span className="grid size-14 place-items-center rounded-2xl border border-line bg-surface" style={{ color: c }}><ProjectIcon name={p.icon} size={28} /></span>
          {p.metric && (
            <div className="text-right">
              <p className="num text-[40px] leading-none" style={{ color: c }}>{p.metric.value}</p>
              <p className="mt-1.5 text-[12.5px] text-muted">{p.metric.label}</p>
            </div>
          )}
        </div>
        <p className="mt-10 font-serif text-[clamp(22px,2.2vw,28px)] leading-[1.3] text-ink">{p.tagline}</p>
        {p.flow && (
          <div className="mt-8 flex flex-wrap items-center gap-y-2">
            {p.flow.slice(0, 5).map((s, i, arr) => (
              <span key={s.label} className="flex items-center">
                <span className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px] text-muted">{s.label}</span>
                {i < arr.length - 1 && <ChevronRight size={12} className="mx-1" style={{ color: c }} />}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5 border-t border-line p-5">
        {p.tech.slice(0, 6).map(t => <span key={t} className="chip !py-1.5 !text-[11px]">{t}</span>)}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const list = useMemo(() => (filter === 'All' ? projects : projects.filter(p => p.category.includes(filter))), [filter])
  const [hovered, setHovered] = useState<string | null>(null)
  const current = list.find(p => p.slug === hovered) ?? list[0]

  return (
    <section id="projects" className="relative border-y border-line bg-[color-mix(in_oklab,var(--bg-2)_70%,transparent)] py-[clamp(90px,12vw,150px)]">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Selected work"
          title={<>Things I&apos;ve <Em>built</Em>.</>}
          intro="Each one is a full case study: why we did it, what changed, how it flows, the methods and the trade-offs."
        />

        <LayoutGroup>
          <div className="no-bar mt-10 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter projects">
            {projectCategories.map(cat => {
              const on = filter === cat
              const n = cat === 'All' ? projects.length : projects.filter(p => p.category.includes(cat)).length
              return (
                <button key={cat} role="tab" aria-selected={on} onClick={() => { setFilter(cat); setHovered(null) }}
                  className={`relative isolate flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] font-medium transition-colors ${on ? 'border-ink text-bg' : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink'}`}
                >
                  {on && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                  {cat}
                  <span className={`font-mono text-[11px] ${on ? 'opacity-70' : 'text-subtle'}`}>{n}</span>
                </button>
              )
            })}
          </div>
        </LayoutGroup>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_440px] lg:gap-10">
          {/* List */}
          <Reveal>
            <ol className="divide-y divide-line border-y border-line" onMouseLeave={() => setHovered(null)}>
              <AnimatePresence initial={false}>
                {list.map((p, i) => {
                  const c = hue(p.hue)
                  const on = current?.slug === p.slug
                  return (
                    <motion.li key={p.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                      <Link
                        href={p.href}
                        onMouseEnter={() => setHovered(p.slug)}
                        onFocus={() => setHovered(p.slug)}
                        className={`group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 transition-colors sm:gap-6 ${on ? 'lg:bg-surface' : ''} lg:-mx-4 lg:rounded-2xl lg:px-4`}
                      >
                        <span className="grid size-11 place-items-center rounded-xl border border-line bg-surface transition-colors" style={{ color: on ? c : 'var(--muted)' }}>
                          <ProjectIcon name={p.icon} size={20} />
                        </span>
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-baseline gap-x-3">
                            <span className="font-display text-[clamp(19px,2.2vw,24px)] font-bold tracking-tight text-ink">{p.title}</span>
                            <span className="font-mono text-[11px] text-subtle">{p.type} · {p.year}</span>
                          </span>
                          <span className="mt-1 block text-[14.5px] leading-snug text-muted lg:truncate">{p.tagline}</span>
                          {/* Mobile/tablet: show the metric and tech inline since there's no preview panel */}
                          <span className="mt-3 flex flex-wrap items-center gap-1.5 lg:hidden">
                            {p.metric && <span className="chip tint !py-1 !text-[11px]" style={{ ['--c' as string]: c }}>{p.metric.value} {p.metric.label}</span>}
                            {p.tech.slice(0, 3).map(t => <span key={t} className="chip !py-1 !text-[11px]">{t}</span>)}
                          </span>
                        </span>
                        <span className="grid size-10 place-items-center rounded-full border border-line text-subtle transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-bg">
                          <ArrowUpRight size={16} />
                        </span>
                        <span className="sr-only">{String(i + 1).padStart(2, '0')}</span>
                      </Link>
                    </motion.li>
                  )
                })}
              </AnimatePresence>
            </ol>
          </Reveal>

          {/* Sticky preview (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-24 h-[560px]">
              <AnimatePresence mode="wait">{current && <Preview p={current} />}</AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
