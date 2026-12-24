import { useLayoutEffect, useRef, useState } from 'react'

import { monthsIn, projects } from './projects'

type Point = { x: number; y: number }

export type TrailShape = {
  study: string
  internship: string
  role: string
  /** Stretches between two chapters, belonging to neither. */
  links: string
  /** The role has no end date, so its line carries on as dots. */
  onward: string
  rungs: string
}

/** How far the trail has been travelled: stations passed, and whole months since January 2020. */
type Now = { reached: number; months: number }

/** The trail is drawn down to this share of the view, so a stop lights up with room left to read it. */
const HEAD = 0.62

/**
 * Lays the trail through its markers wherever the text puts them, then draws it down the page with the scroll.
 * It starts finished and stays so on small screens, with reduced motion, and until something scrolls.
 */
export function useTrail() {
  const trail = useRef<HTMLOListElement>(null)
  const clip = useRef<SVGRectElement>(null)
  const traveller = useRef<SVGGElement>(null)
  const [shape, setShape] = useState<TrailShape | null>(null)
  const [now, setNow] = useState<Now | null>(null)

  useLayoutEffect(() => {
    const el = trail.current
    if (!el) return
    const moving = window.matchMedia('(min-width: 64rem) and (prefers-reduced-motion: no-preference)')

    let marks: Point[] = []
    let route: Point[] = []
    let times: { y: number; months: number }[] = []
    let frame = 0
    let last = 0
    let head: number | null = null
    let scrolled = false

    const measure = () => {
      const box = el.getBoundingClientRect()
      const scale = box.width / el.offsetWidth || 1
      marks = [...el.querySelectorAll('[data-mark]')].map((mark) => {
        const m = mark.getBoundingClientRect()
        return { x: (m.left + m.width / 2 - box.left) / scale, y: (m.top + m.height / 2 - box.top) / scale }
      })
      const [degree, program, intern, role, ...waypoints] = marks
      const lead = window.innerWidth >= 1024 ? 110 : 60
      const fork = { x: 10, y: intern.y - lead }
      const meet = { x: role.x, y: role.y - lead }
      const studyBend = { x: fork.x, y: meet.y - lead }
      const internBend = { x: intern.x, y: meet.y - lead }
      const end = { x: waypoints[waypoints.length - 1].x - 20, y: el.offsetHeight }

      const studyLine = [degree, program, fork, studyBend, meet]
      const internLine = [intern, internBend, meet]
      let rungs = ''
      for (let y = intern.y + 6; y < meet.y - 24; y += 12) {
        const from = xAt(studyLine, y) + 7
        const to = xAt(internLine, y) - 9
        if (to > from) rungs += `M${from.toFixed(1)} ${y.toFixed(1)}H${to.toFixed(1)}`
      }

      route = [degree, program, fork, intern, internBend, meet, role, ...waypoints, end]
      times = [
        { y: degree.y, months: 0 },
        { y: program.y, months: 48 },
        { y: intern.y, months: 58 },
        { y: meet.y, months: 68 },
        { y: role.y, months: 71 },
        ...waypoints.map((point, i) => ({ y: point.y, months: 72 + monthsIn(projects[i].start) })),
      ]
      setShape({
        study: draw(studyLine),
        internship: draw(internLine),
        role: draw([role, ...waypoints]),
        links: draw([fork, intern]) + draw([meet, role]),
        onward: draw([waypoints[waypoints.length - 1], end]),
        rungs,
      })
    }

    const finish = () => {
      head = null
      clip.current?.setAttribute('height', '20000')
      traveller.current?.setAttribute('opacity', '0')
      setNow(null)
    }

    const update = (time: number) => {
      frame = 0
      if (!moving.matches || !scrolled) return finish()
      const box = el.getBoundingClientRect()
      const target = Math.min(el.offsetHeight, Math.max(0, window.innerHeight * HEAD - box.top))
      const elapsed = Math.min(64, time - last)
      last = time
      // Wheel steps are smoothed, so the line glides rather than jumps.
      if (head === null) head = target
      head += (target - head) * (1 - Math.exp(-elapsed / 110))
      if (Math.abs(target - head) < 0.5) head = target

      const y = head
      clip.current?.setAttribute('height', String(y + 50))
      const started = y >= route[0].y
      traveller.current?.setAttribute('opacity', started && y < el.offsetHeight ? '1' : '0')
      traveller.current?.setAttribute('transform', `translate(${xAt(route, y)} ${y})`)

      const reached = marks.filter((mark) => mark.y <= y + 1).length
      const months = Math.floor(timeAt(times, y) + 0.001)
      setNow((was) => (was && was.reached === reached && was.months === months ? was : { reached, months }))
      if (head !== target) request()
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onScroll = () => {
      scrolled = true
      request()
    }

    measure()
    const observer = new ResizeObserver(() => {
      measure()
      request()
    })
    observer.observe(el)
    // Captured, so it hears whichever element is scrolling the page.
    document.addEventListener('scroll', onScroll, { capture: true, passive: true })
    window.addEventListener('resize', request)
    moving.addEventListener('change', request)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('scroll', onScroll, { capture: true })
      window.removeEventListener('resize', request)
      moving.removeEventListener('change', request)
    }
  }, [])

  return { trail, clip, traveller, shape, now }
}

/** Points run down the page, so the line has one x at every height, eased between its neighbours. */
function xAt(points: Point[], y: number) {
  const next = points.findIndex((point) => point.y >= y)
  if (next === -1) return points[points.length - 1].x
  if (next === 0) return points[0].x
  const a = points[next - 1]
  const b = points[next]
  const t = (y - a.y) / (b.y - a.y || 1)
  return a.x + (b.x - a.x) * t * t * (3 - 2 * t)
}

function draw(points: Point[]) {
  const from = points[0].y
  const to = points[points.length - 1].y
  const steps = Math.max(1, Math.ceil((to - from) / 5))
  return Array.from({ length: steps + 1 }, (_, i) => {
    const y = from + ((to - from) * i) / steps
    return `${i ? 'L' : 'M'}${xAt(points, y).toFixed(1)} ${y.toFixed(1)}`
  }).join('')
}

function timeAt(times: { y: number; months: number }[], y: number) {
  const next = times.findIndex((point) => point.y > y)
  if (next === -1) return times[times.length - 1].months
  if (next === 0) return times[0].months
  const a = times[next - 1]
  const b = times[next]
  return a.months + ((b.months - a.months) * (y - a.y)) / (b.y - a.y)
}
