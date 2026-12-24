import React, { useId, useState } from 'react'

/** DeepSea AI: drag, and loose pages settle into one navigation hierarchy. */
export function HierarchySlider() {
  const [value, setValue] = useState(0)
  const id = useId()
  const t = value / 100
  const at = nodes.map(({ from, to }) => [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t])

  return (
    <div className="grid gap-4 rounded-xl bg-(--surface)/90 px-5 py-3 md:grid-cols-[180px_minmax(0,1fr)] md:items-center md:gap-7">
      <div>
        <label htmlFor={id} className="block text-[15px] leading-snug font-semibold">
          Drag to structure the content
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          aria-valuetext={value < 34 ? 'Loose content' : value > 66 ? 'Clear hierarchy' : 'Taking shape'}
          className="block h-9 w-full cursor-grab accent-(--action) active:cursor-grabbing"
        />
        <p aria-hidden className="flex justify-between text-[13px] text-white/85">
          <span>Loose content</span>
          <span>Clear hierarchy</span>
        </p>
      </div>

      <div aria-hidden className="relative h-[112px]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
          <g stroke="var(--accent)" strokeWidth="1.5" strokeOpacity={0.25 + 0.75 * t}>
            {nodes.map(({ parent }, i) =>
              parent === undefined ? null : (
                <path
                  key={i}
                  d={`M${at[parent][0]} ${at[parent][1]}L${at[i][0]} ${at[i][1]}`}
                  vectorEffect="non-scaling-stroke"
                />
              )
            )}
          </g>
        </svg>
        {nodes.map(({ label, tilt }, i) => (
          <span
            key={i}
            className={`absolute flex items-center justify-center rounded-md border border-(--accent) bg-(--surface) text-xs font-medium whitespace-nowrap ${
              label ? 'h-7 px-2.5' : 'h-5 w-8 px-1.5'
            }`}
            style={{
              left: `${at[i][0]}%`,
              top: `${at[i][1]}%`,
              transform: `translate(-50%, -50%) rotate(${tilt * (1 - t)}deg)`,
            }}
          >
            {label ?? <span className="h-0.5 w-full rounded-full bg-white/80" />}
          </span>
        ))}
      </div>
    </div>
  )
}

type Node = { label?: string; parent?: number; from: number[]; to: number[]; tilt: number }

/** Labels are the site's own navigation. Positions are percentages: scattered, then in order. */
const nodes: Node[] = [
  { label: 'Home', from: [62, 80], to: [50, 13], tilt: -8 },
  { label: 'Solutions', parent: 0, from: [80, 20], to: [17, 51], tilt: 7 },
  { label: 'Insights', parent: 0, from: [22, 72], to: [50, 51], tilt: -6 },
  { label: 'Who we are', parent: 0, from: [44, 22], to: [83, 51], tilt: 9 },
  { parent: 1, from: [92, 76], to: [10, 90], tilt: 14 },
  { parent: 1, from: [6, 44], to: [24, 90], tilt: -12 },
  { parent: 2, from: [66, 42], to: [43, 90], tilt: 10 },
  { parent: 2, from: [16, 16], to: [57, 90], tilt: -9 },
  { parent: 3, from: [42, 88], to: [76, 90], tilt: 12 },
  { parent: 3, from: [94, 44], to: [90, 90], tilt: -14 },
]
