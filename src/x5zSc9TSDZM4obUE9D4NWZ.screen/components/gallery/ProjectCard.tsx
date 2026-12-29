import React from 'react'
import { ArrowUpRight } from 'lucide-react'

import { ProjectTags } from '../ProjectTags'
import { CaseStudyNote } from './CaseStudyNote'
import { Cover } from './Cover'
import type { Project } from './projects'

/**
 * One project on its own colour. The whole card opens it. The picture and the line under it sit on the card's foot, so
 * they line up along the row, and any spare height falls above the picture.
 */
export function ProjectCard({ project, number, onOpen }: { project: Project; number: number; onOpen: () => void }) {
  const { name, kind, type, tags, url } = project
  return (
    <article
      style={paint(project)}
      className="group relative flex w-full flex-col overflow-hidden rounded-[24px] bg-(--card) text-(--ink) has-[button:focus-visible]:outline-3 has-[button:focus-visible]:outline-offset-2 has-[button:focus-visible]:outline-orange-ink"
    >
      <div className="px-5 pt-5 md:px-7 md:pt-7">
        <div className="flex items-center justify-between gap-4 text-sm font-medium">
          <p className="rounded-full border border-current px-3 py-1.5 leading-none whitespace-nowrap">{kind}</p>
          <p aria-hidden className="text-base tabular-nums">
            {String(number).padStart(2, '0')}
          </p>
        </div>
        <h3 className="mt-5 font-display text-[clamp(1.35rem,7vw,2rem)] leading-none font-semibold whitespace-nowrap md:text-[48px]">
          {name}
        </h3>
        <p className="mt-2.5 text-base leading-6">{type}</p>
        {tags && <ProjectTags tags={tags} className="mt-4" />}
        <div className="mt-5 flex flex-wrap items-center gap-x-2.5 md:mt-6 md:gap-x-6">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={onOpen}
            className="inline-flex h-11 cursor-pointer items-center rounded-full border border-current px-3.5 text-sm font-semibold md:px-4 md:text-[15px] whitespace-nowrap transition-colors duration-150 ease-strong outline-none group-hover:border-(--ink) group-hover:bg-(--ink) group-hover:text-(--card) after:absolute after:inset-0"
          >
            View project
            <span className="sr-only">: {name}</span>
          </button>
          {/* Above the button's reach, so the rest of the card still opens the details. */}
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-flex h-11 items-center gap-1 text-sm font-semibold whitespace-nowrap underline md:text-[15px] underline-offset-[5px] transition-opacity duration-150 ease-strong hover:opacity-80 focus-visible:outline-current"
            >
              Visit live site
              <span className="sr-only">: {name} (opens in a new tab)</span>
              <ArrowUpRight aria-hidden className="size-3.5 md:size-4" />
            </a>
          )}
        </div>
      </div>
      <Visual flush project={project} className={`mt-5 flex-1 md:mt-6 ${tags ? '' : 'min-h-[170px] md:min-h-[283px]'}`} />
      <CaseStudyNote live className="mt-4 px-5 pb-5 text-sm leading-5 md:mt-5 md:px-7 md:pb-7" />
    </article>
  )
}

/**
 * The real picture, whole, when there is one. An upright one stands tall beside the text above it. Without a
 * picture, the project's drawn cover runs to the edges. `flush` drops the space under a wide picture, for when
 * something follows it.
 */
export function Visual({ project, flush = false, className = '' }: { project: Project; flush?: boolean; className?: string }) {
  const { image, cover, pages } = project
  if (image && isTall(project)) {
    return (
      <div className={`relative ${className}`}>
        {pages?.slice(0, 2).map((page, i) => (
          <img
            key={page.src}
            {...page}
            alt=""
            sizes="180px"
            loading="lazy"
            decoding="async"
            className={`absolute bottom-2 left-1/2 h-[88%] max-h-[167px] w-auto max-w-none rounded-md shadow-[0_6px_16px_rgb(0_0_0/0.22)] md:left-auto md:max-h-none md:translate-x-0 ${fan[i]}`}
          />
        ))}
        <img
          {...image}
          sizes="320px"
          loading="lazy"
          decoding="async"
          className="absolute bottom-0 left-1/2 h-full max-h-[190px] w-auto max-w-none -translate-x-1/2 rounded-md shadow-[0_12px_28px_rgb(0_0_0/0.28)] md:right-7 md:left-auto md:h-[340px] md:max-h-none md:translate-x-0"
        />
      </div>
    )
  }
  if (image) {
    return (
      <div className={`flex items-end px-5 md:px-7 ${flush ? '' : 'pb-5 md:pb-7'} ${className}`}>
        <img {...image} sizes="(min-width: 768px) 664px, 88vw" loading="lazy" decoding="async" className="h-auto w-full rounded-xl shadow-[0_12px_28px_rgb(0_0_0/0.28)]" />
      </div>
    )
  }
  return <div className={`relative ${className}`}>{cover && <Cover name={cover} />}</div>
}

/** Where the inside pages rest behind the cover: one each side on phones, both to its left with more room. */
const fan = [
  'translate-x-[calc(-50%+50px)] rotate-9 md:right-[282px] md:bottom-[17px] md:h-[236px] md:-rotate-14',
  '-translate-x-[calc(50%+50px)] -rotate-9 md:right-[202px] md:bottom-2.5 md:h-[250px] md:-rotate-7',
]

const isTall = ({ image }: Project) => Boolean(image && image.height > image.width)

export function paint({ colours }: Project) {
  return {
    '--card': colours.card,
    '--ink': colours.ink,
    '--a': colours.a,
    '--b': colours.b,
  } as React.CSSProperties
}
