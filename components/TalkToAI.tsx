'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, AudioLines, Info, Mail, Mic, MicOff, PhoneCall, PhoneOff, Store } from 'lucide-react'
import { profile, projects } from '@/lib/data'
import { ASSISTANTS, suggestedQuestions, type AssistantKey } from '@/lib/assistants'
import { Em, Reveal, SectionHeading } from './ui'
import { useVapi, VoiceBars } from './VapiProvider'

const voiceProject = projects.find(p => p.slug === 'voice-assistant')
const agentProject = projects.find(p => p.slug === 'ai-agent')

function AgentCard({ k, avatar, blurb, link, accent }: { k: AssistantKey; avatar: React.ReactNode; blurb: string; link?: { href: string; label: string }; accent: string }) {
  const { status, active, volume, muted, speaking, error, start, stop, toggleMute } = useVapi()
  const a = ASSISTANTS[k]
  const mine = active === k
  const on = mine && status === 'active'
  const busy = status === 'connecting'
  const otherLive = !mine && (status === 'active' || status === 'connecting')

  const statusText = busy && mine ? 'Connecting…' : on ? (speaking ? 'Speaking' : 'Listening') : mine && status === 'ended' ? 'Call ended' : 'Ready when you are'

  return (
    <div className="card flex h-full flex-col overflow-hidden" style={{ ['--c' as string]: accent }}>
      <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-6">
        <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-surface-2" style={{ color: accent }}>{avatar}</span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold text-ink">{a.name}</p>
          <p className="flex items-center gap-2 font-mono text-[11.5px] text-subtle">
            <span className={`size-1.5 rounded-full ${on ? 'bg-green pulse-dot' : busy && mine ? 'bg-amber pulse-dot' : 'bg-subtle'}`} />
            {statusText}
          </p>
        </div>
      </div>

      {/* Visualiser */}
      <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-10 text-center">
        <span className={on ? 'text-green' : 'text-subtle'} style={on ? undefined : { color: `color-mix(in oklab, ${accent} 55%, var(--subtle))` }}>
          <VoiceBars volume={volume} live={on} height={56} bars={14} />
        </span>
        <p className="max-w-[34ch] text-[14.5px] leading-relaxed text-muted">{on ? (speaking ? 'Answering…' : 'Go ahead, ask a question.') : blurb}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-line bg-surface-2 px-5 py-4 sm:px-6">
        {on ? (
          <>
            <button onClick={toggleMute} className={`btn h-11 text-[14px] ${muted ? 'border-[#D93025]/30 bg-[#D93025]/10 text-[#D93025]' : 'btn-ghost'}`}>
              {muted ? <><MicOff size={16} /> Unmute</> : <><Mic size={16} /> Mute</>}
            </button>
            <button onClick={stop} className="btn h-11 bg-[#D93025] text-[14px] text-white hover:bg-[#B3261E]"><PhoneOff size={16} /> End call</button>
          </>
        ) : (
          <button onClick={() => start(k)} disabled={busy || otherLive} className="btn btn-primary h-11 text-[14px] disabled:opacity-50">
            {busy && mine ? <><span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> Connecting…</> : <><PhoneCall size={16} /> {k === 'clone' ? 'Start the interview' : 'Call the agent'}</>}
          </button>
        )}
        {link && (
          <Link href={link.href} className="group ml-auto inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted hover:text-ink">
            {link.label} <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>

      <AnimatePresence>
        {error && mine && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line">
            <p className="flex items-center gap-2 px-5 py-3 text-[13.5px] text-[#D93025] sm:px-6">
              <MicOff size={15} className="shrink-0" /> {error}
              <a href={`mailto:${profile.email}`} className="ml-auto inline-flex items-center gap-1 whitespace-nowrap font-medium text-ink"><Mail size={13} /> Email</a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function TalkToAI() {
  return (
    <section id="ai" className="relative py-[clamp(90px,12vw,150px)]">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Ask my AI"
            title={<>Two voice agents I built. <Em>One sounds like me.</Em></>}
            intro="The first answers questions about me in my own cloned voice, from my CV. The second is the inbound agent I built for three optical galleries. Both run in your browser; nothing is recorded by this site."
          />
          <Reveal delay={0.1} className="lg:max-w-[300px] lg:pb-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">People ask it things like</p>
            <ul className="mt-3 space-y-1.5">
              {suggestedQuestions.map(q => <li key={q} className="font-serif text-[19px] leading-snug text-muted">&ldquo;{q}&rdquo;</li>)}
            </ul>
            <p className="mt-5 flex items-start gap-1.5 text-[13px] text-subtle"><Info size={14} className="mt-0.5 shrink-0" /> AI voices. They can get things wrong.</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal>
            <AgentCard
              k="clone"
              accent="var(--accent)"
              avatar={<Image src={profile.photo} alt="" fill sizes="44px" className="object-cover object-top" />}
              blurb="Press start and ask what you would ask me: what I built, how it works, what I’m looking for. You’ll hear the answer in my voice."
              link={voiceProject ? { href: voiceProject.href, label: 'How I built it' } : undefined}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <AgentCard
              k="support"
              accent="var(--green)"
              avatar={<Store size={20} />}
              blurb="The agent that answers calls for three optical gallery franchises, 24/7, in 72 languages. Ask about bookings, services or prices."
              link={agentProject ? { href: agentProject.href, label: 'Case study' } : undefined}
            />
          </Reveal>
        </div>

        <p className="mt-5 flex items-center gap-2 text-[12.5px] text-subtle"><AudioLines size={13} /> Uses your microphone. One call at a time.</p>
      </div>
    </section>
  )
}
