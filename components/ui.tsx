'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type MouseEvent } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export const EASE = [0.22, 1, 0.36, 1] as const

/* Fade/slide in when scrolled into view. Slow and small, so it reads as settling, not bouncing. */
export function Reveal({ children, delay = 0, y = 18, className, style, as = 'div' }: {
  children: ReactNode; delay?: number; y?: number; className?: string; style?: CSSProperties; as?: 'div' | 'section' | 'li'
}) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

/* Italic serif emphasis inside display headings */
export function Em({ children, accent = true }: { children: ReactNode; accent?: boolean }) {
  return <em className={`font-serif font-normal italic ${accent ? 'text-accent' : ''}`} style={{ fontSize: '1.08em', letterSpacing: '-0.01em' }}>{children}</em>
}

/* Section header: numbered eyebrow + display title + optional intro */
export function SectionHeading({ index, eyebrow, title, intro, align = 'left', size = 'md' }: {
  index: string; eyebrow: string; title: ReactNode; intro?: ReactNode; align?: 'left' | 'center'; size?: 'md' | 'lg'
}) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto text-center' : ''} style={{ maxWidth: align === 'center' ? 760 : undefined }}>
      <div className={`mb-6 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="font-mono text-[11.5px] text-subtle">{index}</span>
        <span className="h-px w-8 bg-line-strong" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className={`font-display font-bold tracking-[-0.03em] text-ink leading-[1.02] ${size === 'lg' ? 'text-[clamp(38px,6vw,76px)]' : 'text-[clamp(32px,4.8vw,58px)]'}`}>
        {title}
      </h2>
      {intro && <p className={`mt-6 max-w-[60ch] text-[17px] leading-[1.75] text-muted ${align === 'center' ? 'mx-auto' : ''}`}>{intro}</p>}
    </Reveal>
  )
}

/* Card with a soft cursor spotlight. No tilt. */
export function SpotlightCard({ children, className = '', style, spot, hover = true }: {
  children: ReactNode; className?: string; style?: CSSProperties; spot?: string; hover?: boolean; tilt?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`card spotlight ${hover ? 'card-hover' : ''} ${className}`}
      style={{ ...style, ...(spot ? { ['--spot' as string]: spot } : {}) }}
    >
      {children}
    </div>
  )
}

/* Element that drifts slightly toward the cursor when hovered */
export function Magnetic({ children, strength = 0.18, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 })
  const reduce = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y, display: 'inline-flex' }}
      onMouseMove={e => {
        if (reduce || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.div>
  )
}

/* Number that counts up once visible */
export function CountUp({ to, suffix = '', duration = 1.4 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration, ease: EASE, onUpdate: v => setVal(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to, duration])

  return <span ref={ref} className="num">{val}{suffix}</span>
}

/* A figure with a label. Numbers use the sans face with tabular figures. */
export function Stat({ value, label, size = 'md', className = '' }: { value: ReactNode; label: ReactNode; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sz = size === 'lg' ? 'text-[clamp(34px,4.4vw,52px)]' : size === 'sm' ? 'text-[22px]' : 'text-[clamp(26px,3vw,36px)]'
  return (
    <div className={className}>
      <p className={`num leading-none text-ink ${sz}`}>{value}</p>
      <p className="mt-2.5 text-[13.5px] leading-snug text-muted">{label}</p>
    </div>
  )
}

/* Small helper for tinted chips: sets --c */
export const tintStyle = (color: string): CSSProperties => ({ ['--c' as string]: color })
