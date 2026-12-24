import React from 'react'

import { worlds } from './data'

/** How far through the worlds you are. Each name jumps to its world. */
export function WorldsNav({ active, onJump }: { active: number; onJump: (panel: number) => void }) {
  return (
    <nav aria-label="Project worlds" className="absolute inset-x-0 top-3 z-10 hidden justify-center gap-3 pinned:flex">
      {worlds.map((world, i) => (
        <button
          key={world.name}
          type="button"
          aria-current={active === i + 1 ? 'step' : undefined}
          onClick={() => onJump(i + 1)}
          className={`flex h-11 w-40 cursor-pointer flex-col justify-center gap-2 text-sm font-medium transition-colors duration-150 ease-strong hover:text-white ${
            active === i + 1 ? 'text-white' : 'text-white/75'
          }`}
        >
          {world.name}
          <span className="block h-[3px] w-full overflow-hidden rounded-full bg-white/25">
            <span
              className="block h-full origin-left rounded-full bg-orange"
              style={{ transform: `scaleX(clamp(0, var(--s, 0) - ${i}, 1))` }}
            />
          </span>
        </button>
      ))}
    </nav>
  )
}
