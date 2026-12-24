import React from 'react'

/** Three hills in faint contour lines, bleeding off the sides of the page. Every hill closes inside the section. */
export function Terrain() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-x-clip text-line">
      <Hill seed={1.3} className="top-[13%] -right-[260px] w-[620px] lg:-right-[220px] lg:w-[860px]" />
      <Hill seed={4.1} className="top-[40%] -left-[340px] hidden w-[900px] lg:block" />
      <Hill seed={2.6} className="top-[56%] -right-[300px] w-[620px] lg:-right-[260px] lg:w-[1040px]" />
    </div>
  )
}

function Hill({ seed, className }: { seed: number; className: string }) {
  return (
    <svg viewBox="-520 -400 1040 800" fill="none" stroke="currentColor" className={`absolute h-auto ${className}`}>
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={ring((i + 1) / 9, seed)} strokeWidth="1.25" strokeOpacity="0.75" />
      ))}
    </svg>
  )
}

/** One contour: an uneven loop whose bumps shift a little with height, as they do on a map. */
function ring(size: number, seed: number) {
  const points = Array.from({ length: 90 }, (_, i) => {
    const a = (i / 90) * Math.PI * 2
    const r =
      size *
      (1 +
        0.1 * Math.sin(2 * a + seed + size) +
        0.07 * Math.sin(3 * a - seed * 2) +
        0.03 * Math.sin(5 * a + seed + size * 2))
    return `${(Math.cos(a) * r * 420 + (1 - size) * 60).toFixed(1)} ${(Math.sin(a) * r * 320 - (1 - size) * 40).toFixed(1)}`
  })
  return `M${points.join('L')}Z`
}
