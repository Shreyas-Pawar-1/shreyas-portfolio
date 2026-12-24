import React from 'react'

import { ChapterHeading } from '../ChapterHeading'
import { worlds } from './data'
import { useWorldLoading } from './near'

/** The valley at night, with a ring of light into each world: the hero's portal, three times over. */
export function Opening({ onJump }: { onJump: (panel: number) => void }) {
  const loading = useWorldLoading()
  return (
    <div className="grid gap-10 pb-56 lg:grid-cols-12 lg:items-center lg:gap-12 pinned:pb-[24svh]">
      <div className="lg:col-span-5">
        <ChapterHeading name="The Multiverse" dark>
          Three projects, <em>three worlds.</em>
        </ChapterHeading>
        <p className="mt-6 max-w-[42ch] text-base leading-relaxed text-white/85 md:text-[17px]">
          Website projects from my 2026 work at Brain Quest Consultancy and Training. Keep scrolling, or step through a
          portal.
        </p>
      </div>
      <ul className="grid grid-cols-3 gap-4 md:gap-8 lg:col-span-7">
        {worlds.map((world, i) => (
          <li key={world.name} className={drop[i]}>
            <button
              type="button"
              onClick={() => onJump(i + 1)}
              className="group w-full cursor-pointer rounded-2xl text-center text-[15px] leading-tight font-medium md:text-lg"
            >
              <span
                className="block aspect-square overflow-hidden rounded-full border-2 border-ivory bg-[#050b17] p-1 transition-colors duration-150 ease-strong group-hover:border-orange md:p-1.5"
              >
                <img
                  loading={loading}
                  src={world.scene}
                  alt=""
                  className="size-full rounded-full object-cover transition-transform duration-200 ease-strong group-hover:scale-[1.04]"
                  style={{ objectPosition: portalFocus[i] }}
                />
              </span>
              <span className="mt-4 block text-balance [text-shadow:0_0_10px_#050b17,0_0_4px_#050b17]">{world.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const drop = ['lg:translate-y-10', '', 'lg:translate-y-10']
const portalFocus = ['70% 50%', '74% 50%', '74% 50%']
