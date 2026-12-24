import React, { useEffect, useId, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion'

/** The name, lit by one sun: it rises through the letters with the scroll, then drifts after the cursor. */
export function Wordmark({ className = '' }: { className?: string }) {
  const { block, light } = useSunrise()
  return (
    <div ref={block} className={className}>
      <Letters light={light} layout={wide} className="hidden sm:block" />
      <Letters light={light} layout={stacked} className="sm:hidden" />
    </div>
  )
}

function Letters({ light, layout, className }: { light: MotionValue<number>; layout: Layout; className: string }) {
  const { box, lines, sun } = layout
  const [x, y, width, height] = box
  const id = useId().replace(/:/g, '')
  const reduced = useReducedMotion()
  const cx = useSpring(sun.x, drift)
  const cy = useSpring(sun.y, drift)

  // The lit edge is soft, and travels from under the letters to clear above them.
  const edge = useTransform(light, [0, 1], [y + height, y - FEATHER])
  const edgeEnd = useTransform(edge, (value) => value + FEATHER)

  const follow = (event: React.PointerEvent<SVGSVGElement>) => {
    if (reduced || event.pointerType !== 'mouse') return
    const area = event.currentTarget.getBoundingClientRect()
    cx.set(x + ((event.clientX - area.left) / area.width) * width)
    cy.set(y + ((event.clientY - area.top) / area.height) * height)
  }
  const settle = () => {
    cx.set(sun.x)
    cy.set(sun.y)
  }

  const name = lines.map((line) => (
    // A fixed length keeps the name inside its box, even in a fallback font.
    <text key={line.text} x={line.x} y={line.y} fontSize={line.size} textLength={line.length} lengthAdjust="spacingAndGlyphs">
      {line.text}
    </text>
  ))

  return (
    <svg
      role="img"
      aria-label="Shreyas Pawar"
      viewBox={box.join(' ')}
      onPointerMove={follow}
      onPointerLeave={settle}
      className={`h-auto w-full font-display font-semibold select-none ${className}`}
    >
      <defs>
        <motion.radialGradient id={`${id}-sun`} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={sun.r}>
          <stop offset="0" stopColor="#fff6e2" />
          <stop offset="0.16" stopColor="#ffdca6" />
          <stop offset="0.42" stopColor="#ff9c4d" />
          <stop offset="0.72" stopColor="#f36b21" />
          <stop offset="1" stopColor="#d4500f" />
        </motion.radialGradient>
        <motion.linearGradient id={`${id}-edge`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={edge} y2={edgeEnd}>
          <stop offset="0" stopColor="#000" />
          <stop offset="1" stopColor="#fff" />
        </motion.linearGradient>
        <mask id={`${id}-rise`} maskUnits="userSpaceOnUse" x={x} y={y} width={width} height={height}>
          <rect x={x} y={y} width={width} height={height} fill={`url(#${id}-edge)`} />
        </mask>
      </defs>
      <g aria-hidden fill="#fff" fillOpacity="0.14">
        {name}
      </g>
      <g aria-hidden fill={`url(#${id}-sun)`} mask={`url(#${id}-rise)`}>
        {name}
      </g>
    </svg>
  )
}

/** How much of the name is lit. It starts fully lit, and stays so with reduced motion and until something scrolls. */
function useSunrise() {
  const block = useRef<HTMLDivElement>(null)
  const target = useMotionValue(1)
  const light = useSpring(target, { stiffness: 140, damping: 28 })
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      target.set(1)
      return
    }
    const update = () => {
      const area = block.current?.getBoundingClientRect()
      if (!area?.height) return
      const seen = (window.innerHeight - area.top) / area.height
      target.set(Math.min(1, Math.max(0, seen)))
    }
    // Captured, so it hears whichever element is scrolling the page.
    document.addEventListener('scroll', update, { capture: true, passive: true })
    return () => document.removeEventListener('scroll', update, { capture: true })
  }, [reduced, target])

  return { block, light }
}

const FEATHER = 90
const drift = { stiffness: 90, damping: 20 }

type Layout = {
  box: number[]
  sun: { x: number; y: number; r: number }
  lines: { text: string; x: number; y: number; size: number; length: number }[]
}

/** Boxes are drawn tight to the letters of Cormorant Garamond, with room for the descender. */
const wide: Layout = {
  box: [8, -156, 1092, 220],
  sun: { x: 554, y: 10, r: 640 },
  lines: [{ text: 'Shreyas Pawar', x: 0, y: 0, size: 200, length: 1100 }],
}

const stacked: Layout = {
  box: [6, -156, 586, 366],
  sun: { x: 299, y: 60, r: 430 },
  lines: [
    { text: 'Shreyas', x: 0, y: 0, size: 200, length: 592 },
    { text: 'Pawar', x: 5, y: 202, size: 246, length: 588 },
  ],
}
