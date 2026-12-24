import React, { useLayoutEffect, useRef, useState } from 'react'

/**
 * The title page the site opens on. It covers the page from the first render, and leaves once the fonts and the
 * hero artwork are ready. It changes nothing in the page beneath, beyond holding it still and out of reach until then.
 */
export function LoadingScreen() {
  const loader = useRef<HTMLDivElement>(null)
  const { phase, progress } = useOpening(loader)
  if (phase === 'gone') return null

  const waiting = phase === 'waiting'
  const leaving = phase === 'leaving'
  return (
    <div
      ref={loader}
      role="status"
      // Input meant for the cover is kept from the page, which would take it as the visitor scrolling away.
      onWheel={keep}
      onTouchStart={keep}
      onPointerDown={keep}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-ivory px-5 text-charcoal transition-opacity duration-300 ease-strong ${
        leaving ? 'pointer-events-none opacity-0 motion-safe:delay-150' : ''
      }`}
    >
      <div
        className={`flex flex-col items-center motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-strong ${
          leaving ? 'motion-safe:-translate-y-3 motion-safe:opacity-0' : ''
        }`}
      >
        <div>
          <p className="font-display text-[clamp(4.5rem,21vw,10rem)] leading-none font-semibold tracking-[-0.025em] whitespace-nowrap">
            <span className="sr-only">Shreyas.</span>
            <span aria-hidden>
              {[...'Shreyas.'].map((letter, i) => (
                <span
                  key={i}
                  style={{ transitionDelay: `${i * 45}ms` }}
                  className={`inline-block motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:ease-strong ${
                    waiting ? 'opacity-0 motion-safe:translate-y-5' : ''
                  } ${letter === '.' ? 'text-orange' : ''}`}
                >
                  {letter}
                </span>
              ))}
            </span>
          </p>
          <div aria-hidden className="mt-5 h-0.5 bg-line md:mt-7">
            <div
              style={{ '--progress': progress } as React.CSSProperties}
              className="h-full origin-left scale-x-(--progress) bg-orange motion-safe:transition-[scale] motion-safe:duration-300 motion-safe:ease-strong motion-reduce:scale-x-100"
            />
          </div>
        </div>
        <p
          className={`mt-5 text-[13px] text-charcoal/75 motion-safe:transition-opacity motion-safe:delay-300 motion-safe:duration-300 motion-safe:ease-strong md:text-sm ${
            waiting ? 'opacity-0' : ''
          }`}
        >
          Preparing the experience...
        </p>
      </div>
    </div>
  )
}

/** Long enough, once the name shows, for it to be read rather than blink past. */
const SHORTEST = 800
/** The longest the name waits for its own typeface. */
const NAME_WAIT = 1200
/** The page opens by now, whatever is still missing. */
const LONGEST = 4000
/** The cover's fade, with its delay. */
const EXIT = 450

type Phase = 'waiting' | 'shown' | 'leaving' | 'gone'

function useOpening(loader: React.RefObject<HTMLDivElement>) {
  const [phase, setPhase] = useState<Phase>('waiting')
  const [progress, setProgress] = useState(0)

  useLayoutEffect(() => {
    const cover = loader.current
    const page = cover?.parentElement
    if (!cover || !page) return
    const release = holdPage(page, cover)
    // Settles the opening styles, so even a cached page has something to animate from.
    void cover.offsetWidth

    let over = false
    const timers: number[] = []
    const wait = (ms: number) => new Promise<void>((done) => timers.push(window.setTimeout(done, ms)))

    const leave = () => {
      if (over) return
      over = true
      release()
      setProgress(1)
      setPhase('leaving')
      timers.push(window.setTimeout(() => setPhase('gone'), EXIT))
    }

    const name = font('600 1em "Cormorant Garamond"')
    const text = font('500 1em "Inter"')
    const essentials = [name, text, font('italic 700 1em "Cormorant Garamond"'), decoded(page.querySelector('main img'))]
    let settled = 0
    essentials.forEach((essential) =>
      essential.then(() => {
        settled += 1
        if (!over) setProgress(settled / essentials.length)
      })
    )

    const shown = Promise.race([Promise.all([name, text]), wait(NAME_WAIT)]).then(() => {
      if (!over) setPhase('shown')
      return wait(SHORTEST)
    })
    // Any other typeface already on its way is waited for too, as it can change the height of the page.
    const ready = Promise.all(essentials).then(() => document.fonts?.ready)
    Promise.all([shown, ready]).then(leave)
    timers.push(window.setTimeout(leave, LONGEST))

    return () => {
      over = true
      timers.forEach((timer) => window.clearTimeout(timer))
      release()
    }
  }, [loader])

  return { phase, progress }
}

/** Stops scrolling, and keeps focus and screen readers off everything beside the cover. Returns the way back. */
function holdPage(page: HTMLElement, cover: HTMLElement) {
  const { style } = document.documentElement
  const { overflow, scrollbarGutter } = style
  style.overflow = 'hidden'
  // Keeps the scrollbar's room, so the page does not shift when it returns.
  style.scrollbarGutter = 'stable'
  const covered = [...page.children].filter((child) => child !== cover && !child.hasAttribute('inert'))
  covered.forEach((child) => child.setAttribute('inert', ''))

  let held = true
  return () => {
    if (!held) return
    held = false
    style.overflow = overflow
    style.scrollbarGutter = scrollbarGutter
    covered.forEach((child) => child.removeAttribute('inert'))
  }
}

/** These settle whether the file arrives or fails. */
const font = (face: string) => Promise.resolve(document.fonts?.load(face)).then(done, done)
async function decoded(image: HTMLImageElement | null) {
  if (!image) return
  // Decoding is refused while the picture is still choosing its source, so the file is waited for first.
  if (!image.complete) {
    await new Promise<unknown>((settle) => {
      image.addEventListener('load', settle, { once: true })
      image.addEventListener('error', settle, { once: true })
    })
  }
  await image.decode().then(done, done)
}
const done = () => {}

const keep = (event: React.SyntheticEvent) => event.stopPropagation()
