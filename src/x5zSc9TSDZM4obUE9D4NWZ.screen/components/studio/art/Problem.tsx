import React from 'react'

import { CHARCOAL, Draw, IVORY, LIME, mix, ORANGE, seg, through, type Dot } from '../draw'

/** Notes everywhere. Four scraps turn out to matter, and together they ask the question. */
export function Problem({ p }: { p: number }) {
  const gathered = seg(p, 0.24, 0.6)
  return (
    <>
      {notes.map(({ x, y, rotate, out, ai }, i) => {
        const away = seg(p, 0.22 + i * 0.03, 0.5 + i * 0.03)
        const arrive = ai ? seg(p, 0.08, 0.22) : 1
        return (
          <g
            key={i}
            opacity={arrive * mix(0.8, 0.16, away)}
            transform={`translate(${mix(x, out[0], away)} ${mix(y, out[1], away) + (1 - arrive) * 40}) rotate(${mix(rotate, rotate * 2.4, away)})`}
            stroke={ai ? LIME : '#fff'}
          >
            <rect x="-38" y="-30" width="76" height="60" rx="4" fill={CHARCOAL} />
            <path d={i % 2 ? 'M-24-12h48M-24 2h36M-24 16h20' : 'M-24 10c6-26 14-26 18-6s12 12 28-14'} strokeWidth="1.5" />
          </g>
        )
      })}

      {scraps.map(({ text, width, from, to }) => (
        <g
          key={text}
          transform={`translate(${mix(from[0], to[0], gathered)} ${mix(from[1], to[1], gathered)}) rotate(${mix(from[2], to[2], gathered)}) scale(${mix(0.78, 1, gathered)})`}
        >
          <rect x={-width / 2} y="-29" width={width} height="58" rx="3" fill={IVORY} />
          <text y="13" textAnchor="middle" fill={CHARCOAL} className="font-display text-[44px] font-semibold">
            {text}
          </text>
        </g>
      ))}

      {['M112 138V98h40', 'M448 138V98h-40', 'M112 280v40h40', 'M448 280v40h-40'].map((d) => (
        <Draw key={d} d={d} t={seg(p, 0.56, 0.7)} stroke={ORANGE} strokeWidth="3" />
      ))}
      <Draw d="M168 288H392" t={seg(p, 0.74, 0.96)} stroke={ORANGE} strokeWidth="4" />
    </>
  )
}

export function problemDot(p: number): Dot {
  return {
    x: through(p, [[0, 280], [0.6, 280], [0.72, 168], [0.74, 168], [0.96, 392]]),
    y: through(p, [[0, 236], [0.24, 209], [0.6, 209], [0.72, 288]]),
    r: 10,
  }
}

const scraps = [
  { text: 'What is', width: 150, from: [118, 104, -13], to: [207, 178, -1.5] },
  { text: 'really', width: 126, from: [424, 82, 9], to: [350, 178, 1] },
  { text: 'in', width: 62, from: [66, 236, 15], to: [180, 240, 1.5] },
  { text: 'the way?', width: 172, from: [446, 262, -8], to: [302, 240, -1] },
]

const notes = [
  { x: 268, y: 72, rotate: 6, out: [262, 20] },
  { x: 206, y: 178, rotate: -9, out: [24, 170] },
  { x: 344, y: 170, rotate: 12, out: [540, 176] },
  { x: 240, y: 300, rotate: -5, out: [220, 366] },
  { x: 530, y: 160, rotate: 7, out: [556, 60] },
  { x: 118, y: 320, rotate: 8, out: [36, 350], ai: true },
  { x: 442, y: 336, rotate: -7, out: [526, 352], ai: true },
]
