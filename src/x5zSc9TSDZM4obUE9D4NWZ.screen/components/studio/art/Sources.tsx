import React from 'react'

import { CHARCOAL, Draw, IVORY, label, LIME, mix, ORANGE, seg, Tick, through, type Dot } from '../draw'

/** Each source is read, then verified or set aside. The AI draft is read as closely as the rest. */
export function Sources({ p }: { p: number }) {
  return (
    <>
      <g className={label} textAnchor="middle" fill="#fff">
        <text x="90" y="346" opacity={0.8 * seg(p, 0.3, 0.4)}>Unverified</text>
        <text x="466" y="346" opacity={seg(p, 0.12, 0.22)}>Verified</text>
      </g>

      {[...cards.keys()].reverse().map((i) => {
        const { to, kept, ai, lines } = cards[i]
        const start = FIRST + i * EACH
        const waiting = Math.max(0, i - Math.max(0, (p - FIRST) / EACH))
        const moved = seg(p, start + EACH * 0.62, start + EACH)
        const read = seg(p, start + EACH * 0.08, start + EACH * 0.6)
        return (
          <g
            key={i}
            opacity={kept ? 1 : mix(1, 0.38, moved)}
            transform={`translate(${mix(280 + waiting * 5, to[0], moved)} ${mix(186 + waiting * 6, to[1], moved)}) rotate(${mix(0, to[2], moved)})`}
          >
            <rect x="-62" y="-84" width="124" height="168" rx="6" fill={IVORY} stroke={CHARCOAL} strokeWidth="2.5" />
            <path d={lines} stroke={CHARCOAL} strokeWidth="3" />
            {ai && (
              <>
                <path d="M-62-78a6 6 0 0 1 6-6H56a6 6 0 0 1 6 6v18H-62Z" fill={LIME} />
                <text x="-48" y="-66" fill={CHARCOAL} className="text-[18px] font-semibold md:text-[13px]">AI draft</text>
                <Draw d="M-50 8H34" t={seg(p, start + EACH * 0.32, start + EACH * 0.44)} stroke={ORANGE} strokeWidth="5" />
                <Draw d="M-46 24H18" t={seg(p, start + EACH * 0.44, start + EACH * 0.6)} stroke={ORANGE} strokeWidth="3" />
              </>
            )}
            {read > 0 && moved === 0 && (
              <path d={`M-74 ${mix(-72, 72, read)}H66`} stroke={ORANGE} strokeWidth="2.5" />
            )}
            {kept && <Tick x={48} y={70} t={moved} />}
          </g>
        )
      })}
    </>
  )
}

export function sourcesDot(p: number): Dot {
  // Down the edge of the card being read, then back to the top for the next.
  const turn = Math.min(cards.length - 1, Math.max(0, Math.floor((p - FIRST) / EACH)))
  const local = (p - FIRST - turn * EACH) / EACH
  if (p < FIRST) {
    return { x: mix(392, 206, seg(p, 0, FIRST)), y: mix(288, 114, seg(p, 0, FIRST)), r: 10 }
  }
  const final = turn === cards.length - 1
  return {
    x: final ? mix(206, 280, seg(local, 0.62, 1)) : 206,
    y: through(local, [[0.08, 114], [0.6, 258], [0.62, 258], [1, final ? 230 : 114]]),
    r: 10,
  }
}

const FIRST = 0.08
const EACH = 0.18

const cards = [
  // An interview.
  { to: [410, 164, -7], kept: true, lines: 'M-44-56h14v14h-14ZM-18-52h58M-18-42h36M-44-18h88M-44-2h70M-44 14h84M-44 30h52' },
  // An article.
  { to: [88, 176, -13], kept: false, lines: 'M-44-60h88M-44-44h60M-44-22h36M-44-8h36M-44 6h36M-44 20h36M8-22h36M8-8h36M8 6h36M8 20h36M-44 40h88' },
  // Observed patterns, drawn without numbers.
  { to: [458, 184, 2], kept: true, lines: 'M-44-60h50M-44 34h88M-34 34V8M-14 34v-44M6 34v-26M26 34v-60M-44 52h64' },
  // A screenshot.
  { to: [104, 214, 7], kept: false, lines: 'M-44-60h88v56h-88ZM-44-14l26-24 20 16 14-10 28 22M-44 16h88M-44 32h60M-44 48h74' },
  { to: [498, 206, 9], kept: true, ai: true, lines: 'M-44-40h60M-44-20h86M-44-6h70M-44 8h72M-44 42h84M-44 56h50' },
]
