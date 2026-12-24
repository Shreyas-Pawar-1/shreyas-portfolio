import React from 'react'

import { formatDate, MONTHS, projects } from './projects'
import { Stop } from './Stop'
import { stops } from './stops'
import { TrailLines } from './TrailLines'
import { useTrail } from './useTrail'

/**
 * Study is a thin charcoal line, employment a broad orange one, and they run side by side where they overlapped.
 * On large screens the trail follows the scroll. On small ones, and with reduced motion, it is already drawn.
 */
export function CareerTrail() {
  const { trail, clip, traveller, shape, now } = useTrail()
  const reached = now?.reached ?? Infinity
  const month = now?.months !== undefined && now.months >= FIRST_KNOWN_MONTH ? MONTHS[now.months % 12] : null

  return (
    <div className="mt-14 lg:mt-24 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-10">
      <div>
        <div className="lg:sticky lg:top-[calc(72px+12svh)]">
          <div
            aria-hidden
            className="hidden font-display font-semibold tracking-[-0.03em] lining-nums tabular-nums lg:block"
          >
            {now ? (
              <>
                <p className="text-[136px] leading-[0.8] xl:text-[176px]">{2020 + Math.floor(now.months / 12)}</p>
                <p className="mt-5 h-10 text-[40px] leading-none tracking-normal text-orange-ink italic">{month}</p>
              </>
            ) : (
              <p className="text-[60px] leading-none whitespace-nowrap xl:text-[80px]">2020–2026</p>
            )}
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium lg:mt-8 lg:flex-col">
            <li className="flex items-center gap-2.5">
              <span aria-hidden className="mx-px size-4 rounded-full border-2 border-charcoal bg-white" />
              Education
            </li>
            <li className="flex items-center gap-2.5">
              <span aria-hidden className="mx-px size-4 rounded-full bg-orange" />
              Employment
            </li>
            <li className="flex items-center gap-2.5">
              <span aria-hidden className="mx-[3px] size-3 rotate-45 border-[1.5px] border-charcoal bg-lime" />
              Project
            </li>
          </ul>
        </div>
      </div>

      <ol
        ref={trail}
        className="relative mt-10 pb-24 [--edge:24px] [--lane:48px] [--mark:44px] md:[--lane:120px] lg:mt-0 lg:pb-32 lg:[--edge:32px] lg:[--lane:200px] lg:[--mark:64px]"
      >
        <TrailLines shape={shape} clip={clip} traveller={traveller} />
        {stops.map((stop, i) => (
          <Stop key={stop.name} stop={stop} reached={i < reached}>
            {stop.hasProjects && (
              <>
                <h4
                  className={`mt-9 pl-[calc(var(--edge)+var(--x)*var(--lane)+var(--mark)/2+16px)] font-display text-[25px] leading-none font-semibold transition-opacity duration-300 ease-strong lg:pl-[calc(var(--edge)+var(--x)*var(--lane)+var(--mark)/2+24px)] ${i < reached ? '' : 'opacity-25'}`}
                >
                  Selected Projects
                </h4>
                <ol className="mt-12">
                  {projects.map((project, n) => {
                    const isReached = stops.length + n < reached
                    return (
                      <li
                        key={project.name}
                        style={{ '--x': wander[n], paddingBottom: gapAfter(n) } as React.CSSProperties}
                      >
                        <div className="relative flex min-h-12 items-center">
                          <span
                            aria-hidden
                            data-mark
                            className={`absolute top-1/2 left-[calc(var(--edge)+var(--x)*var(--lane))] size-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border-[1.5px] transition-colors duration-300 ease-strong ${
                              isReached ? 'border-charcoal bg-lime' : 'border-charcoal/30 bg-ivory'
                            }`}
                          />
                          <p
                            data-words
                            className={`pl-[calc(var(--edge)+var(--x)*var(--lane)+26px)] leading-snug transition-[opacity,transform] duration-300 ease-strong md:flex md:items-baseline md:gap-3 ${
                              isReached ? '' : 'translate-x-2 opacity-25'
                            }`}
                          >
                            <span className="block text-[17px] font-medium">{project.name}</span>
                            <time
                              dateTime={project.start}
                              className="block text-[15px] whitespace-nowrap text-charcoal/75 tabular-nums"
                            >
                              {formatDate(project.start)}
                            </time>
                          </p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </>
            )}
          </Stop>
        ))}
      </ol>
    </div>
  )
}

/** Months are only recorded from the internship on, November 2024. Before it, the counter shows years alone. */
const FIRST_KNOWN_MONTH = 58

/** Where each project sits across the lane, so the trail winds. */
const wander = [0.55, 0.3, 0.5, 0.75, 0.3, 0.15, 0.4]

/** More time between two starts leaves more trail between them. */
function gapAfter(n: number) {
  const next = projects[n + 1]
  if (!next) return 0
  const days = (Date.parse(next.start) - Date.parse(projects[n].start)) / 86_400_000
  return Math.round(28 + (days - 17) * 1.1)
}
