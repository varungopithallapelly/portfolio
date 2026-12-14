'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, AudioLines, Download, PhoneOff } from 'lucide-react'
import { marqueeTech, profile } from '@/lib/data'
import { EASE, Em, Magnetic } from './ui'
import { useVapi, VoiceBars } from './VapiProvider'

const rotating = ['data pipelines', 'AI agents', 'automations', 'dashboards']

export default function Hero() {
  const [word, setWord] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 18 })
  const sy = useSpring(my, { stiffness: 120, damping: 18 })
  const rotY = useTransform(sx, [-0.5, 0.5], [-10, 10])
  const rotX = useTransform(sy, [-0.5, 0.5], [8, -8])
  const glowX = useTransform(sx, [-0.5, 0.5], ['30%', '70%'])
  const glowY = useTransform(sy, [-0.5, 0.5], ['30%', '70%'])
  const glare = useTransform([glowX, glowY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.5), transparent 55%)`)
  const { status, active, volume, start, stop } = useVapi()
  const cloneLive = active === 'clone' && (status === 'active' || status === 'connecting')

  useEffect(() => {
    const t = setInterval(() => setWord(w => (w + 1) % rotating.length), 2600)
    return () => clearInterval(t)
  }, [])

  const talk = () => {
    if (cloneLive) { stop(); return }
    start('clone')
    document.getElementById('ai')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative flex min-h-[min(100svh,960px)] flex-col justify-center overflow-x-clip pt-28 pb-8">
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        {/* Copy */}
        <div className="order-2 lg:order-1">
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}
            className="mb-8 flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted"
          >
            <span className="size-2 rounded-full bg-green pulse-dot" />
            {profile.label} · Guildford, UK
          </motion.p>

          <h1 className="font-display font-extrabold tracking-[-0.04em] text-ink text-[clamp(56px,9.5vw,124px)] leading-[0.9]">
            {[profile.first, profile.last].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.06em]">
                <motion.span className="inline-block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1 + i * 0.1, ease: EASE }}>
                  {w}{i === 1 && <span className="text-accent">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-8 font-display text-[clamp(24px,3.2vw,36px)] font-semibold tracking-[-0.02em] leading-[1.15] text-ink"
          >
            I build{' '}
            <span className="relative inline-grid overflow-hidden align-bottom">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={rotating[word]}
                  initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="col-start-1 row-start-1 whitespace-nowrap"
                >
                  <Em>{rotating[word]}</Em>
                </motion.span>
              </AnimatePresence>
            </span>
            <br className="hidden sm:block" /> that teams use every day.
          </motion.p>

          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6, ease: EASE }}
            className="mt-6 max-w-[54ch] text-[17px] leading-[1.75] text-muted"
          >
            At a care company I built the payroll engine, the invoicing system and the cashflow model behind a £10k-a-month loan saving. On the side, a voice agent that takes calls in 72 languages, and an AI that answers in my own voice. You can interview it.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <button onClick={talk} className={`btn ${cloneLive ? 'bg-green text-white' : 'btn-primary'}`}>
                {cloneLive
                  ? <>{status === 'active' ? <VoiceBars volume={volume} live height={16} /> : <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />} {status === 'active' ? 'Live' : 'Connecting'} <PhoneOff size={16} className="opacity-80" /></>
                  : <><AudioLines size={18} /> Talk to my AI</>}
              </button>
            </Magnetic>
            <Magnetic>
              <a href={profile.cv} download className="btn btn-ghost"><Download size={17} /> Download CV</a>
            </Magnetic>
            <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="group inline-flex items-center gap-1.5 px-2 text-[15px] font-semibold text-ink">
              <span className="underline-draw">See the work</span>
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>

        {/* Portrait card: tilts with the cursor */}
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: EASE, delay: 0.15 }}
          className="relative order-1 mx-auto w-[min(68vw,400px)] lg:order-2 lg:w-full lg:max-w-[420px]"
          onMouseMove={e => {
            const r = stageRef.current?.getBoundingClientRect()
            if (!r) return
            mx.set((e.clientX - r.left) / r.width - 0.5)
            my.set((e.clientY - r.top) / r.height - 0.5)
          }}
          onMouseLeave={() => { mx.set(0); my.set(0) }}
          style={{ perspective: 1000 }}
        >
          <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }} className="relative aspect-[4/5]">
            <div className="absolute -inset-3 rotate-[-4deg] rounded-[40px] border-2 border-dashed border-line-strong" />
            <div className="absolute inset-0 overflow-hidden rounded-[32px] border border-line bg-surface-2 shadow-[var(--shadow-lg)]">
              <Image src={profile.photo} alt="Varun Thallapelly being interviewed at a care sector event" fill priority sizes="(max-width: 1024px) 68vw, 420px" className="object-cover object-top" />
              <motion.div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: glare }} />
            </div>
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6 }}
              style={{ transform: 'translateZ(40px)' }}
              className="absolute -bottom-5 left-4 right-4 flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3 shadow-[var(--shadow-md)] sm:left-6 sm:right-6"
            >
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">2026</p>
                <p className="text-[13.5px] font-semibold text-ink">Award finalist, twice</p>
              </div>
              <a href="#achievements" className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink" aria-label="See achievements"><ArrowDown size={16} /></a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Tech marquee */}
      <div className="marquee relative mt-20 overflow-hidden border-y border-line bg-[color-mix(in_oklab,var(--surface)_60%,transparent)] py-3.5">
        <div className="marquee-track flex gap-10">
          {[...marqueeTech, ...marqueeTech].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-mono text-[12.5px] uppercase tracking-[0.14em] text-muted">
              {t}<span className="size-1 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
