import React from 'react'

import type { TrailShape } from './useTrail'

type Props = {
  shape: TrailShape | null
  clip: React.RefObject<SVGRectElement>
  traveller: React.RefObject<SVGGElement>
}

/** The route ahead as faint dots, and the part already travelled drawn over it. */
export function TrailLines({ shape, clip, traveller }: Props) {
  return (
    <svg
      aria-hidden
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <clipPath id="trail-travelled">
        <rect ref={clip} x="-50" y="-50" width="4000" height="20000" />
      </clipPath>
      {shape && (
        <>
          <g stroke="var(--color-charcoal)" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="0.1 8">
            <path d={shape.study} />
            <path d={shape.internship} />
            <path d={shape.role} />
          </g>
          <g clipPath="url(#trail-travelled)">
            {/* The rungs tie study and work together for as long as they overlapped. */}
            <path d={shape.rungs} stroke="var(--color-charcoal)" strokeOpacity="0.2" strokeWidth="1.5" />
            <path d={shape.links} stroke="var(--color-charcoal)" strokeWidth="3" strokeDasharray="0.1 9" />
            <path d={shape.study} stroke="var(--color-charcoal)" strokeWidth="2.5" />
            <path d={shape.internship} stroke="var(--color-orange)" strokeWidth="6" />
            <path d={shape.role} stroke="var(--color-orange)" strokeWidth="6" />
            <path d={shape.onward} stroke="var(--color-orange)" strokeWidth="6" strokeDasharray="0.1 14" />
          </g>
        </>
      )}
      <g ref={traveller} opacity="0">
        <circle r="17" fill="var(--color-charcoal)" fillOpacity="0.12" />
        <circle r="8" fill="var(--color-charcoal)" stroke="var(--color-ivory)" strokeWidth="2.5" />
      </g>
    </svg>
  )
}
