import React from 'react'
import { ArrowUpRight } from 'lucide-react'

import { ProjectDetails } from './ProjectDetails'
import type { World } from './data'
import { useWorldLoading } from './near'

type Props = { world: World; side: 'left' | 'right'; children: React.ReactNode }

/** One project. The facts keep the same order in every world; `children` is the world's own interaction. */
export function ProjectWorld({ world, side, children }: Props) {
  const { name, screenshot, category, overview, chips, challenge, url } = world
  const loading = useWorldLoading()
  return (
    <article
      className={`grid gap-8 lg:items-center lg:gap-10 xl:gap-12 [@media(min-width:1024px)_and_(max-height:679px)]:grid-cols-2 ${
        side === 'left' ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
      }`}
    >
      <div className={side === 'left' ? 'lg:order-2' : ''}>
        <h3 className="text-[32px] leading-[1.05] font-bold tracking-[-0.025em] [font-family:var(--brand)] md:text-[40px] lg:text-[34px] xl:text-[42px]">
          {name} <span className="whitespace-nowrap text-(--accent)">2026</span>
        </h3>
        <p className="mt-3 text-[15px] leading-normal font-semibold">{category}</p>
        <p className="text-[15px] leading-normal text-white/85">Project at Brain Quest Consultancy and Training</p>
        <p className="mt-4 max-w-[52ch] text-base leading-relaxed">{overview}</p>
        <ul aria-label="My contributions" className="mt-4 flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <li
              key={chip}
              className="rounded-md border border-(--accent)/60 bg-(--surface)/70 px-2.5 py-1 text-[13px] whitespace-nowrap"
            >
              {chip}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed">
          <span className="block font-semibold text-(--accent)">The challenge</span>
          {challenge}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ProjectDetails world={world} />
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-1.5 text-[15px] font-semibold whitespace-nowrap underline decoration-(--accent) decoration-2 underline-offset-[6px] transition-colors duration-150 ease-strong hover:text-(--accent)"
            >
              Visit site
              <span className="sr-only">: {name}</span>
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          )}
        </div>
      </div>

      <div className="grid gap-4">
        <img
          loading={loading}
          sizes="(min-width: 1500px) 820px, (min-width: 1024px) 56vw, 92vw"
          srcSet={screenshot.srcSet}
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          decoding="async"
          className="h-auto w-full shadow-[0_24px_60px_rgb(0_0_0/0.45)] outline outline-white/20"
        />
        {children}
      </div>
    </article>
  )
}
