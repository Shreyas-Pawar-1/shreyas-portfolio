import { createContext, useContext, useEffect, useRef, useState } from 'react'

/** Whether the visitor is close enough to the worlds for their pictures to load. */
export const Near = createContext(false)

/** Held back until then, and all fetched together, as a world off to the side never counts as in view. */
export function useWorldLoading() {
  return useContext(Near) ? 'eager' : 'lazy'
}

export function useNear() {
  const mark = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!mark.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: '1500px 0px' }
    )
    observer.observe(mark.current)
    return () => observer.disconnect()
  }, [])
  return { mark, near }
}
