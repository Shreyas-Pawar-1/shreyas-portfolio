import React from 'react'

import { CHARCOAL, Draw, IVORY, label, LIME, mix, ORANGE, seg, through, type Dot } from '../draw'

/** AI may suggest the checklist. The human runs it: contrast, focus, size, alignment. */
export function Checks({ p }: { p: number }) {
  const sweep = mix(130, 432, seg(p, 0.08, 0.3))
  const button = buttonAt(p)
  const ring = ringAt(p)
  const checked = seg(p, 0.96, 1)
  const step = p < 0.32 ? 0 : p < 0.56 ? 1 : p < 0.76 ? 2 : 3

  return (
    <>
      <clipPath id="checks-after">
        <rect x="130" y="30" width={sweep - 130} height="320" />
      </clipPath>
      <clipPath id="checks-before">
        <rect x={sweep} y="30" width={432 - sweep} height="320" />
      </clipPath>

      <rect x="130" y="44" width="302" height="288" rx="16" fill={IVORY} />
      <g clipPath="url(#checks-before)">
        <Interface button={button} ink="#cfc9bb" action="#ecd9c6" onAction="#fbf4ea" />
      </g>
      <g clipPath="url(#checks-after)">
        <Interface button={button} ink={CHARCOAL} action={ORANGE} onAction={CHARCOAL} />
      </g>

      {p > 0.06 && p < 0.32 && <path d={`M${sweep} 34V342`} stroke={ORANGE} strokeWidth="3" />}
      <rect
        x={ring.x}
        y={ring.y}
        width={ring.width}
        height={ring.height}
        rx="14"
        stroke={CHARCOAL}
        strokeWidth="3"
        opacity={seg(p, 0.34, 0.38) * (1 - checked)}
      />
      {/* The size check: a comfortable target, measured. */}
      <g opacity={seg(p, 0.58, 0.62) * (1 - seg(p, 0.76, 0.8))} stroke={ORANGE}>
        <path d={`M${button.x + button.width + 22} ${button.y}v${button.height}m-6 0h12m-12-${button.height}h12`} />
      </g>
      <Draw d="M160 62V320" t={seg(p, 0.76, 0.84)} stroke={ORANGE} />

      <g transform="translate(450 0)">
        {['Contrast', 'Focus', 'Size', 'Alignment'].map((name, i) => (
          <text key={name} y={[64, 196, 272, 316][i]} fill="#fff" className={label} opacity={step === i ? seg(p, 0.02, 0.08) : 0}>
            {name}
          </text>
        ))}
      </g>

      <g opacity={seg(p, 0.08, 0.2)}>
        {[0.3, 0.54, 0.74, 0.9].map((at, i) => (
          <g key={at} transform={`translate(36 ${128 + i * 48})`}>
            <rect width="24" height="24" rx="5" stroke={LIME} />
            <path d="M36 12h26" stroke={LIME} />
            <Draw d="m5 12 6 6L24-2" t={seg(p, at, at + 0.05)} stroke={ORANGE} strokeWidth="4" />
          </g>
        ))}
      </g>
    </>
  )
}

type Box = { x: number; y: number; width: number; height: number }

function Interface({ button, ink, action, onAction }: { button: Box; ink: string; action: string; onAction: string }) {
  return (
    <>
      <text x="160" y="104" fill={ink} className="font-display text-[36px] font-semibold">Save your place</text>
      <path d="M160 128h196M160 142h132" stroke={ink} strokeWidth="3" />
      <rect x={FIELD.x} y={FIELD.y} width={FIELD.width} height={FIELD.height} rx="8" stroke={ink} />
      <text x="174" y={FIELD.y + 29} fill={ink} className="text-[18px] md:text-[15px]">Your name</text>
      <rect {...button} rx="8" fill={action} />
      <text x={button.x + button.width / 2} y={button.y + button.height / 2 + 5} textAnchor="middle" fill={onAction} className="text-[17px] font-semibold md:text-[15px]">
        Continue
      </text>
    </>
  )
}

const FIELD: Box = { x: 160, y: 168, width: 242, height: 46 }

function buttonAt(p: number): Box {
  const grown = seg(p, 0.6, 0.72)
  const height = mix(24, 48, grown)
  return { x: mix(184, 160, seg(p, 0.84, 0.91)), y: 266 - height / 2, width: mix(76, 138, grown), height }
}

function ringAt(p: number): Box {
  const t = seg(p, 0.46, 0.54)
  const button = buttonAt(p)
  const at = (key: keyof Box) => mix(FIELD[key], button[key], t)
  return { x: at('x') - 6, y: at('y') - 6, width: at('width') + 12, height: at('height') + 12 }
}

/** Rides the sweep, then leads the focus ring by its corner, and finishes on the corner of the button. */
export function checksDot(p: number): Dot {
  const from = { x: 346.4, y: 253.8 }
  const top = seg(p, 0, 0.08)
  const sweep = mix(130, 432, seg(p, 0.08, 0.3))
  const ring = ringAt(p)
  const lead = seg(p, 0.31, 0.38)
  return {
    x: mix(mix(from.x, sweep, top), ring.x + ring.width, lead),
    y: mix(mix(from.y, 34, top), ring.y, lead),
    r: mix(10, 8, lead),
  }
}
