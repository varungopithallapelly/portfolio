'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type VapiClient from '@vapi-ai/web'
import { ASSISTANTS, VAPI_PUBLIC_KEY, type AssistantKey } from '@/lib/assistants'

export type CallStatus = 'idle' | 'connecting' | 'active' | 'ended'
export type Line = { id: number; role: 'user' | 'assistant'; text: string; final: boolean }

type VapiState = {
  status: CallStatus
  active: AssistantKey | null
  volume: number
  muted: boolean
  speaking: boolean
  error: string | null
  transcript: Line[]
  start: (key: AssistantKey) => Promise<void>
  ask: (question: string) => Promise<void>
  stop: () => void
  toggleMute: () => void
}

const VapiContext = createContext<VapiState | null>(null)

export function useVapi() {
  const ctx = useContext(VapiContext)
  if (!ctx) throw new Error('useVapi must be used inside <VapiProvider>')
  return ctx
}

type TranscriptMsg = { type: string; role?: 'user' | 'assistant'; transcriptType?: 'partial' | 'final'; transcript?: string }

const micError = (e: unknown) => {
  const name = (e as { name?: string; message?: string })?.name ?? ''
  const msg = String((e as { message?: string })?.message ?? '')
  if (name === 'NotAllowedError' || /permission|denied|not allowed/i.test(msg)) {
    return 'Your browser blocked the microphone. Allow it from the icon in the address bar, or email me instead.'
  }
  if (name === 'NotFoundError' || /no (audio|input) device|not found/i.test(msg)) {
    return 'No microphone was found on this device. You can still email me or call my phone assistant.'
  }
  return 'The call could not start. Check your microphone and try again, or email me instead.'
}

// One Vapi client for the whole site, so the Hero button, the "Ask my AI" section and the
// floating button all control the same call. The SDK is only loaded when someone clicks.
export default function VapiProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<CallStatus>('idle')
  const [active, setActive] = useState<AssistantKey | null>(null)
  const [volume, setVolume] = useState(0)
  const [muted, setMuted] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [transcript, setTranscript] = useState<Line[]>([])
  const vapiRef = useRef<VapiClient | null>(null)
  const endTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pendingQuestion = useRef<string | null>(null)
  const lineId = useRef(0)

  const finish = useCallback(() => {
    setStatus(s => (s === 'idle' ? s : 'ended'))
    setSpeaking(false)
    setVolume(0)
    setMuted(false)
    pendingQuestion.current = null
    if (endTimer.current) clearTimeout(endTimer.current)
    endTimer.current = setTimeout(() => { setStatus('idle'); setActive(null) }, 2500)
  }, [])

  const onMessage = useCallback((m: TranscriptMsg) => {
    if (m.type !== 'transcript' || !m.role || !m.transcript) return
    const role = m.role
    const text = m.transcript
    const final = m.transcriptType === 'final'
    setTranscript(prev => {
      const last = prev[prev.length - 1]
      // Partial transcripts replace the open line for the same speaker.
      if (last && last.role === role && !last.final) {
        return [...prev.slice(0, -1), { ...last, text, final }]
      }
      return [...prev, { id: ++lineId.current, role, text, final }]
    })
  }, [])

  const getClient = useCallback(async () => {
    if (vapiRef.current) return vapiRef.current
    const { default: Vapi } = await import('@vapi-ai/web')
    const vapi = new Vapi(VAPI_PUBLIC_KEY)
    vapi.on('call-start', () => {
      setStatus('active')
      setError(null)
      const q = pendingQuestion.current
      if (q) {
        pendingQuestion.current = null
        // Give the assistant's greeting a moment, then ask the chosen question.
        setTimeout(() => vapi.send({ type: 'add-message', message: { role: 'user', content: q } }), 1200)
      }
    })
    vapi.on('call-end', finish)
    vapi.on('volume-level', (v: number) => setVolume(v))
    vapi.on('speech-start', () => setSpeaking(true))
    vapi.on('speech-end', () => setSpeaking(false))
    vapi.on('message', onMessage)
    vapi.on('error', (e: unknown) => {
      setError(micError(e))
      finish()
    })
    vapiRef.current = vapi
    return vapi
  }, [finish, onMessage])

  const start = useCallback(async (key: AssistantKey) => {
    const assistant = ASSISTANTS[key]
    if (!assistant.id) {
      setError(`${assistant.name} isn’t connected yet.`)
      return
    }
    if (endTimer.current) clearTimeout(endTimer.current)
    setError(null)
    setTranscript([])
    setActive(key)
    setStatus('connecting')
    try {
      const vapi = await getClient()
      await vapi.stop().catch(() => {})
      await vapi.start(assistant.id)
    } catch (e) {
      setError(micError(e))
      setStatus('idle')
      setActive(null)
      pendingQuestion.current = null
    }
  }, [getClient])

  const ask = useCallback(async (question: string) => {
    if (status === 'active' && vapiRef.current) {
      setTranscript(prev => [...prev, { id: ++lineId.current, role: 'user', text: question, final: true }])
      vapiRef.current.send({ type: 'add-message', message: { role: 'user', content: question } })
      return
    }
    if (status === 'connecting') { pendingQuestion.current = question; return }
    pendingQuestion.current = question
    await start('clone')
  }, [status, start])

  const stop = useCallback(() => {
    vapiRef.current?.stop().catch(() => {})
    finish()
  }, [finish])

  const toggleMute = useCallback(() => {
    const next = !muted
    vapiRef.current?.setMuted(next)
    setMuted(next)
  }, [muted])

  useEffect(() => () => {
    if (endTimer.current) clearTimeout(endTimer.current)
    vapiRef.current?.stop().catch(() => {})
  }, [])

  return (
    <VapiContext.Provider value={{ status, active, volume, muted, speaking, error, transcript, start, ask, stop, toggleMute }}>
      {children}
    </VapiContext.Provider>
  )
}

/* Small bars that follow the call volume, or idle gently when there's no call. */
export function VoiceBars({ volume, live, className = '', height = 18, bars = 5 }: {
  volume: number; live: boolean; className?: string; height?: number; bars?: number
}) {
  return (
    <span aria-hidden className={`inline-flex items-center gap-[3px] ${className}`} style={{ height }}>
      {Array.from({ length: bars }).map((_, i) => {
        const shape = [0.55, 0.85, 1, 0.75, 0.5, 0.9, 0.65][i % 7]
        const h = live ? Math.max(3, Math.min(height, (0.25 + volume * 1.6) * height * shape)) : height * shape * 0.6
        return (
          <span
            key={i}
            className="w-[3px] rounded-full bg-current transition-[height] duration-100"
            style={{ height: h, animation: live ? 'none' : `voice-idle 1.2s ease-in-out ${i * 0.12}s infinite` }}
          />
        )
      })}
    </span>
  )
}
