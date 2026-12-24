import React, { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

import type { CareerStop } from './stops'

type Props = { stop: CareerStop; reached: boolean; children?: React.ReactNode }

/** One station on the trail. Study is an open ring, employment a solid orange one. */
export function Stop({ stop, reached, children }: Props) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const isWork = stop.kind === 'Employment'
  const Icon = stop.icon

  return (
    <li className={`relative ${stop.space}`} style={{ '--x': stop.x } as React.CSSProperties}>
      <span
        aria-hidden
        data-mark
        className={`absolute top-0 left-[calc(var(--edge)+var(--x)*var(--lane))] flex size-(--mark) -translate-x-1/2 items-center justify-center rounded-full border-2 transition-colors duration-300 ease-strong ${
          !reached
            ? 'border-charcoal/30 bg-ivory text-charcoal/40'
            : isWork
              ? 'border-orange bg-orange text-charcoal'
              : 'border-charcoal bg-white text-charcoal'
        }`}
      >
        <Icon strokeWidth={1.6} className="size-5 lg:size-7" />
      </span>
      <div
        className={`pl-[calc(var(--edge)+var(--x)*var(--lane)+var(--mark)/2+16px)] transition-[opacity,transform] duration-300 ease-strong lg:pl-[calc(var(--edge)+var(--x)*var(--lane)+var(--mark)/2+24px)] ${
          reached ? '' : 'translate-x-3 opacity-25'
        }`}
      >
        <div data-words className="max-w-[460px]">
          <p className="text-[15px] leading-snug font-medium">
            {stop.kind}
            <span className="font-normal text-charcoal/75"> · {stop.dates}</span>
          </p>
          <h3 className="mt-1.5 font-display text-[30px] leading-[1.02] font-semibold md:text-[36px] lg:text-[42px]">
            {stop.name}
          </h3>
          <p className="mt-2.5 text-base leading-snug md:text-[17px]">{stop.detail}</p>
          {stop.points && (
            <>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={id}
                onClick={() => setOpen(!open)}
                className="group mt-4 flex cursor-pointer items-center gap-3 rounded-full pr-4 text-[15px] font-medium whitespace-nowrap"
              >
                <span className="flex size-11 items-center justify-center rounded-full border border-charcoal/40 bg-ivory transition-colors duration-150 ease-strong group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-white">
                  <ChevronDown
                    aria-hidden
                    className={`size-5 transition-transform duration-200 ease-strong ${open ? 'rotate-180' : ''}`}
                  />
                </span>
                <span className="underline decoration-charcoal/30 underline-offset-4 transition-colors duration-150 ease-strong group-hover:decoration-charcoal">
                  {open ? 'Hide' : 'View'} {isWork ? 'role' : 'course'} details
                  <span className="sr-only"> for {stop.name}</span>
                </span>
              </button>
              <ul
                id={id}
                hidden={!open}
                className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-charcoal/80 marker:text-orange"
              >
                {stop.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      {children}
    </li>
  )
}
