import React, { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import type { Picture } from './projects'
import { useRow } from './useRow'

/** A printed piece, one whole page at a time. Swipe, the arrows, the arrow keys and the small pages all turn it. */
export function PageViewer({ name, pages }: { name: string; pages: Picture[] }) {
  const { row, index, move, onScroll, release } = useRow(name)
  const turn = useRef(move)
  turn.current = (by) => move(index + by)

  // The panel is a modal, so the arrow keys belong to the pages wherever focus is within it.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
      if (!by) return
      event.preventDefault()
      turn.current(by)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div role="group" aria-label={`Pages of ${name}`} className="pb-5 md:pb-6">
      <ul
        ref={row}
        onScroll={onScroll}
        onPointerDown={release}
        onWheel={release}
        className="relative flex h-[min(60dvh,620px)] snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
      >
        {pages.map((page, i) => (
          <li key={page.src} aria-hidden={i !== index} className="size-full shrink-0 snap-center snap-always px-5 pb-4">
            <img
              {...page}
              sizes="(min-width: 768px) 440px, 84vw"
              loading={Math.abs(i - index) < 2 ? 'eager' : 'lazy'}
              decoding="async"
              className="size-full object-contain drop-shadow-[0_8px_14px_rgb(0_0_0/0.25)]"
            />
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-center gap-2 px-4 md:gap-4">
        <Arrow label="Previous page" disabled={index === 0} onClick={() => move(index - 1)}>
          <ArrowLeft aria-hidden className="size-5" />
        </Arrow>
        <div className="flex min-w-0 gap-1.5 md:gap-2">
          {pages.map((page, i) => (
            <button
              key={page.src}
              type="button"
              aria-label={`Show page ${i + 1} of ${pages.length}`}
              aria-current={i === index}
              onClick={() => move(i)}
              className={`w-12 min-w-0 cursor-pointer rounded-sm outline-2 outline-offset-2 transition-opacity duration-150 ease-strong focus-visible:outline-3 focus-visible:outline-(--ink) ${
                i === index ? 'outline-(--ink)' : 'opacity-70 outline-transparent hover:opacity-100'
              }`}
            >
              <img {...page} alt="" sizes="48px" loading="lazy" decoding="async" className="h-auto w-full rounded-sm" />
            </button>
          ))}
        </div>
        <Arrow label="Next page" disabled={index === pages.length - 1} onClick={() => move(index + 1)}>
          <ArrowRight aria-hidden className="size-5" />
        </Arrow>
      </div>
      <p aria-live="polite" className="mt-3 text-center text-sm font-medium tabular-nums">
        <span className="sr-only">Page </span>
        {index + 1} of {pages.length}
      </p>
    </div>
  )
}

function Arrow({ label, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--ink) transition-colors duration-150 ease-strong hover:bg-(--ink) hover:text-(--card) focus-visible:outline-(--ink) disabled:pointer-events-none disabled:opacity-40"
      {...rest}
    />
  )
}
