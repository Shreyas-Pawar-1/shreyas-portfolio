import React from 'react'
import { motion, useTransform, type MotionValue } from 'framer-motion'

type Props = {
  shape: Shape
  /** The stop the page is on, and where the marker is on its way there. Both are counted in stops. */
  active: number
  marker: MotionValue<number>
  /** How far the page has been read, in stops. */
  walked: MotionValue<number>
  className?: string
}

/** A fine line through every chapter. It fills with the scroll, and the orange marker rests at the current stop. */
export function Trail({ shape, active, marker, walked, className = '' }: Props) {
  const { box, point, stops, vertical, arrives } = shape
  const place = (t: number) => {
    const [x, y] = point(t)
    return { left: `${(x / box[0]) * 100}%`, top: `${(y / box[1]) * 100}%` }
  }
  const left = useTransform(marker, (t) => place(t).left)
  const top = useTransform(marker, (t) => place(t).top)
  const opacity = useTransform(marker, (t) => (arrives ? Math.min(1, Math.max(0, (LAST - t) * 4)) : 1))
  const clipPath = useTransform(walked, (t) => {
    const [x, y] = point(t)
    return vertical ? `inset(0 0 ${100 - (y / box[1]) * 100}% 0)` : `inset(0 ${100 - (x / box[0]) * 100}% 0 0)`
  })

  const line = Array.from({ length: 121 }, (_, i) => {
    const [x, y] = point((i / 120) * LAST)
    return `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`
  }).join('')
  const path = (
    <svg viewBox={`0 0 ${box[0]} ${box[1]}`} preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
      <path d={line} stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )

  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <div className="absolute inset-0 opacity-30">{path}</div>
      <motion.div style={{ clipPath }} className="absolute inset-0 text-orange">
        {path}
      </motion.div>
      {Array.from({ length: stops }, (_, i) => (
        <span
          key={i}
          style={place(i)}
          className={`absolute size-[7px] -translate-1/2 rounded-full border-[1.5px] bg-(--ground) ${
            i <= active ? 'border-orange' : 'border-current/55'
          }`}
        />
      ))}
      <motion.span
        style={{ left, top, opacity, x: '-50%', y: '-50%' }}
        className="absolute size-[11px] rounded-full bg-orange ring-[2.5px] ring-(--ground)"
      />
    </div>
  )
}

/** Seven stops: the six chapters, then Let's Talk. */
const LAST = 6

type Shape = {
  box: [number, number]
  point: (t: number) => [number, number]
  /** How many stops get a waypoint. */
  stops: number
  vertical?: boolean
  /** The last stop is a button that lights up, so the marker goes into it. */
  arrives?: boolean
}

/** Under the links: a slight rise and fall from stop to stop, then a climb into the Let's Talk button. */
export const barTrail: Shape = {
  box: [650, 72],
  stops: 6,
  arrives: true,
  point: (t) => {
    const climb = Math.min(1, Math.max(0, (t - 5.3) / 0.7))
    const ease = climb * climb * (3 - 2 * climb)
    const wave = 49 - 2 * Math.cos(Math.PI * t)
    return [(t + 0.5) * 100, wave + (36 - wave) * ease]
  },
}

/** Phones and tablets, in the closed bar. */
export const smallTrail: Shape = {
  box: [60, 24],
  stops: 7,
  point: (t) => [t * 10, 12 - 3 * Math.cos(Math.PI * t)],
}

/** Down the side of the open menu, one stop to a row. */
export const menuTrail: Shape = {
  box: [24, 70],
  stops: 7,
  vertical: true,
  point: (t) => [12 - 4 * Math.cos(Math.PI * t), (t + 0.5) * 10],
}
