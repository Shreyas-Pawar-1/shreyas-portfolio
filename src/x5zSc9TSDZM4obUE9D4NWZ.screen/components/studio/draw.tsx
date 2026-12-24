import React from 'react'

export type Dot = { x: number; y: number; r: number }

export const IVORY = 'var(--color-ivory)'
export const CHARCOAL = 'var(--color-charcoal)'
export const ORANGE = 'var(--color-orange)'
export const LIME = 'var(--color-lime)'

/** Labels inside the drawings stay readable when the drawing is phone-sized. */
export const label = 'text-[20px] font-medium md:text-[13px]'

/** How far `p` is between `a` and `b`, 0 to 1, eased at both ends. */
export function seg(p: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** A value that moves through stops: `[at, value]` pairs in order. */
export function through(p: number, stops: number[][]) {
  let value = stops[0][1]
  for (let i = 1; i < stops.length; i++) {
    value = mix(value, stops[i][1], seg(p, stops[i - 1][0], stops[i][0]))
  }
  return value
}

/** A line that draws itself. */
export function Draw({ t, ...rest }: React.SVGProps<SVGPathElement> & { t: number }) {
  if (t <= 0) return null
  return <path pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} {...rest} />
}

/** The human's tick. */
export function Tick({ x, y, t }: { x: number; y: number; t: number }) {
  if (t <= 0) return null
  return (
    <g transform={`translate(${x} ${y}) scale(${mix(0.8, 1, t)})`} opacity={t}>
      <circle r="12" fill={ORANGE} />
      <path d="m-5 0 4 4 7-8" stroke={CHARCOAL} strokeWidth="2.5" />
    </g>
  )
}
