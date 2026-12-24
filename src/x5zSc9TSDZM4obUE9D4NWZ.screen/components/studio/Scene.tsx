import React, { useState } from 'react'
import { useMotionValueEvent, type MotionValue } from 'framer-motion'

import { Draw, seg } from './draw'
import type { StoryScene } from './scenes'

/** One headline, one drawing played by scroll, and the AI help that may feed it from below. */
export function Scene({ scene, play }: { scene: StoryScene; play: MotionValue<number> }) {
  const [p, setP] = useState(() => play.get())
  useMotionValueEvent(play, 'change', setP)
  const { Art } = scene
  const dot = scene.dot(p)

  return (
    <li
      data-scene
      className="lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-10 pinned:pointer-events-none pinned:absolute pinned:inset-0 pinned:items-center pinned:opacity-0"
    >
      <h4 className="max-w-[14ch] font-display text-[38px] leading-none font-semibold tracking-[-0.02em] text-balance md:text-[48px] xl:text-[56px] pinned:absolute pinned:top-[calc(20%+48px)] pinned:left-0 pinned:w-[31%]">
        {scene.title}
      </h4>

      <div className="mx-auto mt-6 w-full max-w-[720px] lg:col-start-2 lg:mt-0 pinned:mr-0 pinned:w-[min(100%,calc((100svh-216px)*1.4))] pinned:max-w-none">
        <svg
          data-art
          role="img"
          aria-label={scene.alt}
          viewBox="0 0 560 400"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="block w-full overflow-visible"
        >
          {scene.feeds.map((d) => (
            <Draw key={d} d={d} t={seg(p, 0.04, 0.2)} stroke="var(--color-lime)" strokeWidth="1.5" />
          ))}
          <Art p={p} />
          {/* Pinned, one dot travels across every scene instead. */}
          <circle cx={dot.x} cy={dot.y} r={dot.r} fill="var(--color-orange)" className="pinned:hidden" />
        </svg>

        <ul
          className={
            scene.support.length > 1
              ? 'flex flex-wrap justify-center gap-2 md:grid md:grid-cols-3 md:justify-items-center md:gap-0'
              : 'flex justify-center'
          }
        >
          {scene.support.map((item) => (
            <li
              key={item}
              className="rounded-full border border-lime/60 px-3.5 py-1.5 text-center text-sm font-medium text-lime md:whitespace-nowrap"
              style={{ opacity: seg(p, 0, 0.08) }}
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-2.5 text-center text-sm text-white/75">What AI may support</p>
      </div>
    </li>
  )
}
