import React from 'react'

import { Scene } from './Scene'
import { StoryNav } from './StoryNav'
import { scenes } from './scenes'
import { landingAt, STORY_HEIGHT_SVH, useHumanStory } from './useHumanStory'

/**
 * Six things that stay human-led, played one at a time as the page scrolls.
 * One orange dot, the human judgment, acts in every scene and ends as the closing line's full stop.
 */
export function HumanStory() {
  const { root, stage, active, play, jump } = useHumanStory()

  return (
    <div
      ref={root}
      className="relative mt-20 lg:mt-28 pinned:mt-6 pinned:h-(--story-h)"
      style={{ '--story-h': `calc(${STORY_HEIGHT_SVH}svh - 72px)` } as React.CSSProperties}
    >
      {scenes.map((scene, i) => (
        <span
          key={scene.name}
          aria-hidden
          data-landing={i}
          className="pointer-events-none absolute left-0 hidden size-px scroll-mt-[72px] pinned:block"
          style={{ top: `${landingAt(i)}svh` }}
        />
      ))}

      <div ref={stage} className="pinned:sticky pinned:top-[72px] pinned:h-[calc(100svh-72px)] pinned:overflow-clip">
        <div className="relative mx-auto max-w-[1240px] pinned:h-full">
          <h3
            data-label
            className="flex items-center gap-2.5 text-base font-semibold pinned:absolute pinned:top-[20%] pinned:left-0"
          >
            <span aria-hidden className="size-3 rounded-full bg-orange" />
            What stays human-led
          </h3>

          <ol className="mt-10 space-y-24 pinned:mt-0 pinned:space-y-0">
            {scenes.map((scene, i) => (
              <Scene key={scene.name} scene={scene} play={play[i]} />
            ))}
          </ol>

          <StoryNav active={active} onJump={jump} />

          <p
            data-payoff
            className="mt-24 font-display text-[44px] leading-[1.02] font-semibold tracking-[-0.02em] md:text-[72px] pinned:pointer-events-none pinned:absolute pinned:inset-0 pinned:mt-0 pinned:flex pinned:flex-col pinned:items-center pinned:justify-center pinned:pb-14 pinned:text-[clamp(60px,7vw,100px)] pinned:opacity-0"
          >
            <span data-phrase className="block">Design first. </span>
            <span data-phrase className="block">AI with intention. </span>
            <span data-phrase className="block">
              Human judgment <span className="whitespace-nowrap">
                throughout<span className="sr-only">.</span>
                <span
                  aria-hidden
                  data-full-stop
                  className="ml-[0.06em] inline-block size-[0.17em] rounded-full bg-orange pinned:opacity-0"
                />
              </span>
            </span>
          </p>
        </div>

        <span
          aria-hidden
          data-judgment
          className="pointer-events-none absolute top-0 left-0 hidden size-5 rounded-full bg-orange will-change-transform pinned:block"
        />
      </div>
    </div>
  )
}
