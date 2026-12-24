import React from 'react'

import { CHARCOAL, IVORY, label, LIME, mix, ORANGE, seg, through, type Dot } from '../draw'

/** AI offers three options in lime. Two are weighed, and the human's dot rolls across to tip the balance. */
export function Balance({ p }: { p: number }) {
  const angle = tilt(p)
  const chosen = seg(p, 0.78, 0.92)
  const left = seg(p, 0.1, 0.34)
  const middle = seg(p, 0.16, 0.38)
  const gone = seg(p, 0.46, 0.62)
  const right = seg(p, 0.24, 0.48)

  return (
    <>
      <g
        opacity={seg(p, 0.12, 0.2) * (1 - gone)}
        transform={`translate(280 ${mix(400, 96, middle) - gone * 30}) scale(${mix(0.6, 1, middle)})`}
      >
        <Card stroke={LIME}>
          <path d="M-36 20-12-10 6 10l12-12 18 22M22-24a6 6 0 1 0 .1 0" stroke={LIME} />
        </Card>
      </g>

      <path d="m280 262 34 74h-68Z" fill={CHARCOAL} stroke={IVORY} strokeWidth="2.5" />
      <path d="M210 336h140" stroke={IVORY} strokeWidth="2.5" />

      <g transform={`rotate(${angle} ${PIVOT.x} ${PIVOT.y})`}>
        <rect x="70" y="254" width="420" height="8" rx="4" fill={IVORY} />
        <g className={label} textAnchor="middle" fill="#fff">
          <text x="140" y="290" opacity={seg(p, 0.3, 0.42) * mix(1, 0.75, chosen)}>More choice</text>
          <text x="420" y="290" opacity={seg(p, 0.44, 0.56)}>More clarity</text>
        </g>

        <g
          opacity={seg(p, 0.06, 0.14)}
          transform={`translate(${mix(94, 140, left)} ${rise(left)}) scale(${mix(0.6, 1, left)})`}
        >
          <Card stroke={chosen > 0.5 ? '#fff' : LIME} dashed={chosen > 0.5}>
            <path
              d="M-44-30h22v14h-22ZM-11-30h22v14h-22ZM22-30h22v14H22ZM-44-7h22V7h-22ZM-11-7h22V7h-22ZM22-7h22V7H22ZM-44 16h22v14h-22ZM-11 16h22v14h-22ZM22 16h22v14H22Z"
              stroke={chosen > 0.5 ? '#fff' : LIME}
              strokeWidth="1.5"
            />
          </Card>
        </g>

        <g
          opacity={seg(p, 0.2, 0.28)}
          transform={`translate(${mix(466, 420, right)} ${rise(right)}) scale(${mix(0.6, 1, right)})`}
        >
          <Card stroke={LIME}>
            <path d="M-40-22h64M-40-8h42" stroke={LIME} strokeWidth="3" />
            <rect x="-40" y="10" width="48" height="18" rx="9" stroke={LIME} />
          </Card>
          <g opacity={chosen}>
            <Card stroke={IVORY} fill={IVORY}>
              <path d="M-40-22h64M-40-8h42" stroke={CHARCOAL} strokeWidth="4" />
              <rect x="-40" y="10" width="48" height="18" rx="9" fill={ORANGE} />
            </Card>
          </g>
        </g>
      </g>
    </>
  )
}

function Card({ stroke, fill = CHARCOAL, dashed, children }: { stroke: string; fill?: string; dashed?: boolean; children: React.ReactNode }) {
  return (
    <>
      <rect x="-60" y="-42" width="120" height="84" rx="8" fill={fill} stroke={stroke} strokeDasharray={dashed ? '4 6' : undefined} />
      {children}
    </>
  )
}

const PIVOT = { x: 280, y: 262 }

/** Up from the AI's side, over the beam's end, and down onto it. */
const rise = (t: number) => through(t, [[0, 400], [0.65, 150], [1, 212]])

function tilt(p: number) {
  return through(p, [[0.3, 0], [0.38, -6], [0.44, -6], [0.52, 1.5], [0.58, 0], [0.64, -4], [0.68, -4], [0.84, 9], [0.92, 7.5], [1, 8]])
}

export function balanceDot(p: number): Dot {
  const landed = seg(p, 0.04, 0.2)
  const along = through(p, [[0.54, 0], [0.64, -48], [0.68, -48], [0.84, 69]])
  const angle = (tilt(p) * Math.PI) / 180
  const up = -18
  const x = PIVOT.x + along * Math.cos(angle) - up * Math.sin(angle)
  const y = PIVOT.y + along * Math.sin(angle) + up * Math.cos(angle)
  return { x: mix(280, x, landed), y: mix(230, y, landed), r: 10 }
}
