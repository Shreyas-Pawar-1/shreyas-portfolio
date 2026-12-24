import { useEffect, useRef, useState } from 'react'
import { animate, useMotionValue, useReducedMotion } from 'framer-motion'

/** The menu's stops, in page order. Each lasts until the next begins, so Process includes the Studio and Toolkit. */
export const links = [
  { label: 'Home', to: 'home' },
  { label: 'About', to: 'about' },
  { label: 'Worlds', to: 'worlds' },
  { label: 'Process', to: 'process' },
  { label: 'Gallery', to: 'gallery' },
  { label: 'Experience', to: 'experience' },
  { label: "Let's Talk", to: 'contact' },
]

export const IVORY = '#f7f3e9'
const HEADER = 72

/** Where the reader is: the current stop, how far along the trail, and what the header is passing over. */
export function useJourney() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  /** False only while the header is over the hero artwork. */
  const [docked, setDocked] = useState(false)
  const [ground, setGround] = useState(IVORY)
  const walked = useMotionValue(0)
  const marker = useMotionValue(0)
  const measured = useRef(false)

  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const tops = links.map(({ to }) => document.getElementById(to)?.getBoundingClientRect().top ?? Infinity)
      // A chapter is current once it crosses the middle of the view.
      const line = window.innerHeight * 0.45
      let at = 0
      tops.forEach((top, i) => {
        if (top <= line) at = i
      })
      // Home starts at the top of the page, not at the middle of the view.
      const since = at ? line - tops[at] : Math.max(0, -tops[0])
      const left = at < links.length - 1 ? tops[at + 1] - line : 0
      walked.set(at + (left > 0 && Number.isFinite(left) ? since / (since + left) : 0))
      if (!measured.current) marker.set(at)
      measured.current = true
      setActive(at)
      setDocked(tops[1] <= HEADER)
      setGround(groundUnderHeader())
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    // Captured, so it hears whichever element is scrolling the page.
    document.addEventListener('scroll', queue, { capture: true, passive: true })
    window.addEventListener('resize', queue)
    const resized = new ResizeObserver(queue)
    resized.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('scroll', queue, { capture: true })
      window.removeEventListener('resize', queue)
      resized.disconnect()
    }
  }, [marker, walked])

  useEffect(() => {
    if (marker.get() === active) return
    const move = animate(marker, active, { duration: reduced ? 0 : 0.3, ease: [0.77, 0, 0.175, 1] })
    return () => move.stop()
  }, [active, marker, reduced])

  return { active, docked, ground, marker, walked }
}

/** The dark chapters' own colours, so the header sinks into them. */
function groundUnderHeader() {
  for (const [id, colour] of [['worlds', '#050b17'], ['studio', '#191817']]) {
    const section = document.getElementById(id)
    if (!section) continue
    const { top, bottom } = section.getBoundingClientRect()
    // The light changes in the passages on either side, so the header changes halfway through them.
    if (top - half(section.previousElementSibling) <= HEADER && bottom + half(section.nextElementSibling) > HEADER) return colour
  }
  const footer = document.getElementById('contact')?.nextElementSibling
  if (footer && footer.getBoundingClientRect().top <= HEADER) return '#111218'
  return IVORY
}

function half(passage: Element | null) {
  return passage?.getAttribute('aria-hidden') ? passage.getBoundingClientRect().height / 2 : 0
}
