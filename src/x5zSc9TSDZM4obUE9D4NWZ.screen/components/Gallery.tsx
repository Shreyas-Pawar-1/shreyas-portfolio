import React, { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import dawn from '../assets/dawn.jpg'
import { ChapterHeading } from './ChapterHeading'
import { ProjectCard } from './gallery/ProjectCard'
import { ProjectDialog } from './gallery/ProjectDialog'
import { kinds, projects, type Kind, type Project } from './gallery/projects'
import { useRow } from './gallery/useRow'

/** Every project as a card in its own colour, sorted by kind of work, above a valley at first light. */
export function Gallery() {
  const [kind, setKind] = useState<Kind | null>(null)
  const [open, setOpen] = useState<Project | null>(null)
  const shown = kind ? projects.filter((project) => project.kind === kind) : projects
  const { row, stops, index, move, onScroll, release } = useRow(kind)

  const onKeyDown = (event: React.KeyboardEvent) => {
    const to = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: stops - 1 }[event.key]
    if (to === undefined) return
    event.preventDefault()
    move(to)
  }

  return (
    <section
      id="gallery"
      aria-label="The Exploration Gallery"
      className="relative isolate scroll-mt-[72px] overflow-x-clip pt-14 pb-[190px] md:pb-[25vw] lg:pt-20 lg:pb-[22vw]"
    >
      <Dawn />
      <div className="lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10 lg:pl-[max(40px,calc((100%-1240px)/2))]">
        <div className="px-5 md:px-10 lg:px-0">
          <ChapterHeading name="The Exploration Gallery">
            Every project, <em>in one place.</em>
          </ChapterHeading>
          <p className="mt-5 text-[17px] leading-relaxed">Pick a kind of work, or open any card.</p>
          <div
            role="group"
            aria-label="Filter projects by kind of work"
            className="mt-5 flex flex-wrap gap-2 lg:flex-col lg:gap-1"
          >
            <Filter label="All projects" count={projects.length} active={!kind} onClick={() => setKind(null)} />
            {kinds.map((name) => (
              <Filter
                key={name}
                label={name}
                count={projects.filter((project) => project.kind === name).length}
                active={kind === name}
                onClick={() => setKind(name)}
              />
            ))}
          </div>
          <p aria-live="polite" className="sr-only">
            Showing {shown.length} projects
          </p>
        </div>

        <div role="region" aria-label="Projects" onKeyDown={onKeyDown} className="mt-6 min-w-0 lg:mt-0">
          <ul
            ref={row}
            onScroll={onScroll}
            onPointerDown={release}
            onWheel={release}
            className="relative flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overscroll-x-contain px-5 py-2 [scrollbar-width:none] md:scroll-px-10 md:gap-6 md:px-10 lg:scroll-px-1 lg:pr-10 lg:pl-1"
          >
            {shown.map((project) => (
              <li
                key={`${kind}-${project.name}`}
                // On phones, wrapped tags can make the websites' cards taller. A card without tags keeps its own height.
                className={`flex w-[88%] shrink-0 snap-start transition-opacity duration-200 ease-strong md:w-[540px] starting:opacity-0 ${
                  project.tags ? '' : 'min-[340px]:max-md:self-start'
                }`}
              >
                <ProjectCard project={project} number={projects.indexOf(project) + 1} onOpen={() => setOpen(project)} />
              </li>
            ))}
          </ul>

          <div
            className={`mt-4 flex flex-wrap items-center justify-center gap-3 px-5 sm:flex-nowrap md:px-10 lg:max-w-[560px] lg:px-1 ${stops > 1 ? '' : 'invisible'}`}
          >
            <Arrow label="Previous project" disabled={index === 0} onClick={() => move(index - 1)}>
              <ArrowLeft aria-hidden className="size-5" />
            </Arrow>
            <div role="group" aria-label="Jump along the projects" className="order-first flex min-w-0 flex-1 basis-full justify-center sm:order-none sm:basis-0">
              {Array.from({ length: stops }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to ${shown[i]?.name ?? 'project'}`}
                  aria-current={i === index}
                  onClick={() => move(i)}
                  className="group flex h-11 max-w-11 flex-1 cursor-pointer items-center px-[3px]"
                >
                  <span
                    className={`h-1 w-full rounded-full transition-colors duration-150 ease-strong ${
                      i === index ? 'bg-orange' : 'bg-charcoal/25 group-hover:bg-charcoal/60'
                    }`}
                  />
                </button>
              ))}
            </div>
            <Arrow label="Next project" disabled={index >= stops - 1} onClick={() => move(index + 1)}>
              <ArrowRight aria-hidden className="size-5" />
            </Arrow>
          </div>
        </div>
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  )
}

type FilterProps = { label: string; count: number; active: boolean; onClick: () => void }

function Filter({ label, count, active, onClick }: FilterProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex h-11 cursor-pointer items-center justify-between gap-3 rounded-full border px-4 text-[15px] font-medium whitespace-nowrap transition-colors duration-150 ease-strong lg:h-12 lg:px-5 lg:text-base ${
        active ? 'border-charcoal bg-charcoal text-white' : 'border-line bg-white hover:border-charcoal'
      }`}
    >
      {label}
      <span className={`tabular-nums ${active ? 'text-lime' : 'text-charcoal/70'}`}>{count}</span>
    </button>
  )
}

function Arrow({ label, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-charcoal bg-white transition-colors duration-150 ease-strong hover:bg-charcoal hover:text-white disabled:pointer-events-none disabled:opacity-40"
      {...rest}
    />
  )
}

/** The traveller at first light. Its sky and its mist both dissolve into the page's ivory. */
function Dawn() {
  const fade = 'linear-gradient(to bottom, transparent, #000 42%, #000 76%, transparent 99%)'
  return (
    <img
      aria-hidden
      alt=""
      loading="lazy"
      decoding="async"
      width={1584}
      height={672}
      src={dawn}
      className="pointer-events-none absolute bottom-0 left-0 -z-10 h-auto w-[700px] max-w-none md:w-full"
      style={{ maskImage: fade }}
    />
  )
}
