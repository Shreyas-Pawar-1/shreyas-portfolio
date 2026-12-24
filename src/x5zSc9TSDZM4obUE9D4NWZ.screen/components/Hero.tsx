import React, { useRef } from 'react'
import { ArrowDown, ArrowUpRight, Box, Laptop, Layers } from 'lucide-react'

import heroTall from '../assets/hero-tall.jpg'
import heroWide from '../assets/hero-wide.jpg'
import { AnchorLink } from './AnchorLink'

/**
 * Holds still while the next chapter rises over it. A hero taller than the view scrolls as normal until its
 * lower edge arrives, and only then holds, so nothing in it is covered unseen. It takes its height from
 * `--hero`, and `#home` is a marker beside it in Home, as a pinned element cannot be scrolled to.
 */
export function Hero({ intro }: { intro: string }) {
  const keepFocusInView = useFocusInView()
  return (
    <section
      aria-label="Introduction"
      {...keepFocusInView}
      className="relative isolate h-(--hero) overflow-hidden bg-[#f8f1ea] motion-safe:sticky motion-safe:top-[min(0px,calc(100svh-var(--hero)))]"
    >
      <picture>
        <source
          media="(min-width: 1024px)"
          srcSet={heroWide}
        />
        <img
          {...first}
          src={heroTall}
          alt="A traveller with an orange and black backpack stands on a ridge, looking through a vast ring of light towards a distant city."
          className="absolute inset-0 -z-10 size-full object-cover object-bottom lg:object-center"
        />
      </picture>
      <PortalLight />

      <div className="mx-auto flex max-w-[720px] flex-col items-center px-5 pt-[120px] text-center md:pt-[150px] lg:pt-[104px]">
        <Star />
        <p className="mt-4 text-[13px] font-medium md:text-sm">The Experience Architect</p>
        <h1 className="mt-4 font-display text-[clamp(2.75rem,12.4vw,3.375rem)] leading-[0.92] font-bold tracking-[-0.025em] md:text-[84px] lg:text-[92px]">
          <span className="block whitespace-nowrap">Every great idea</span>
          <span className="block whitespace-nowrap">
            deserves <em className="text-orange-ink">a world</em>
          </span>
          <span className="block whitespace-nowrap">of its own.</span>
        </h1>
        <p className="mt-5 max-w-[540px] text-base leading-relaxed md:text-lg">{intro}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-3 md:gap-5">
          <AnchorLink
            to="worlds"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-orange px-5 text-[15px] font-semibold whitespace-nowrap text-charcoal transition-[background-color,transform] duration-150 ease-strong hover:bg-[#ff8038] active:scale-[0.98] md:h-13 md:px-7 md:text-base"
          >
            Explore My Worlds
            <ArrowUpRight aria-hidden className="hidden size-4 sm:block" />
          </AnchorLink>
          <AnchorLink
            to="about"
            className="inline-flex h-12 items-center rounded-full border border-charcoal/70 px-5 text-[15px] font-medium whitespace-nowrap transition-[background-color,color,transform] duration-150 ease-strong hover:bg-charcoal hover:text-white active:scale-[0.98] md:h-13 md:px-7 md:text-base"
          >
            Meet the Architect
          </AnchorLink>
        </div>

        {/* Between phone and desktop, and on short desktop views, the row crosses the dark ridge, so the sky's own colour sits behind it. */}
        <ul className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[13px] font-medium sm:max-lg:rounded-full sm:max-lg:bg-[#f8f1ea]/85 sm:max-lg:shadow-[0_0_14px_10px_rgb(248_241_234/0.85)] [@media(min-width:64rem)_and_(max-height:880px)]:rounded-full [@media(min-width:64rem)_and_(max-height:880px)]:bg-[#f8f1ea]/60 [@media(min-width:64rem)_and_(max-height:880px)]:shadow-[0_0_14px_10px_rgb(248_241_234/0.6)] md:gap-x-0 md:divide-x md:divide-charcoal/25 md:text-[15px]">
          {roles.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-2.5 whitespace-nowrap md:px-5">
              <Icon aria-hidden strokeWidth={1.4} className="hidden size-6 text-orange-ink md:block" />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <AnchorLink
        to="about"
        aria-label="Scroll to Meet the Architect"
        className="absolute bottom-14 left-1/2 hidden size-12 -translate-x-1/2 items-center justify-center rounded-full border border-charcoal/60 bg-ivory text-charcoal transition-colors duration-150 ease-strong hover:bg-charcoal hover:text-white lg:flex"
      >
        <ArrowDown aria-hidden strokeWidth={1.5} className="size-5" />
      </AnchorLink>
    </section>
  )
}

/** Fetched ahead of everything else. React 18 only passes the attribute through in lower case. */
const first = { fetchpriority: 'high' }

const roles = [
  { label: 'UI/UX Designer', Icon: Layers },
  { label: 'Product Designer', Icon: Box },
  { label: 'Website Designer', Icon: Laptop },
]

function Star() {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className="size-7 lg:size-8">
      <path d="M16 0c1 10 6 15 16 16-10 1-15 6-16 16-1-10-6-15-16-16C10 15 15 10 16 0Z" fill="currentColor" />
    </svg>
  )
}

/** Tabbing to a link that the sheet covers, or that is held above the view, scrolls back to show it. */
function useFocusInView() {
  const away = useRef(false)
  return {
    // Leaving the window blurs a link that stays the active one. Coming back to it should not move the page.
    onBlur: (event: React.FocusEvent<HTMLElement>) => {
      away.current = document.activeElement === event.target
    },
    onFocus: (event: React.FocusEvent<HTMLElement>) => {
      const returning = away.current
      away.current = false
      const sheet = document.getElementById('about')
      if (returning || !sheet || !event.target.matches(':focus-visible')) return
      const link = event.target.getBoundingClientRect()
      if (link.top >= 72 && link.bottom <= sheet.getBoundingClientRect().top) return
      document.getElementById('home')?.scrollIntoView({ behavior: 'instant', block: 'start' })
      event.target.scrollIntoView({ behavior: 'instant', block: 'nearest' })
    },
  }
}

/** Points of light that travel along the ring and ribbons. Shares the artwork's crop, so it stays on them. */
function PortalLight() {
  const paths = [
    'M318 420C300 180 440 10 680 4s400 170 370 380c-10 70-50 120-100 160',
    'M0 170c140 20 180 150 270 200 60 30 110 10 160-24',
    'M920 352c110 0 160-70 240-120 70-44 150-40 216-26',
  ]
  return (
    <svg
      aria-hidden
      viewBox="0 0 1376 768"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 -z-10 hidden size-full lg:motion-safe:block"
    >
      {paths.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          fill="none"
          stroke="#fff6df"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeDasharray="0.09 0.91"
          className="animate-light opacity-80"
          style={{ animationDelay: `${i * -5}s` }}
        />
      ))}
    </svg>
  )
}
