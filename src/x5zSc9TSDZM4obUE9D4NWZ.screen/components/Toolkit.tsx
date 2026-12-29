import React, { useState } from 'react'

import { ChapterHeading } from './ChapterHeading'
import { StageDrawing } from './toolkit/StageDrawing'
import { ToolTile } from './toolkit/ToolTile'
import { ai, stages } from './toolkit/tools'

/** One route through three stages, with the tools for each beneath it and AI feeding all three. */
export function Toolkit() {
  const [active, setActive] = useState<string | null>(null)
  const clear = () => setActive(null)

  return (
    <section id="toolkit" aria-label="The Architect's Toolkit" className="scroll-mt-[72px] px-5 pt-16 pb-14 md:px-10 lg:pt-28 lg:pb-20">
      <div className="mx-auto max-w-[1240px]">
        <ChapterHeading name="The Architect's Toolkit">
          What I use, <em>and what for.</em>
        </ChapterHeading>

        <ol className="mt-10 grid gap-14 lg:-mx-4 lg:mt-14 lg:grid-cols-3 lg:gap-0">
          {stages.map((stage) => (
            <li key={stage.name} className="md:grid md:grid-cols-2 md:items-center md:gap-8 lg:block">
              <StageDrawing name={stage.drawing} className="w-full" />
              <div className="mt-4 md:mt-0 lg:mt-6 lg:px-4">
                <h3 className="font-display text-[40px] leading-none font-semibold lg:text-[48px]">{stage.name}</h3>
                <Caption tools={stage.tools} active={active} fallback={stage.skills} />
                <ul onMouseLeave={clear} className="mt-4 grid grid-cols-3 gap-x-2 gap-y-4">
                  {stage.tools.map((tool) => (
                    <li key={tool.name}>
                      <ToolTile tool={tool} active={active === tool.name} onShow={() => setActive(tool.name)} onHide={clear} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="relative mt-16 rounded-[24px] bg-lime [&_:focus-visible]:outline-charcoal px-3 py-7 min-[380px]:px-4 md:px-8 lg:mt-20 lg:grid lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-8 lg:py-8">
          <div aria-hidden className="absolute inset-x-0 bottom-full -mx-4 hidden grid-cols-3 lg:grid">
            {stages.map((stage) => (
              <svg key={stage.name} viewBox="0 0 44 22" className="mx-auto -mb-px w-11 fill-lime">
                <path d="M0 22 22 0l22 22Z" />
              </svg>
            ))}
          </div>
          <div>
            <h3 className="font-display text-[40px] leading-none font-semibold lg:text-[48px]">AI</h3>
            <Caption tools={ai.tools} active={active} fallback={ai.skills} />
          </div>
          <ul onMouseLeave={clear} className="mt-4 grid grid-cols-3 gap-x-2 gap-y-4 md:grid-cols-5 md:gap-x-3 lg:mt-0">
            {ai.tools.map((tool) => (
              <li key={tool.name}>
                <ToolTile tool={tool} active={active === tool.name} onShow={() => setActive(tool.name)} onHide={clear} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

type CaptionProps = { tools: { name: string; use: string }[]; active: string | null; fallback: string }

/** The stage's skills, until one of its tools is pointed at. Holds two lines so nothing shifts. */
function Caption({ tools, active, fallback }: CaptionProps) {
  const tool = tools.find(({ name }) => name === active)
  return (
    <p className="mt-3 min-h-[48px] text-base leading-6">
      {tool ? (
        <>
          <span className="font-semibold">{tool.name}:</span> {tool.use}
        </>
      ) : (
        fallback
      )}
    </p>
  )
}
