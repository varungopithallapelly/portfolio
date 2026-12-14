// "VT" monogram. One SVG used in the navbar, case-study pages, the favicon and the share image.
// The V is drawn as two strokes; the T's crossbar sits on the V's left arm so they share a line.
export const MONOGRAM_PATH = {
  v: 'M8 10 L17 30 L26 10',
  tTop: 'M24 10 H36',
  tStem: 'M30 10 V30',
}

export default function Monogram({ size = 36, className = '', fg = 'currentColor', bg }: {
  size?: number; className?: string; fg?: string; bg?: string
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden>
      {bg && <rect x="0" y="0" width="40" height="40" rx="11" fill={bg} />}
      <g fill="none" stroke={fg} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path d={MONOGRAM_PATH.v} />
        <path d={MONOGRAM_PATH.tTop} />
        <path d={MONOGRAM_PATH.tStem} />
      </g>
    </svg>
  )
}
