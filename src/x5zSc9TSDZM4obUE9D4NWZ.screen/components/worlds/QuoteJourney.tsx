import React, { useEffect, useRef, useState } from 'react'
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion'

/** Valet Away: pick a step and the truck drives to it, from browsing services to a quote. */
export function QuoteJourney() {
  const [active, setActive] = useState(0)

  return (
    <div className="rounded-xl bg-(--surface)/90 px-5 pt-1 pb-3">
      <Road to={(active + 0.5) / steps.length} />
      <div role="group" aria-label="Follow the service journey" className="-mt-1 grid grid-cols-3 gap-2">
        {steps.map((step, i) => (
          <button
            key={step.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-9 cursor-pointer rounded-md border px-1.5 py-1.5 text-[13px] leading-tight font-semibold transition-colors duration-150 ease-strong md:text-[15px] ${
              i === active
                ? 'border-(--accent) bg-(--accent) text-(--ink)'
                : 'border-white/35 hover:border-(--accent) hover:text-(--accent)'
            }`}
          >
            {step.name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-2 min-h-[60px] text-sm leading-snug md:min-h-10">
        {steps[active].text}
      </p>
    </div>
  )
}

const steps = [
  { name: 'Browse services', text: 'Service categories redesigned into layouts that are easier to scan and understand.' },
  {
    name: 'See locations',
    text: 'A custom map-like component presents selected locations and franchise service availability.',
  },
  { name: 'Request a quote', text: 'The design direction: less friction between browsing services and asking for a quote.' },
]

/** The road is a sine curve, so a point on it can be worked out without measuring. */
function onRoad(t: number) {
  return { x: t * 700, y: 30 + Math.sin(t * Math.PI * 4) * 9 }
}

function roadPath(to: number) {
  const count = Math.max(1, Math.round(to * 80))
  let path = ''
  for (let i = 0; i <= count; i++) {
    const { x, y } = onRoad((to * i) / count)
    path += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return path
}

const wholeRoad = roadPath(1)

function Road({ to }: { to: number }) {
  const reduced = useReducedMotion()
  const position = useMotionValue(to)
  const route = useRef<SVGPathElement>(null)
  const truck = useRef<SVGGElement>(null)

  const draw = (t: number) => {
    const here = onRoad(t)
    const ahead = onRoad(t + 0.005)
    const angle = (Math.atan2(ahead.y - here.y, ahead.x - here.x) * 180) / Math.PI
    route.current?.setAttribute('d', roadPath(t))
    truck.current?.setAttribute('transform', `translate(${here.x} ${here.y}) rotate(${angle})`)
  }
  useMotionValueEvent(position, 'change', draw)

  useEffect(() => {
    draw(position.get())
    const drive = animate(position, to, { duration: reduced ? 0 : 0.3, ease: [0.77, 0, 0.175, 1] })
    return () => drive.stop()
  }, [to, reduced, position])

  return (
    <svg aria-hidden viewBox="0 0 700 56" fill="none" className="w-full">
      <path d={wholeRoad} stroke="#2b5a4f" strokeWidth="14" strokeLinecap="round" />
      <path ref={route} stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
      <g ref={truck}>
        <rect x="-20" y="-10" width="27" height="20" rx="2" fill="#fff" />
        <rect x="8" y="-8" width="12" height="16" rx="3" fill="#fff" />
        <rect x="12" y="-6" width="4" height="12" rx="1" fill="#0b3029" />
      </g>
    </svg>
  )
}
