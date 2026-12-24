import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/** Seven pieces that rearrange themselves as the process moves on. */
export function PageTakingShape({ stage, className }: { stage: number; className?: string }) {
  const reduced = useReducedMotion()
  const current = stages[stage]
  return (
    <svg role="img" aria-label={current.alt} viewBox="0 0 480 400" fill="none" className={className}>
      <defs>
        <pattern id="blueprint-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="#ddd8ce" />
        </pattern>
      </defs>
      <rect width="480" height="400" fill="url(#blueprint-grid)" />
      <Overlay key={`under-${stage}`} reduced={reduced}>
        {current.under}
      </Overlay>
      {current.boxes.map(([x, y, width, height, rotate = 0], i) => (
        <motion.rect
          key={i}
          initial={false}
          animate={{ x, y, width, height, rotate, fill: current.fills?.[i] ?? '#ffffff' }}
          transition={{ duration: reduced ? 0 : 0.3, ease: [0.77, 0, 0.175, 1] }}
          rx="7"
          stroke="#191817"
          strokeWidth="1.75"
        />
      ))}
      <Overlay key={`over-${stage}`} reduced={reduced}>
        {current.over}
      </Overlay>
    </svg>
  )
}

function Overlay({ reduced, children }: { reduced: boolean | null; children?: React.ReactNode }) {
  return (
    <motion.g
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.2, delay: reduced ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}
      stroke="#191817"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </motion.g>
  )
}

const ORANGE = '#f36b21'
const LIME = '#b7ef39'
const CHARCOAL = '#191817'
const IVORY = '#f7f3e9'
const WHITE = '#ffffff'

type Stage = {
  alt: string
  /** x, y, width, height, rotation, in the order: nav, hero, image, three cards, button. */
  boxes: number[][]
  fills?: string[]
  under?: React.ReactNode
  over?: React.ReactNode
}

const layout = [
  [60, 30, 360, 34],
  [80, 88, 170, 70],
  [270, 88, 130, 114],
  [80, 230, 98, 110],
  [191, 230, 98, 110],
  [302, 230, 98, 110],
  [80, 172, 92, 30],
]

const stages: Stage[] = [
  {
    alt: 'Loose notes scattered about, one of them under a magnifying glass.',
    boxes: [
      [44, 52, 92, 56, -8],
      [186, 34, 100, 66, 5],
      [346, 64, 84, 60, 10],
      [58, 188, 84, 62, 6],
      [208, 172, 92, 62, -4],
      [352, 212, 88, 54, -9],
      [150, 308, 110, 44, 4],
    ],
    over: (
      <>
        <circle cx="254" cy="203" r="66" stroke={ORANGE} strokeWidth="4" />
        <path d="m301 250 40 42" stroke={ORANGE} strokeWidth="9" />
        <path d="M226 194h56M226 208h34" strokeWidth="2.5" />
      </>
    ),
  },
  {
    alt: 'The same pieces arranged in a hierarchy, one at the top and two levels below.',
    boxes: [
      [185, 40, 110, 48],
      [50, 168, 110, 48],
      [185, 168, 110, 48],
      [50, 296, 110, 48],
      [185, 296, 110, 48],
      [320, 296, 110, 48],
      [320, 168, 110, 48],
    ],
    fills: [LIME],
    under: <path d="M240 88v80M105 168v-40h270v40M105 216v80M240 216v80M375 216v80" />,
  },
  {
    alt: 'The pieces laid out as a page wireframe: navigation, introduction, image, button and three cards.',
    boxes: layout,
    under: <rect x="60" y="30" width="360" height="340" rx="10" fill={WHITE} strokeDasharray="6 6" />,
    over: (
      <path d="m276 94 118 102M394 94 276 196M94 110h118M94 126h142M94 142h80M94 296h70M94 312h46M205 296h70M205 312h46M316 296h70M316 312h46" />
    ),
  },
  {
    alt: 'The wireframe with its button pressed, leading along an arrow to one of the cards.',
    boxes: layout,
    fills: [WHITE, WHITE, WHITE, WHITE, WHITE, LIME, ORANGE],
    under: <rect x="60" y="30" width="360" height="340" rx="10" fill={WHITE} />,
    over: (
      <>
        <path d="M172 187c90 0 178-20 178 34" stroke={ORANGE} strokeWidth="3" strokeDasharray="2 8" />
        <path d="m341 214 9 10 9-10" stroke={ORANGE} strokeWidth="3" />
        <path d="m134 188 8 32 8-11 14-2Z" fill={CHARCOAL} stroke={WHITE} />
        <path d="M94 110h118M94 126h142M94 142h80" />
      </>
    ),
  },
  {
    alt: 'The page built, with its colours, image and content in place.',
    boxes: layout,
    fills: [CHARCOAL, IVORY, ORANGE, IVORY, IVORY, IVORY, ORANGE],
    under: <rect x="60" y="30" width="360" height="340" rx="10" fill={WHITE} />,
    over: (
      <>
        <path d="M78 47h26M340 47h16M368 47h32" stroke={WHITE} strokeWidth="3" />
        <path d="M94 110h118M94 126h142M94 142h80" strokeWidth="3" />
        <path d="m272 188 38-46 28 30 20-22 40 40" fill="none" />
        <circle cx="368" cy="114" r="9" fill={LIME} />
        <path d="M94 300h70M94 316h46M205 300h70M205 316h46M316 300h70M316 316h46" />
        <circle cx="106" cy="258" r="11" fill={LIME} />
        <circle cx="217" cy="258" r="11" fill={LIME} />
        <circle cx="328" cy="258" r="11" fill={LIME} />
      </>
    ),
  },
  {
    alt: 'The finished page on a wide screen beside its phone version, both checked.',
    boxes: [
      [30, 66, 300, 30],
      [46, 114, 132, 56],
      [198, 114, 116, 90],
      [46, 226, 82, 84],
      [139, 226, 82, 84],
      [232, 226, 82, 84],
      [46, 180, 76, 24],
    ],
    fills: [CHARCOAL, IVORY, ORANGE, IVORY, IVORY, IVORY, ORANGE],
    under: <rect x="30" y="66" width="300" height="264" rx="10" fill={WHITE} />,
    over: (
      <>
        <path d="M58 132h92M58 148h64" strokeWidth="3" />
        <path d="m200 192 34-38 24 24 18-18 36 32" />
        <rect x="350" y="112" width="100" height="218" rx="14" fill={WHITE} />
        <path d="M350 138v-12a14 14 0 0 1 14-14h72a14 14 0 0 1 14 14v12Z" fill={CHARCOAL} />
        <rect x="362" y="150" width="76" height="46" rx="5" fill={ORANGE} />
        <path d="M364 210h58M364 222h38" />
        <rect x="362" y="236" width="76" height="34" rx="5" fill={IVORY} />
        <rect x="362" y="280" width="76" height="34" rx="5" fill={IVORY} />
        <circle cx="330" cy="66" r="19" fill={LIME} />
        <path d="m321 66 7 7 12-13" strokeWidth="3" />
        <circle cx="450" cy="112" r="19" fill={LIME} />
        <path d="m441 112 7 7 12-13" strokeWidth="3" />
      </>
    ),
  },
]
