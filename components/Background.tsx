'use client'

import { useEffect, useRef } from 'react'

// Fixed decorative layers: dot grid, two slow colour blobs, film grain and a soft
// light that follows the cursor. Cursor position is written to CSS vars (no React re-renders).
export default function Background() {
  const lightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        lightRef.current?.style.setProperty('--mx', `${e.clientX}px`)
        lightRef.current?.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-dots" />
      <div className="blob blob-a" style={{ width: '44vw', height: '44vw', left: '-14vw', top: '-16vw', background: 'color-mix(in oklab, var(--accent) 45%, #ffd7a8)' }} />
      <div className="blob blob-b" style={{ width: '38vw', height: '38vw', right: '-12vw', bottom: '-14vw', background: 'color-mix(in oklab, var(--violet) 35%, #e6dcff)' }} />
      <div ref={lightRef} className="absolute inset-0 cursor-light" />
      <div className="absolute inset-0 bg-grain" />
    </div>
  )
}
