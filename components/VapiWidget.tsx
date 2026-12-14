'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, AudioLines, Mic, MicOff, PhoneCall, PhoneOff, X } from 'lucide-react'
import { profile } from '@/lib/data'
import { ASSISTANTS } from '@/lib/assistants'
import { useVapi, VoiceBars } from './VapiProvider'

// Floating "Talk to my AI" button. Shares the call with the Hero button and the Ask my AI section.
export default function VapiWidget() {
  const { status, active, volume, muted, speaking, error, transcript, start, stop, toggleMute } = useVapi()
  const [open, setOpen] = useState(false)
  const [nudge, setNudge] = useState(false)

  const live = status === 'active' || status === 'connecting'
  const who = active ? ASSISTANTS[active] : ASSISTANTS.clone

  useEffect(() => {
    const t = setTimeout(() => setNudge(true), 8000)
    return () => clearTimeout(t)
  }, [])

  const showNudge = nudge && !open && status === 'idle' && transcript.length === 0

  const goToSection = () => {
    setOpen(false)
    document.getElementById('ai')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-[min(320px,calc(100vw-40px))] origin-bottom-right overflow-hidden rounded-3xl border border-line bg-surface shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <span className="relative size-9 shrink-0 overflow-hidden rounded-full border border-line">
                <Image src={profile.photo} alt="" fill sizes="36px" className="object-cover object-top" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-ink">{who.name}</p>
                <p className="font-mono text-[11px] text-subtle">
                  {status === 'active' ? (speaking ? 'Speaking' : 'Listening') : status === 'connecting' ? 'Connecting…' : status === 'ended' ? 'Call ended' : 'In my own voice'}
                </p>
              </div>
              {status === 'active'
                ? <span className="text-green"><VoiceBars volume={volume} live height={18} /></span>
                : <button onClick={() => setOpen(false)} aria-label="Close" className="grid size-8 place-items-center rounded-full text-subtle hover:bg-surface-2 hover:text-ink"><X size={16} /></button>}
            </div>

            <div className="px-4 py-4">
              {status === 'idle' && (
                <>
                  <p className="text-[13.5px] leading-relaxed text-muted">{ASSISTANTS.clone.description}</p>
                  <button onClick={() => start('clone')} className="btn btn-primary mt-4 h-11 w-full text-[14px]"><PhoneCall size={16} /> Start the interview</button>
                  <button onClick={goToSection} className="mt-2 flex w-full items-center justify-center gap-1 py-1 text-[12.5px] text-muted hover:text-ink">
                    See both agents <ArrowUpRight size={13} />
                  </button>
                </>
              )}
              {status === 'connecting' && (
                <p className="py-3 text-center font-mono text-[12px] text-muted"><motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1 }}>Connecting…</motion.span></p>
              )}
              {status === 'active' && (
                <>
                  <div className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface-2 px-3.5 py-4 text-center">
                    <span className="text-green"><VoiceBars volume={volume} live height={36} bars={12} /></span>
                    <p className="text-[13px] text-muted">{speaking ? `${who.short} is speaking` : 'Go ahead, ask a question.'}</p>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button onClick={toggleMute} className={`btn h-10 flex-1 text-[13px] ${muted ? 'border-[#D93025]/30 bg-[#D93025]/10 text-[#D93025]' : 'btn-ghost'}`}>
                      {muted ? <><MicOff size={15} /> Unmute</> : <><Mic size={15} /> Mute</>}
                    </button>
                    <button onClick={stop} className="btn h-10 flex-1 bg-[#D93025] text-[13px] text-white hover:bg-[#B3261E]"><PhoneOff size={15} /> End</button>
                  </div>
                </>
              )}
              {status === 'ended' && <p className="py-3 text-center font-mono text-[12px] text-green">Call ended. Thanks for listening.</p>}
              {error && <p className="mt-3 text-[12.5px] leading-snug text-[#D93025]">{error}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        <AnimatePresence>
          {showNudge && (
            <motion.button onClick={() => { setOpen(true); setNudge(false) }}
              initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }}
              className="hidden rounded-full border border-line bg-surface px-4 py-2 text-[13px] font-medium text-ink shadow-[var(--shadow-md)] sm:block"
            >
              Ask my AI. It answers in my voice.
            </motion.button>
          )}
        </AnimatePresence>
        <motion.button
          onClick={() => { setOpen(o => !o); setNudge(false) }}
          whileTap={{ scale: 0.97 }}
          aria-label={live ? 'Call controls' : 'Talk to my AI'}
          aria-expanded={open}
          className={`relative flex h-14 items-center gap-2.5 rounded-full pl-4 pr-4 text-[14px] font-semibold shadow-[var(--shadow-lg)] transition-colors sm:pr-5 ${live ? 'bg-green text-white' : 'bg-ink text-bg hover:bg-accent hover:text-on-accent'}`}
        >
          {status === 'active' && <motion.span animate={{ scale: [1, 1.5], opacity: [0.45, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="absolute inset-0 rounded-full bg-green" />}
          <span className="relative grid place-items-center">{status === 'active' ? <VoiceBars volume={volume} live height={18} /> : <AudioLines size={20} />}</span>
          <span className="relative hidden sm:inline">{live ? 'Live' : 'Talk to my AI'}</span>
        </motion.button>
      </div>
    </div>
  )
}
