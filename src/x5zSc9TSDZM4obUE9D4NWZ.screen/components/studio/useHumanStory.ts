import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { motionValue } from 'framer-motion'

import { mix, seg } from './draw'
import { scenes } from './scenes'

/**
 * How slowly the story plays as the page scrolls. 1 is the original pace; 1.25 gives each scene 25% more scroll,
 * so its drawing and text take longer to read. Scene animations are driven by this scroll, so they stretch with it.
 */
export const STORY_SPEED = 1.25

/** Scroll given to each scene, then to the closing line, in svh. HumanStory's pinned height is their total plus one view. */
const EACH = 75 * STORY_SPEED
const CLOSING = 65 * STORY_SPEED
const TRAVEL = EACH * scenes.length + CLOSING

/** The pinned height of the story, in svh: its total scroll plus one view. */
export const STORY_HEIGHT_SVH = TRAVEL + 100

/** A jump lands where the scene has finished playing and is holding still. */
export const landingAt = (scene: number) => (scene + 0.86) * EACH

/**
 * Pinned, one position runs through all six scenes and the closing line.
 * Stacked, each scene plays by its own place in the view. With reduced motion, each shows its finished drawing.
 */
export function useHumanStory() {
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [play] = useState(() => scenes.map(() => motionValue(1)))

  useLayoutEffect(() => {
    const el = root.current
    const view = stage.current
    if (!el || !view) return
    const items = [...el.querySelectorAll<HTMLElement>('[data-scene]')]
    const arts = [...el.querySelectorAll<SVGSVGElement>('[data-art]')]
    const phrases = [...el.querySelectorAll<HTMLElement>('[data-phrase]')]
    const label = el.querySelector<HTMLElement>('[data-label]')!
    const payoff = el.querySelector<HTMLElement>('[data-payoff]')!
    const stop = el.querySelector<HTMLElement>('[data-full-stop]')!
    const judgment = el.querySelector<HTMLElement>('[data-judgment]')!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    let frame = 0
    let last = 0
    let position: number | null = null
    let wasPinned = false

    const set = (i: number, value: number) => play[i].set(Math.round(value * 1000) / 1000)

    const drawPinned = (at: number) => {
      const current = Math.min(scenes.length - 1, Math.floor(at))
      scenes.forEach((_, i) => {
        const t = at - i
        const shown = (i === 0 ? 1 : seg(t, 0, 0.07)) * (1 - seg(t, 0.92, 0.99))
        items[i].style.opacity = String(shown)
        set(i, Math.min(1, Math.max(0, (t - 0.05) / 0.77)))
      })
      setActive(current)

      const end = Math.max(0, ((at - scenes.length) * EACH) / CLOSING)
      label.style.opacity = String(1 - seg(end, 0, 0.1))
      payoff.style.opacity = end > 0 ? '1' : '0'
      phrases.forEach((phrase, i) => {
        const t = seg(end, 0.04 + i * 0.13, 0.2 + i * 0.13)
        phrase.style.opacity = String(t)
        phrase.style.transform = `translateY(${(1 - t) * 24}px)`
      })

      // The one dot: inside the current drawing, then on to the end of the closing line.
      const origin = view.getBoundingClientRect()
      const art = arts[current].getBoundingClientRect()
      const scale = art.width / 560
      const dot = scenes[current].dot(play[current].get())
      let x = art.left - origin.left + dot.x * scale
      let y = art.top - origin.top + dot.y * scale
      let r = dot.r * scale
      if (end > 0) {
        const t = seg(end, 0.02, 0.48)
        const target = stop.getBoundingClientRect()
        x = mix(x, target.left - origin.left + target.width / 2, t)
        y = mix(y, target.top - origin.top + target.height / 2, t) + Math.sin(t * Math.PI) * 60
        r = mix(r, target.width / 2, t)
      }
      judgment.style.transform = `translate(${x - 10}px, ${y - 10}px) scale(${r / 10})`
    }

    const drawStacked = () => {
      const height = window.innerHeight
      arts.forEach((art, i) => {
        if (reduced.matches) return set(i, 1)
        const box = art.getBoundingClientRect()
        const from = height * 0.9
        const to = Math.min(height * 0.5 - box.height / 2, from - 200)
        set(i, Math.min(1, Math.max(0, (from - box.top) / (from - to))))
      })
    }

    const update = (now: number) => {
      frame = 0
      const pinned = getComputedStyle(view).position === 'sticky'
      if (!pinned) {
        if (wasPinned) {
          for (const node of [...items, ...phrases, label, payoff]) {
            node.style.opacity = ''
            node.style.transform = ''
          }
        }
        wasPinned = false
        position = null
        drawStacked()
        return
      }
      wasPinned = true
      const box = el.getBoundingClientRect()
      const room = box.height - view.offsetHeight
      const top = parseFloat(getComputedStyle(view).top) || 0
      const travelled = room > 0 ? Math.min(1, Math.max(0, (top - box.top) / room)) : 0
      const target = (travelled * TRAVEL) / EACH
      const elapsed = Math.min(64, now - last)
      last = now
      // Wheel steps are smoothed, so the drawings glide rather than jump.
      if (position === null) position = target
      position += (target - position) * (1 - Math.exp(-elapsed / 70))
      if (Math.abs(target - position) < 0.0008) position = target
      drawPinned(position)
      if (position !== target) request()
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update(performance.now())
    // Captured, so it hears whichever element is scrolling the page.
    document.addEventListener('scroll', request, { capture: true, passive: true })
    window.addEventListener('resize', request)
    reduced.addEventListener('change', request)
    document.fonts?.ready.then(request)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('scroll', request, { capture: true })
      window.removeEventListener('resize', request)
      reduced.removeEventListener('change', request)
    }
  }, [play])

  const jump = useCallback((scene: number) => {
    root.current?.querySelector(`[data-landing="${scene}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return { root, stage, active, play, jump }
}
