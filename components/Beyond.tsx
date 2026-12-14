'use client'

import Image from 'next/image'
import { PencilRuler } from 'lucide-react'
import { beyond, drawings } from '@/lib/data'
import { Em, Reveal, SectionHeading, SpotlightCard } from './ui'

/* A simple floor-plan line drawing, used until real drawings are added. Built in code, not a stock image. */
function FloorPlan() {
  return (
    <svg viewBox="0 0 520 320" className="h-full w-full text-ink" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.85">
        <rect x="30" y="30" width="460" height="260" />
        <path d="M30 150 H210 M210 30 V290 M210 150 H330 M330 150 V290 M330 220 H490 M210 230 H330" />
        <path d="M110 30 V110 M110 150 V200" />
        <path d="M400 30 V150" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.45">
        <path d="M250 150 A40 40 0 0 1 290 190" />
        <path d="M110 110 A40 40 0 0 1 150 150" />
        <path d="M330 255 A35 35 0 0 0 365 220" />
        <path d="M400 150 A40 40 0 0 0 440 110" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" opacity="0.4">
        <path d="M30 305 H490 M30 300 V310 M490 300 V310" />
        <path d="M505 30 V290 M500 30 H510 M500 290 H510" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.5">
        <rect x="40" y="40" width="60" height="100" rx="4" />
        <rect x="350" y="40" width="40" height="40" />
        <circle cx="440" cy="250" r="14" />
        <rect x="230" y="245" width="90" height="36" rx="3" />
      </g>
      <g fill="currentColor" fontFamily="var(--font-mono)" fontSize="10" opacity="0.5">
        <text x="120" y="95">LIVING</text>
        <text x="60" y="230">KITCHEN</text>
        <text x="235" y="95">BED 1</text>
        <text x="405" y="105">BED 2</text>
        <text x="245" y="205">BATH</text>
        <text x="380" y="265">STUDY</text>
        <text x="240" y="320" opacity="0.8">12.4 m</text>
      </g>
    </svg>
  )
}

export default function Beyond() {
  return (
    <section id="beyond" className="relative py-[clamp(90px,12vw,150px)]">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          index="08"
          eyebrow="Beyond the day job"
          title={<>I also <Em>draw buildings</Em>.</>}
          intro={beyond.intro}
        />

        <div className="mt-12 flex flex-wrap gap-2">
          {beyond.tools.map(t => (
            <span key={t} className="chip !py-2 !text-[12.5px]"><PencilRuler size={12} /> {t}</span>
          ))}
        </div>

        {drawings.length > 0 ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {drawings.map((d, i) => (
              <Reveal key={d.src} delay={0.05 * i}>
                <SpotlightCard className="overflow-hidden" spot="var(--orange)">
                  <div className="relative aspect-[4/3] bg-surface-2">
                    <Image src={d.src} alt={d.caption} fill sizes="(max-width: 640px) 100vw, 380px" className="object-cover" />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-5 py-4">
                    <p className="text-[14.5px] font-medium text-ink">{d.caption}</p>
                    <span className="chip !py-1 !text-[11px]">{d.tool}</span>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mt-8">
            <SpotlightCard className="grid overflow-hidden md:grid-cols-[1.2fr_0.8fr]" spot="var(--orange)">
              <div className="bg-surface-2 p-6 sm:p-8">
                <FloorPlan />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-9">
                <p className="eyebrow mb-3">Why it matters</p>
                <p className="text-[16px] leading-relaxed text-muted">
                  Drawing taught me to care about precision and about how people move through a space. The same habits show up in how I lay out a dashboard or a form.
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-subtle">A selection of plans and renders is on its way.</p>
              </div>
            </SpotlightCard>
          </Reveal>
        )}
      </div>
    </section>
  )
}
