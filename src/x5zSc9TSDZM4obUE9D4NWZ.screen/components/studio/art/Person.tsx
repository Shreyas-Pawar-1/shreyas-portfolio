import React from 'react'

import { CHARCOAL, Draw, IVORY, label, LIME, mix, seg, through, type Dot } from '../draw'

/** An outline becomes a person as the context around them arrives. */
export function Person({ p }: { p: number }) {
  const filled = seg(p, 0.2, 0.82)
  return (
    <>
      <clipPath id="person-fill">
        <rect x="190" y={mix(344, 80, filled)} width="180" height="270" />
      </clipPath>
      <ellipse cx="280" cy="206" rx="216" ry="150" stroke="#fff" strokeOpacity="0.2" strokeDasharray="2 9" />

      {signals.map(({ x, y, from, at, name, link, icon }) => {
        const t = seg(p, at, at + 0.2)
        return (
          <g key={name}>
            <Draw d={link} t={seg(p, at + 0.16, at + 0.3)} stroke="#fff" strokeOpacity="0.6" strokeWidth="1.5" />
            <g transform={`translate(${mix(from[0], x, t)} ${mix(from[1], y, t)})`} opacity={mix(0.25, 1, t)}>
              <path d={icon} stroke={IVORY} strokeWidth="2.5" />
              <text y="52" textAnchor="middle" fill="#fff" className={label} opacity={seg(p, at + 0.12, at + 0.24)}>
                {name}
              </text>
            </g>
          </g>
        )
      })}

      <g stroke={IVORY} strokeDasharray="5 7" opacity={1 - seg(p, 0.7, 0.85)}>
        <path d={body} />
        <circle cx="280" cy="126" r="36" />
      </g>
      <g clipPath="url(#person-fill)">
        <path d={body} fill={IVORY} />
        <circle cx="280" cy="126" r="36" fill={IVORY} />
        <path d="M242 130C236 96 256 80 284 82c30 0 42 22 34 50-4-16-12-22-20-26-16 10-36 10-48 8-4 4-6 10-8 16Z" fill="var(--color-muted)" />
        <path d="M250 344v-58M310 344v-34" stroke={CHARCOAL} strokeOpacity="0.45" />
      </g>
      <g opacity={seg(p, 0.76, 0.88)}>
        <path d="M270 128v3M292 128v3M273 143c5 5 12 5 17 0" stroke={CHARCOAL} strokeWidth="2.5" />
        <rect x="308" y="222" width="36" height="62" rx="7" transform="rotate(8 326 253)" fill={CHARCOAL} stroke={IVORY} strokeWidth="2.5" />
        <path d="M336 312c-16 0-26-10-28-24l-1-12c10-4 16 4 18 12l20-2" fill={IVORY} stroke={CHARCOAL} />
      </g>

      {/* Permitted notes, put in order. */}
      {[0, 1, 2].map((i) => {
        const t = seg(p, 0.14 + i * 0.04, 0.3 + i * 0.04)
        return (
          <rect
            key={i}
            x="-9"
            y="-7"
            width="18"
            height="14"
            rx="2"
            stroke={LIME}
            strokeWidth="1.5"
            opacity={t}
            transform={`translate(${mix(280, 256 + i * 24, t)} ${mix(384, 364, t)}) rotate(${mix(20 - i * 24, 0, t)})`}
          />
        )
      })}
    </>
  )
}

export function personDot(p: number): Dot {
  return {
    x: through(p, [[0, 226], [0.16, 280]]),
    y: through(p, [[0, 206], [0.16, 236]]),
    r: 10 + Math.sin(seg(p, 0.76, 0.96) * Math.PI) * 4,
  }
}

const body = 'M204 344v-88c0-46 28-74 76-74s76 28 76 74v88'

const signals = [
  {
    name: 'Short on time',
    x: 96, y: 76, from: [16, 20], at: 0.06,
    link: 'M126 96 226 184',
    icon: 'M0-24a24 24 0 1 0 0 48 24 24 0 0 0 0-48ZM0-13V1l9 7',
  },
  {
    name: 'Bright light',
    x: 464, y: 76, from: [548, 10], at: 0.2,
    link: 'M434 90 324 118',
    icon: 'M0-11a11 11 0 1 0 0 22 11 11 0 0 0 0-22ZM0-25v5M0 20v5M-25 0h5M20 0h5M-18-18l4 4M14 14l4 4M18-18l-4 4M-14 14l-4 4',
  },
  {
    name: 'One hand free',
    x: 88, y: 272, from: [6, 330], at: 0.34,
    link: 'M118 274 200 282',
    icon: 'M-20-6h40l5 30h-50ZM-10-2v-10a10 10 0 0 1 20 0v10',
  },
  {
    name: 'On the move',
    x: 474, y: 272, from: [556, 340], at: 0.48,
    link: 'M440 274 360 282',
    icon: 'M-22-20h44v38h-44ZM-22 2h44M0-20V2M-14 18v7M14 18v7M-14 10h.1M14 10h.1',
  },
]
