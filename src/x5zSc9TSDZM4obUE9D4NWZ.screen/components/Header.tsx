import React, { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { AnchorLink } from './AnchorLink'
import { barTrail, menuTrail, smallTrail, Trail } from './header/Trail'
import { IVORY, links, useJourney } from './header/useJourney'

/** One bar: it floats over the hero artwork, then docks to the top edge and takes the colour of each chapter. */
export function Header() {
  const [open, setOpen] = useState(false)
  const { active, docked, ground, marker, walked } = useJourney()
  const floating = !docked && !open
  const dark = ground !== IVORY
  const toggle = useRef<HTMLButtonElement>(null)
  // Closed at once, so the page can move again before a link scrolls it.
  const close = () => flushSync(() => setOpen(false))

  // The page holds still behind the open menu. Escape closes it, and so does a screen too wide for it.
  useLayoutEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 64rem)')
    const onWide = () => wide.matches && setOpen(false)
    const root = document.documentElement
    const { overflow } = root.style
    root.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      root.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header
      style={{ '--ground': ground, '--ink': dark ? '#ffffff' : 'var(--color-charcoal)' } as React.CSSProperties}
      className={`fixed inset-x-0 top-0 z-50 text-(--ink) transition-[color] duration-200 ease-strong ${floating ? 'pointer-events-none' : ''}`}
    >
      <div
        aria-hidden
        className={`absolute inset-0 border-b bg-(--ground) transition-[background-color,border-color,opacity] duration-200 ease-strong ${
          floating ? 'opacity-0' : 'opacity-100'
        } ${dark ? 'border-white/15' : 'border-line'}`}
      />

      <div className="relative mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-5 px-5 md:px-10">
        <div
          aria-hidden
          className={`pointer-events-auto absolute inset-x-2 inset-y-2 rounded-full bg-ivory shadow-[0_8px_24px_-12px_rgb(25_24_23/0.45)] transition-opacity duration-200 ease-strong md:inset-x-5 ${
            floating ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        />

        <div className="pointer-events-auto relative flex items-center gap-6">
          <AnchorLink to="home" onClick={() => open && close()} className="py-2 text-[26px] leading-none font-semibold tracking-[-0.04em]">
            Shreyas
            <span aria-hidden className={dark ? 'text-lime' : 'text-orange'}>
              .
            </span>
          </AnchorLink>
        </div>

        <nav aria-label="Main" className="pointer-events-auto relative hidden items-center lg:-mr-3.5 lg:flex">
          <div className="relative h-[72px] w-[624px] xl:w-[702px]">
            <Trail shape={barTrail} active={active} marker={marker} walked={walked} className="absolute inset-0" />
            <ul className="relative grid h-full w-12/13 grid-cols-6">
              {links.slice(0, CONTACT).map((link, i) => (
                <li key={link.to} className="py-3">
                  <AnchorLink
                    to={link.to}
                    aria-current={active === i ? 'location' : undefined}
                    className="group flex h-full justify-center rounded-lg pt-[7px] text-[15px] leading-5 font-medium"
                  >
                    <span className="opacity-75 transition-opacity duration-150 ease-strong group-hover:opacity-100 group-aria-[current]:opacity-100">
                      {link.label}
                    </span>
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </div>
          <AnchorLink
            to="contact"
            aria-current={active === CONTACT ? 'location' : undefined}
            className="inline-flex h-11 items-center gap-1.5 rounded-full border border-current/60 px-5 text-[15px] font-medium whitespace-nowrap transition-[background-color,border-color] duration-150 ease-strong hover:bg-(--ink) hover:text-(--ground) aria-[current]:border-orange aria-[current]:bg-orange aria-[current]:text-charcoal"
          >
            {links[CONTACT].label}
            <ArrowUpRight aria-hidden className="size-4" />
          </AnchorLink>
        </nav>

        <div className="pointer-events-auto relative -mr-1.5 flex min-w-0 flex-1 items-center justify-end gap-3 lg:hidden">
          {!open && (
            <Trail
              shape={smallTrail}
              active={active}
              marker={marker}
              walked={walked}
              className="relative mr-1 h-6 max-w-[260px] min-w-0 flex-1"
            />
          )}
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-current/60"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className={`relative max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t px-5 pt-2 pb-5 md:px-10 lg:hidden ${
            dark ? 'border-white/15' : 'border-line'
          }`}
        >
          <div className="relative">
            <Trail
              shape={menuTrail}
              active={active}
              marker={marker}
              walked={marker}
              className="absolute inset-y-0 left-0 w-6"
            />
            <ul>
              {links.map((link, i) => (
                <li key={link.to}>
                  <AnchorLink
                    to={link.to}
                    onClick={close}
                    aria-current={active === i ? 'location' : undefined}
                    className={`flex h-14 items-center gap-2 rounded-lg pl-11 font-display text-3xl font-semibold -outline-offset-3 ${
                      dark ? 'aria-[current]:text-orange' : 'aria-[current]:text-orange-ink'
                    }`}
                  >
                    {link.label}
                    {i === CONTACT && <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-6" />}
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  )
}

const CONTACT = links.length - 1
