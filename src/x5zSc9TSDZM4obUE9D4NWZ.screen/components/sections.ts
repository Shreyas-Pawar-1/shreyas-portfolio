import { useEffect } from 'react'

export function goTo(id: string) {
  const section = document.getElementById(id)
  if (!section) return
  try {
    if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
  } catch {
    // An embedded preview may not allow it. The link still scrolls.
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  // The next Tab carries on from here, as it does after a native link.
  if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1')
  section.style.outline = 'none'
  section.focus({ preventScroll: true })
}

/** Opens the page at the section in its address, and again once the fonts have settled its height. */
export function useSectionInAddress() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id || window.scrollY > 0) return
    let moved = false
    const go = () => {
      if (!moved) document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
    const stop = () => {
      moved = true
    }
    const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown']
    inputs.forEach((name) => window.addEventListener(name, stop, { passive: true, once: true }))
    const frame = requestAnimationFrame(go)
    document.fonts?.ready.then(go)
    return () => {
      stop()
      cancelAnimationFrame(frame)
      inputs.forEach((name) => window.removeEventListener(name, stop))
    }
  }, [])
}
