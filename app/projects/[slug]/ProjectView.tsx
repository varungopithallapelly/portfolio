'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, ChartColumn, Brain, Check, ChevronDown, ChevronRight, Cloud, Database, ExternalLink,
  FileSpreadsheet, FileText, Lock, Mail, Monitor, PhoneCall, Sheet, Users, Workflow, type LucideProps,
} from 'lucide-react'
import { hue, projects, type FlowIcon, type FlowStep, type Project } from '@/lib/data'
import ProjectIcon from '@/components/ProjectIcon'
import Monogram from '@/components/Monogram'
import { GithubIcon } from '@/components/icons'
import { EASE, Reveal } from '@/components/ui'

const flowIcons: Record<FlowIcon, React.ComponentType<LucideProps>> = {
  csv: FileText, sheet: Sheet, rules: Workflow, excel: FileSpreadsheet, pdf: FileText, cloud: Cloud, lock: Lock,
  phone: PhoneCall, brain: Brain, voice: AudioLines, bridge: Workflow, db: Database, ui: Monitor, chart: ChartColumn, mail: Mail, users: Users,
}

/* ── Table of contents (sticky on desktop, chip row on smaller screens) ── */
function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id)
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-20% 0px -65% 0px' },
    )
    items.forEach(i => { const el = document.getElementById(i.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [items])

  return (
    <nav aria-label="On this page" className="min-w-0 lg:sticky lg:top-24">
      <p className="mb-3 hidden font-mono text-[11px] uppercase tracking-[0.16em] text-subtle lg:block">On this page</p>
      <ol className="no-bar flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:gap-0.5 lg:overflow-visible">
        {items.map((i, n) => {
          const on = active === i.id
          return (
            <li key={i.id} className="shrink-0">
              <a
                href={`#${i.id}`}
                className={`flex items-center gap-2.5 rounded-full px-3 py-1.5 text-[13.5px] transition-colors lg:rounded-lg lg:px-2.5 ${on ? 'bg-surface text-ink shadow-[var(--shadow-sm)] lg:bg-transparent lg:shadow-none' : 'text-muted hover:text-ink'}`}
              >
                <span className={`hidden h-px w-3 transition-all lg:block ${on ? 'w-5 bg-accent' : 'bg-line-strong'}`} />
                <span className="font-mono text-[11px] text-subtle lg:hidden">{String(n + 1).padStart(2, '0')}</span>
                {i.label}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/* ── Section wrapper ── */
function Block({ id, n, title, children, intro }: { id: string; n: number; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="scroll-mt-28" style={undefined}>
      <div id={id} className="scroll-mt-28">
        <div className="mb-5 flex items-baseline gap-3">
          <span className="font-mono text-[11.5px] text-subtle">{String(n).padStart(2, '0')}</span>
          <h2 className="font-display text-[clamp(24px,3vw,32px)] font-bold tracking-[-0.02em] text-ink">{title}</h2>
        </div>
        {intro && <p className="mb-5 max-w-[60ch] text-[15px] text-subtle">{intro}</p>}
        {children}
      </div>
    </Reveal>
  )
}

/* ── Clickable pipeline ── */
function FlowDiagram({ steps, c }: { steps: FlowStep[]; c: string }) {
  const [sel, setSel] = useState(0)
  const step = steps[sel]
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); setSel(s => Math.min(s + 1, steps.length - 1)) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setSel(s => Math.max(s - 1, 0)) }
  }
  return (
    <div className="card overflow-hidden" onKeyDown={onKey}>
      <div className="no-bar flex items-stretch overflow-x-auto p-4" role="tablist" aria-label="Pipeline steps">
        {steps.map((s, i) => {
          const Icon = flowIcons[s.icon ?? 'rules']
          const on = i === sel
          return (
            <div key={s.label} className="flex shrink-0 items-center">
              <button
                role="tab" aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => setSel(i)}
                className={`flex min-w-[118px] flex-col items-center gap-2 rounded-2xl border px-3 py-3.5 text-center transition-all ${on ? 'border-transparent text-ink' : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink'}`}
                style={on ? { background: `color-mix(in oklab, ${c} 10%, var(--surface))`, boxShadow: `inset 0 0 0 1.5px ${c}` } : undefined}
              >
                <span className="grid size-9 place-items-center rounded-xl border border-line bg-surface" style={{ color: c }}><Icon size={17} /></span>
                <span className="text-[12.5px] font-semibold leading-tight">{s.label}</span>
                <span className="font-mono text-[10px] text-subtle">0{i + 1}</span>
              </button>
              {i < steps.length - 1 && (
                <span className="relative mx-1 h-px w-6" style={{ background: `color-mix(in oklab, ${c} 50%, var(--line))` }}>
                  <ChevronRight size={12} className="absolute -right-1.5 -top-[5.5px]" style={{ color: c }} />
                </span>
              )}
            </div>
          )
        })}
      </div>
      <div className="border-t border-line bg-surface-2 px-5 py-4">
        <AnimatePresence mode="wait">
          <motion.p key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="text-[15px] leading-relaxed text-muted">
            <strong className="mr-2 text-ink">{step.label}.</strong>{step.detail}
          </motion.p>
        </AnimatePresence>
        <p className="mt-2 font-mono text-[10.5px] text-subtle">Click a step, or use the arrow keys.</p>
      </div>
    </div>
  )
}

/* ── Before / after columns ── */
function ListCol({ title, items, tone, on }: { title: string; items: string[]; tone: string; on: boolean }) {
  return (
    <div className={`card p-6 ${on ? '' : 'bg-surface-2'}`}>
      <p className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: tone }}>
        <span className="size-2 rounded-full" style={{ background: tone }} />{title}
      </p>
      <ul className="space-y-3">
        {items.map(i => (
          <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-muted">
            <span className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: tone }} />{i}
          </li>
        ))}
      </ul>
    </div>
  )
}
function BeforeAfter({ before, after, c }: { before: string[]; after: string[]; c: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ListCol title="Before" items={before} tone="var(--subtle)" on={false} />
      <ListCol title="After" items={after} tone={c} on />
    </div>
  )
}

/* ── Methods accordion ── */
function Methods({ items, c }: { items: { title: string; detail: string }[]; c: string }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="card divide-y divide-line overflow-hidden">
      {items.map((m, i) => {
        const on = open === i
        return (
          <div key={m.title}>
            <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-2 sm:px-6">
              <span className="font-mono text-[11px] text-subtle">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1 text-[16px] font-semibold text-ink">{m.title}</span>
              <ChevronDown size={16} className={`shrink-0 text-subtle transition-transform ${on ? 'rotate-180' : ''}`} style={on ? { color: c } : undefined} />
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
                  <p className="px-5 pb-5 pl-[52px] text-[15px] leading-relaxed text-muted sm:px-6 sm:pl-[56px]">{m.detail}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

/* ── Measures table ── */
function Measures({ rows, c }: { rows: { label: string; before: string; after: string }[]; c: string }) {
  return (
    <div className="card overflow-hidden">
      <div className="grid grid-cols-[1.2fr_1fr_1fr] gap-3 border-b border-line bg-surface-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle sm:px-6">
        <span>Measure</span><span>Before</span><span style={{ color: c }}>After</span>
      </div>
      {rows.map((r, i) => (
        <motion.div key={r.label} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.5, ease: EASE }}
          className="grid grid-cols-[1.2fr_1fr_1fr] gap-3 border-b border-line px-5 py-4 last:border-b-0 sm:px-6"
        >
          <span className="text-[14.5px] text-muted">{r.label}</span>
          <span className="num text-[15px] text-subtle line-through decoration-line-strong">{r.before}</span>
          <span className="num text-[15px] text-ink">{r.after}</span>
        </motion.div>
      ))}
    </div>
  )
}

function TimelineCol({ title, items, tone }: { title: string; items: { label: string; detail?: string }[]; tone: string }) {
  return (
    <div className="card p-6">
      <p className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: tone }}>
        <span className="size-2 rounded-full" style={{ background: tone }} />{title}
      </p>
      <ol className="relative space-y-4 border-l border-line pl-5">
        {items.map(i => (
          <li key={i.label} className="relative">
            <span className="absolute -left-[25px] top-1.5 size-2.5 rounded-full border-2 border-surface" style={{ background: tone }} />
            <p className="num text-[15px] text-ink">{i.label}</p>
            {i.detail && <p className="text-[14px] leading-relaxed text-muted">{i.detail}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}
function Timeline({ t, c }: { t: NonNullable<Project['timeline']>; c: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <TimelineCol title="Before" items={t.before} tone="var(--subtle)" />
      <TimelineCol title="After" items={t.after} tone={c} />
    </div>
  )
}

function CashflowChart({ c }: { c: string }) {
  const bars = [
    { label: 'Before', value: 25200, tone: 'var(--line-strong)' },
    { label: 'After', value: 15000, tone: c },
  ]
  const max = 28000
  return (
    <div className="card p-6">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[16px] font-semibold text-ink">Monthly loan repayments</p>
        <p className="font-mono text-[11px] text-subtle">illustrative</p>
      </div>
      <div className="mt-8 flex h-[200px] items-end gap-10 px-4">
        {bars.map(b => (
          <div key={b.label} className="flex flex-1 flex-col items-center gap-3">
            <motion.div
              initial={{ height: 0 }} whileInView={{ height: `${(b.value / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE }}
              className="relative w-full max-w-[140px] rounded-t-xl" style={{ background: b.tone }}
            >
              <span className="num absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[17px] text-ink">£{b.value.toLocaleString('en-GB')}</span>
            </motion.div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{b.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[14px] leading-relaxed text-muted">£10,200 a month, £122,400 a year, after the CEO renegotiated using the model&apos;s worst-case schedule.</p>
    </div>
  )
}

export default function ProjectView({ slug }: { slug: string }) {
  const caseStudies = projects.filter(p => p.summary)
  const idx = caseStudies.findIndex(p => p.slug === slug)
  const project = caseStudies[idx]

  if (!project) {
    return (
      <div className="grid min-h-screen place-items-center px-6 text-center">
        <div>
          <p className="font-display text-[64px] font-extrabold tracking-tight text-ink">404</p>
          <p className="mb-6 text-muted">That project doesn&apos;t exist (yet).</p>
          <Link href="/#projects" className="btn btn-primary"><ArrowLeft size={16} /> Back to projects</Link>
        </div>
      </div>
    )
  }

  const c = hue(project.hue)
  const next = caseStudies[(idx + 1) % caseStudies.length]
  const p = project

  const toc = [
    p.cause && { id: 'why', label: 'Why' },
    p.before && p.changed && { id: 'changed', label: 'What changed' },
    p.flow && { id: 'flow', label: 'How it flows' },
    p.methods && { id: 'methods', label: 'Methods' },
    p.decisions && { id: 'decisions', label: 'Decisions' },
    p.measures && { id: 'numbers', label: 'Numbers' },
    p.timeline && { id: 'timeline', label: 'Timeline' },
    p.chart && { id: 'chart', label: 'The change' },
    p.shots?.length && { id: 'shots', label: 'Screenshots' },
    p.results && { id: 'results', label: 'Results' },
    (p.role || p.lessons) && { id: 'role', label: 'My role' },
  ].filter(Boolean) as { id: string; label: string }[]
  let n = 0

  return (
    <main className="min-h-screen overflow-x-clip pb-24">
      {/* Top bar */}
      <div className="sticky top-0 z-40 border-b border-line bg-[color-mix(in_oklab,var(--bg)_82%,transparent)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <Link href="/#projects" className="group inline-flex items-center gap-2 text-[14px] font-medium text-muted hover:text-ink">
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> All work
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/#ai" className="hidden h-9 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-[13px] font-medium text-ink hover:border-ink sm:flex"><AudioLines size={14} className="text-accent" /> Ask my AI</Link>
            <Link href="/" aria-label="Home" className="grid size-9 place-items-center rounded-[11px] bg-ink text-bg"><Monogram size={22} /></Link>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(900px 500px at 15% -10%, color-mix(in oklab, ${c} 14%, transparent), transparent 70%)` }} />
        <div className="relative mx-auto max-w-[1180px] px-5 pb-14 pt-14 sm:px-8 sm:pt-20">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="flex flex-wrap items-center gap-2">
            <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface" style={{ color: c }}><ProjectIcon name={p.icon} size={20} /></span>
            <span className="chip">{p.type}</span>
            <span className="chip">{p.year}</span>
            {p.category.map(cat => <span key={cat} className="chip tint" style={{ ['--c' as string]: c }}>{cat}</span>)}
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
            className="mt-8 max-w-[16ch] font-display text-[clamp(40px,6.4vw,84px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink"
          >
            {p.title}<span style={{ color: c }}>.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }} className="mt-6 max-w-[48ch] font-serif text-[clamp(22px,2.6vw,30px)] leading-[1.3] text-muted">
            {p.tagline}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6, ease: EASE }} className="mt-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            {p.facts && (
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                {p.facts.map(f => (
                  <div key={f.label}>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">{f.label}</dt>
                    <dd className="mt-1 text-[14.5px] leading-snug text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="flex flex-wrap items-center gap-3">
              {p.metric && (
                <div className="inline-flex items-baseline gap-3 rounded-2xl border border-line bg-surface px-5 py-3.5">
                  <span className="num text-[34px] leading-none" style={{ color: c }}>{p.metric.value}</span>
                  <span className="text-[13.5px] text-muted">{p.metric.label}</span>
                </div>
              )}
              {p.slug === 'voice-assistant' && <Link href="/#ai" className="btn btn-primary"><AudioLines size={17} /> Interview it</Link>}
              {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><GithubIcon size={16} /> Code <ExternalLink size={14} /></a>}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-10 px-5 pt-10 sm:px-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16 lg:pt-16">
        <Toc items={toc} />

        <div className="min-w-0 space-y-16">
          <Reveal>
            <div className="prose-case max-w-[68ch]">
              <p className="!text-[19px] !leading-[1.7] !text-ink">{p.summary}</p>
            </div>
          </Reveal>

          {p.cause && (
            <Block id="why" n={++n} title="Why we did it">
              <div className="prose-case max-w-[68ch]"><p>{p.cause}</p></div>
            </Block>
          )}

          {p.before && p.changed && (
            <Block id="changed" n={++n} title="What changed">
              <BeforeAfter before={p.before} after={p.changed} c={c} />
            </Block>
          )}

          {p.flow && (
            <Block id="flow" n={++n} title="How it flows">
              <FlowDiagram steps={p.flow} c={c} />
            </Block>
          )}

          {p.methods && (
            <Block id="methods" n={++n} title="Methods" intro="How the work was done, and the habits behind it.">
              <Methods items={p.methods} c={c} />
            </Block>
          )}

          {p.decisions && (
            <Block id="decisions" n={++n} title="Decisions and trade-offs">
              <div className="grid gap-4 sm:grid-cols-2">
                {p.decisions.map(d => (
                  <div key={d.choice} className="card p-5">
                    <p className="text-[15.5px] font-semibold text-ink">{d.choice}</p>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted"><span className="font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: c }}>Why </span>{d.why}</p>
                  </div>
                ))}
              </div>
            </Block>
          )}

          {p.measures && (
            <Block id="numbers" n={++n} title="The numbers">
              <Measures rows={p.measures} c={c} />
            </Block>
          )}

          {p.timeline && (
            <Block id="timeline" n={++n} title="One cycle, before and after">
              <Timeline t={p.timeline} c={c} />
            </Block>
          )}

          {p.chart === 'cashflow' && (
            <Block id="chart" n={++n} title="The change">
              <CashflowChart c={c} />
            </Block>
          )}

          {p.shots && p.shots.length > 0 && (
            <Block id="shots" n={++n} title="Screenshots">
              <div className="grid gap-3 sm:grid-cols-2">
                {p.shots.map(s => (
                  <figure key={s.src} className="card overflow-hidden">
                    <div className="relative aspect-[4/3] bg-surface-2">
                      <Image src={s.src} alt={s.caption} fill sizes="(max-width: 640px) 100vw, 520px" className="object-cover" />
                    </div>
                    <figcaption className="px-4 py-3 text-[13px] text-muted">{s.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </Block>
          )}

          {p.results && (
            <Block id="results" n={++n} title="Results">
              <ul className="grid gap-3 sm:grid-cols-2">
                {p.results.map(r => (
                  <li key={r} className="flex gap-3 rounded-2xl border border-line bg-surface p-4 text-[15px] leading-relaxed text-muted">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full" style={{ background: `color-mix(in oklab, ${c} 16%, transparent)`, color: c }}>
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {(p.role || p.lessons) && (
            <Block id="role" n={++n} title="My role, and what I'd do differently">
              <div className="grid gap-4 md:grid-cols-2">
                {p.role && (
                  <div className="card p-6">
                    <p className="eyebrow mb-3">My role</p>
                    <p className="text-[15px] leading-relaxed text-muted">{p.role}</p>
                  </div>
                )}
                {p.lessons && (
                  <div className="card p-6">
                    <p className="eyebrow mb-3">Next time</p>
                    <ul className="space-y-2.5">
                      {p.lessons.map(l => (
                        <li key={l} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                          <span className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: c }} />{l}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Block>
          )}

          <Reveal>
            <div className="border-t border-line pt-8">
              <p className="eyebrow mb-4">Stack</p>
              <div className="flex flex-wrap gap-2">{p.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/#contact" className="btn btn-primary">Want something like this? <ArrowUpRight size={16} /></Link>
                <Link href="/#ai" className="btn btn-ghost"><AudioLines size={16} /> Ask my AI about it</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Next project */}
      <div className="mx-auto mt-20 max-w-[1180px] px-5 sm:px-8">
        <Link href={next.href} className="group card card-hover spotlight flex items-center justify-between gap-6 p-6 sm:p-9">
          <div className="flex min-w-0 items-center gap-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-line bg-surface-2" style={{ color: hue(next.hue) }}><ProjectIcon name={next.icon} size={26} /></span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Next</p>
              <p className="mt-1.5 truncate font-display text-[clamp(22px,3.5vw,34px)] font-bold tracking-tight text-ink">{next.title}</p>
            </div>
          </div>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-bg transition-transform group-hover:translate-x-1">
            <ArrowRight size={22} />
          </span>
        </Link>
      </div>
    </main>
  )
}
