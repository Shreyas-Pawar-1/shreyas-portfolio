import { useCallback, useEffect, useRef, useState } from 'react'

/** Extra scroll the section holds while pinned, in svh. The section's height in Worlds.tsx matches it. */
export const TRAVEL = 370

/** Where each panel sits still, in svh of travel. Between two holds the track moves sideways. */
const holds = [
  [0, 10],
  [95, 130],
  [215, 250],
  [335, 370],
]

/** The point a jump lands on: the middle of a panel's hold. The opening lands at the very start. */
export const landings = holds.map(([from, to], i) => (i === 0 ? 0 : (from + to) / 2))

/**
 * Writes `--s` on the section: 0 at the opening panel, 1 at the first world, up to 3 at the last.
 * CSS reads it only where the section is pinned, so stacked layouts ignore it.
 */
export function useSidewaysScroll() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (!section.current || !stage.current) return
      const box = section.current.getBoundingClientRect()
      const top = parseFloat(getComputedStyle(stage.current).top) || 0
      const room = box.height - stage.current.offsetHeight
      const travelled = room > 0 ? Math.min(1, Math.max(0, (top - box.top) / room)) : 0
      const position = toPanel(travelled * TRAVEL)
      section.current.style.setProperty('--s', position.toFixed(4))
      setActive(Math.round(position))
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    // Captured, so it hears whichever element is scrolling the page.
    document.addEventListener('scroll', request, { capture: true, passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('scroll', request, { capture: true })
      window.removeEventListener('resize', request)
    }
  }, [])

  const isPinned = useCallback(
    () => !!stage.current && getComputedStyle(stage.current).position === 'sticky',
    []
  )

  const jump = useCallback(
    (panel: number, instant = false) => {
      const kind = isPinned() ? 'landing' : 'panel'
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      section.current
        ?.querySelector(`[data-${kind}="${panel}"]`)
        ?.scrollIntoView({ behavior: instant || reduced ? 'auto' : 'smooth', block: 'start' })
    },
    [isPinned]
  )

  return { section, stage, active, isPinned, jump }
}

function toPanel(travel: number) {
  for (let i = holds.length - 1; i >= 0; i--) {
    const [from, to] = holds[i]
    if (travel < from) continue
    if (travel <= to || i === holds.length - 1) return i
    const t = (travel - to) / (holds[i + 1][0] - to)
    // Eases gently out of one hold and into the next.
    return i + (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2)
  }
  return 0
}
