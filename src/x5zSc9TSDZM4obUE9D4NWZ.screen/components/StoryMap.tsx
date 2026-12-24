import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Layers, Target, Zap } from 'lucide-react'

export function StoryMap() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const stop = stops[active]
  const last = active === stops.length - 1

  return (
    <article className="overflow-hidden rounded-[24px] border border-line bg-white xl:grid xl:grid-cols-[5fr_7fr]">
      <div className="flex flex-col p-6 md:p-10 xl:p-12">
        <p className="text-[15px] font-medium">A real design story</p>
        <h3 className="mt-3 font-display text-[40px] leading-[0.98] font-semibold tracking-[-0.02em] md:text-[50px]">
          The Valet Away <em className="text-orange-ink">map experience.</em>
        </h3>
        <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-charcoal/80 md:text-[17px]">
          Rather than forcing a conventional map into the website, I gradually created a custom, map-like experience
          around what visitors actually needed to see. Follow the pins to see how it came together.
        </p>
        <ul className="mt-8 grid gap-x-8 md:grid-cols-3 xl:mt-auto xl:grid-cols-1 xl:pt-8">
          {facts.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-3.5 border-t border-line py-3.5 text-[15px] font-medium">
              <Icon aria-hidden strokeWidth={1.5} className="size-6 shrink-0 text-orange-ink" />
              {label}
            </li>
          ))}
        </ul>
      </div>

      {/* Valet Away's own green, teal and gold, kept inside its map. */}
      <div className="flex flex-col justify-center bg-[#e4f2ee] py-4 text-[#123c37]">
        <div className="relative">
          <div className="relative aspect-[700/470]">
            <svg aria-hidden viewBox="0 0 700 470" className="absolute inset-0 size-full" fill="none" strokeLinecap="round">
              <path d={land} stroke="#79b8ac" strokeWidth="6.5" />
              <path d={route} stroke="#1d6f64" strokeWidth="2" strokeDasharray="2 8" />
            </svg>
            {stops.map((item, i) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Pin ${i + 1}: ${item.title}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                className="group absolute flex size-11 -translate-x-1/2 -translate-y-full cursor-pointer items-end justify-center rounded-full"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 32 40"
                  className={`h-10 w-8 origin-bottom transition-transform duration-150 ease-strong ${
                    i === active ? 'scale-110' : 'scale-90 group-hover:scale-100'
                  }`}
                >
                  <path
                    d="M16 39C8 28 2 23 2 15a14 14 0 0 1 28 0c0 8-6 13-14 24Z"
                    fill={i === active ? '#e0ad3f' : '#17645a'}
                    stroke="#fff"
                    strokeWidth="2"
                  />
                  <circle cx="16" cy="15" r="5" fill={i === active ? '#123c37' : '#fff'} />
                </svg>
              </button>
            ))}
          </div>

          <motion.div
            layout="position"
            layoutDependency={active}
            transition={{ duration: reduced ? 0 : 0.28, ease: [0.77, 0, 0.175, 1] }}
            style={{ '--l': stop.left, '--t': stop.top, '--b': stop.bottom } as React.CSSProperties}
            className="min-h-[164px] px-4 md:absolute md:top-(--t) md:bottom-(--b) md:left-(--l) md:min-h-0 md:w-[250px] md:px-0"
          >
            <div className="relative rounded-2xl bg-white p-4 text-charcoal shadow-[0_10px_28px_rgb(18_60_55/0.18)]">
              <div aria-live="polite">
                <p className="flex min-h-9 items-center pr-12 text-base font-semibold">{stop.title}</p>
                <p className="mt-2 text-[15px] leading-normal text-charcoal/80">{stop.text}</p>
              </div>
              <button
                type="button"
                aria-label={last ? 'Back to the first pin' : `Next pin: ${stops[active + 1].title}`}
                onClick={() => setActive(last ? 0 : active + 1)}
                className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full border border-line transition-colors duration-150 ease-strong hover:bg-charcoal hover:text-white"
              >
                <ArrowRight aria-hidden className={`size-4 ${last ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </motion.div>
        </div>
        <p className="mt-3 px-4 text-[13px] md:px-6">
          Illustrated map. The pins mark steps in the story, not real locations.
        </p>
      </div>
    </article>
  )
}

const facts = [
  { label: 'Focused on real needs', Icon: Target },
  { label: 'Built using Wix Studio Interactions', Icon: Zap },
  { label: 'A custom, focused map experience', Icon: Layers },
]

/** `x` and `y` are where the pin's tip lands; the rest places its popover clear of the other pins. */
const stops = [
  {
    title: 'The problem',
    text: "The default map options didn't fit the website's visual language or browsing flow.",
    x: 20,
    y: 36,
    left: '6%',
    top: '39%',
    bottom: 'auto',
  },
  {
    title: 'The need',
    text: 'Show selected locations and the areas where services are available.',
    x: 46,
    y: 78,
    left: '27%',
    top: 'auto',
    bottom: '34%',
  },
  {
    title: 'The approach',
    text: 'I explored Wix Studio Interactions and built the component up step by step.',
    x: 69,
    y: 27,
    left: '51%',
    top: '30%',
    bottom: 'auto',
  },
  {
    title: 'The result',
    text: 'A focused component that shows what visitors need, without extra map functions.',
    x: 86,
    y: 74,
    left: '60%',
    top: 'auto',
    bottom: '38%',
  },
]

const route = 'M140 169C180 300 250 380 322 367S420 170 483 127s170 90 119 221'

/** An imagined territory, drawn as one path of dots. */
const land = dots([
  [48, 118], [120, 62], [214, 76], [292, 52], [388, 70], [470, 40], [566, 58], [640, 104], [658, 186],
  [628, 246], [662, 318], [622, 392], [540, 376], [468, 420], [372, 404], [300, 436], [214, 398], [168, 330],
  [92, 306], [58, 224],
])

function dots(shape: number[][]) {
  let path = ''
  for (let y = 30; y < 450; y += 14) {
    for (let x = 30; x < 680; x += 14) {
      let inside = false
      for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) {
        const [xi, yi] = shape[i]
        const [xj, yj] = shape[j]
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
      }
      if (inside) path += `M${x} ${y}h.01`
    }
  }
  return path
}
