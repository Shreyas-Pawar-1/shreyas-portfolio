import React from 'react'

import { scenes } from './scenes'

/** The six scenes as small marks on one line. Each jumps to its scene. */
export function StoryNav({ active, onJump }: { active: number; onJump: (scene: number) => void }) {
  return (
    <nav aria-label="Human-led story" className="absolute bottom-7 -left-2.5 z-10 hidden pinned:block">
      <ol className="flex">
        {scenes.map((scene, i) => (
          <li key={scene.name} className="relative">
            <button
              type="button"
              aria-label={scene.title}
              aria-current={active === i ? 'step' : undefined}
              title={scene.name}
              onClick={() => onJump(i)}
              className={`flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors duration-150 ease-strong ${
                active === i ? 'text-orange' : i < active ? 'text-white hover:text-orange' : 'text-white/60 hover:text-white'
              }`}
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-6">
                <path d={scene.mark} />
              </svg>
            </button>
            <span
              aria-hidden
              className={`absolute inset-x-2.5 -bottom-1 h-0.5 rounded-full transition-colors duration-150 ease-strong ${
                i <= active ? 'bg-orange' : 'bg-white/25'
              }`}
            />
          </li>
        ))}
      </ol>
    </nav>
  )
}
