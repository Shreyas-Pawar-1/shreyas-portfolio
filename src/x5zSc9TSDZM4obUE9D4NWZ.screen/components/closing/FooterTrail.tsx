import React from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'

import { AnchorLink } from '../AnchorLink'

/** The footer menu as one trail: the marker waits at its end, and walks back to the chapter being considered. */
export function FooterTrail() {
  const reduced = useReducedMotion()
  const at = useMotionValue(END)
  const left = useTransform(at, (t) => `${share(t)}%`)
  const top = useTransform(at, height)
  const walked = useTransform(at, (t) => `inset(0 ${100 - share(t)}% 0 0)`)

  const walk = (to: number) => {
    animate(at, to, { duration: reduced ? 0 : 0.3, ease: [0.77, 0, 0.175, 1] })
  }
  // Keyboard moves are immediate.
  const jump = (to: number) => {
    at.stop()
    at.set(to)
  }

  return (
    <nav aria-label="Footer" className="relative h-28" onPointerLeave={() => walk(END)}>
      <Line className="text-white/30" />
      <motion.div aria-hidden style={{ clipPath: walked }} className="absolute inset-0 text-orange">
        <Line />
      </motion.div>

      <ul className="grid h-full grid-cols-6">
        {chapters.map((link, i) => (
          <li key={link.to}>
            <AnchorLink
              to={link.to}
              onPointerEnter={() => walk(i)}
              onFocus={(event) => event.currentTarget.matches(':focus-visible') && jump(i)}
              onBlur={() => jump(END)}
              className={`group relative flex h-full justify-center rounded-lg font-display text-lg leading-none font-semibold whitespace-nowrap text-white/85 transition-colors duration-150 ease-strong hover:text-white focus-visible:text-white sm:text-xl md:text-2xl ${
                i % 2 ? 'items-end pb-2' : 'items-start pt-2'
              }`}
            >
              {link.label}
              <span
                aria-hidden
                style={{ top: height(i) }}
                className="absolute left-1/2 size-2.5 -translate-1/2 rounded-full border-2 border-white/70 bg-[#111218] transition-colors duration-150 ease-strong group-hover:border-orange"
              />
            </AnchorLink>
          </li>
        ))}
      </ul>

      <motion.span
        aria-hidden
        style={{ left, top, x: '-50%', y: '-50%' }}
        className="pointer-events-none absolute size-3.5 rounded-full border-[3px] border-[#111218] bg-lime outline-2 outline-lime"
      />
    </nav>
  )
}

function Line({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 112"
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    >
      <path d={trail} stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const chapters = [
  { label: 'Home', to: 'home' },
  { label: 'About', to: 'about' },
  { label: 'Worlds', to: 'worlds' },
  { label: 'Process', to: 'process' },
  { label: 'Gallery', to: 'gallery' },
  { label: 'Experience', to: 'experience' },
]

/** Positions are counted in chapters: 0 is Home, and the trail runs half a step past either end. */
const END = 5.5

function share(t: number) {
  return ((t + 0.5) / 6) * 100
}

/** Crests at even chapters and dips at odd ones, which leaves each label room above or below the line. */
function height(t: number) {
  return 56 - 10 * Math.cos(Math.PI * t)
}

const trail = Array.from({ length: 121 }, (_, i) => {
  const t = -0.5 + i / 20
  return `${i ? 'L' : 'M'}${i * 5} ${height(t).toFixed(2)}`
}).join('')
