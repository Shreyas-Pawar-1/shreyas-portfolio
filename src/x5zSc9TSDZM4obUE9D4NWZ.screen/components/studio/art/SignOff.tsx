import React from 'react'

import { CHARCOAL, IVORY, label, LIME, mix, ORANGE, seg, type Dot } from '../draw'

/** A piece from each scene comes back, they become one page, and a person signs for it. */
export function SignOff({ p }: { p: number }) {
  const page = seg(p, 0.3, 0.5)
  const signed = seg(p, 0.6, 0.94)
  const place = (at: number, x: number, y: number, rotate: number) => {
    const t = seg(p, at, at + 0.26)
    return { opacity: mix(0.55, 1, t), transform: `translate(${x * (1 - t)} ${y * (1 - t)}) rotate(${rotate * (1 - t)} 280 160)` }
  }

  return (
    <>
      <rect x="130" y="24" width="300" height="256" rx="14" stroke={IVORY} strokeDasharray="5 7" opacity={1 - page} />
      <rect x="130" y="24" width="300" height="256" rx="14" fill={IVORY} opacity={page} />

      {/* The person. */}
      <g {...place(0.02, -84, -14, -10)}>
        <circle cx="172" cy="66" r="22" fill="#fff" stroke={CHARCOAL} />
        <circle cx="172" cy="60" r="7" fill={CHARCOAL} />
        <path d="M158 79c2-14 26-14 28 0" fill={CHARCOAL} />
      </g>
      {/* The problem. */}
      <g {...place(0.08, 40, -6, 9)}>
        <rect x="206" y="48" width="208" height="36" rx="3" fill="#fff" stroke={CHARCOAL} />
        <text x="215" y="72" fill={CHARCOAL} className="font-display text-[19px] font-semibold">What is really in the way?</text>
      </g>
      {/* The decision. */}
      <g {...place(0.14, -70, 40, -8)}>
        <rect x="150" y="104" width="146" height="110" rx="8" fill="#fff" stroke={CHARCOAL} />
        <path d="M168 130h88M168 146h60" stroke={CHARCOAL} strokeWidth="4" />
        <circle cx="262" cy="182" r="14" fill="var(--color-line)" />
        <path d="M168 190h50" stroke={CHARCOAL} />
      </g>
      {/* The verified source. */}
      <g {...place(0.2, 100, 20, 13)}>
        <rect x="312" y="104" width="98" height="110" rx="8" fill="#fff" stroke={CHARCOAL} />
        <path d="M326 122h48M326 184h70M334 184v-20M350 184v-38M366 184v-24M382 184v-48M326 198h44" stroke={CHARCOAL} strokeWidth="2.5" />
      </g>
      {/* The button that passed its checks. */}
      <g {...place(0.26, 60, 44, -12)}>
        <rect x="150" y="228" width="112" height="36" rx="8" fill={ORANGE} />
        <text x="206" y="251" textAnchor="middle" fill={CHARCOAL} className="text-[18px] font-semibold md:text-[14px]">Continue</text>
      </g>

      <path d="m58 170-9 9 9 9M74 170l9 9-9 9" stroke={LIME} opacity={seg(p, 0.12, 0.2)} />

      <path d="M176 346h208" stroke="#fff" strokeOpacity="0.5" />
      {signed > 0 && (
        <polyline points={signature.slice(0, Math.max(2, Math.ceil(signed * signature.length))).join(' ')} stroke={ORANGE} strokeWidth="3.5" />
      )}
      <text x="398" y="350" fill="#fff" className={label} opacity={seg(p, 0.88, 0.98)}>Signed off by me</text>
    </>
  )
}

export function signOffDot(p: number): Dot {
  const from = seg(p, 0.1, 0.56)
  const pen = sign(seg(p, 0.6, 0.94))
  return {
    x: mix(304, pen[0], from),
    y: mix(236, pen[1], from),
    r: mix(8, 6, from),
  }
}

/** An invented flourish, not anyone's real signature. */
function sign(u: number) {
  const loops = u * 30
  return [190 + u * 176 + 15 * Math.sin(loops), 326 - 24 * Math.cos(loops) * (1 - u) ** 0.8 * (0.55 + 0.45 * Math.cos(u * 11))]
}

const signature = Array.from({ length: 180 }, (_, i) => sign(i / 179).map((n) => n.toFixed(1)).join(','))
