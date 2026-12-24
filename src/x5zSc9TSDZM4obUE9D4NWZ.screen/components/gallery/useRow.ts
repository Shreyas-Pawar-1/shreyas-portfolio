import { useCallback, useLayoutEffect, useRef, useState } from 'react'

/**
 * A sideways row and the places it can rest. On a wide screen the last cards share one resting place, so the
 * marks count places reached rather than cards, and the arrows never run out early.
 */
export function useRow(filter: string | null) {
  const row = useRef<HTMLUListElement>(null)
  /** Where an arrow or mark is heading. The marks hold there while the row catches up. */
  const target = useRef<number | null>(null)
  const [stops, setStops] = useState<number[]>([0])
  const [index, setIndex] = useState(0)

  const nearest = (places: number[], left: number) => {
    const distances = places.map((place) => Math.abs(place - left))
    return distances.indexOf(Math.min(...distances))
  }

  const measure = useCallback(() => {
    const list = row.current
    if (!list) return
    const items = Array.from(list.children) as HTMLElement[]
    const end = list.scrollWidth - list.clientWidth
    const places = items.map((item) => item.offsetLeft - items[0].offsetLeft).filter((left) => left < end - 24)
    const next = end > 24 ? [...places, end] : [0]
    setStops(next)
    setIndex(nearest(next, list.scrollLeft))
  }, [])

  useLayoutEffect(() => {
    const list = row.current
    if (!list) return
    target.current = null
    list.scrollTo({ left: 0, behavior: 'instant' })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [filter, measure])

  const move = (to: number) => {
    const at = Math.max(0, Math.min(to, stops.length - 1))
    const list = row.current
    if (!list) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.current = Math.abs(list.scrollLeft - stops[at]) > 2 ? at : null
    setIndex(at)
    list.scrollTo({ left: stops[at], behavior: reduced ? 'instant' : 'smooth' })
  }

  const onScroll = () => {
    const list = row.current
    if (!list) return
    if (target.current !== null) {
      if (Math.abs(list.scrollLeft - stops[target.current]) > 2) return
      target.current = null
    }
    setIndex(nearest(stops, list.scrollLeft))
  }

  /** A swipe or wheel takes over from a move still under way. */
  const release = () => {
    target.current = null
  }

  return { row, stops: stops.length, index, move, onScroll, release }
}
