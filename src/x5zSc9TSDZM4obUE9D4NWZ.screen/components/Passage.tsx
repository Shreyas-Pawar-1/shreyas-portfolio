import React from 'react'

type Props = {
  /** Down into the dark, or back up to the ivory. */
  to: 'night' | 'day'
  /** The dark ground it meets: the Worlds' two skies, or the Studio's charcoal. */
  ground: keyof typeof ranges
  className?: string
  /** Scenery that joins the dark end, already placed against its edge. */
  children?: React.ReactNode
}

/**
 * The light changing between two chapters: ivory, warm haze, dusk, then dark, or the same in reverse.
 * The stops stay warm through the middle, so ivory never turns grey on its way down.
 */
export function Passage({ to, ground, className = '', children }: Props) {
  const stops = ranges[ground]
  const colours = to === 'night' ? stops : [...stops].reverse()
  const image = colours
    .map((colour, i) => `${colour} ${to === 'night' ? positions[i] : 100 - positions[positions.length - 1 - i]}%`)
    .join(', ')
  return (
    <div
      aria-hidden
      className={`pointer-events-none relative overflow-clip ${className}`}
      style={{ backgroundImage: `linear-gradient(to bottom, ${image})` }}
    >
      {children}
    </div>
  )
}

const positions = [0, 12, 26, 39, 51, 63, 75, 87, 100]

const ranges = {
  sky: ['#f7f3e9', '#f9ebdb', '#f6d6ba', '#e9b299', '#c08589', '#7f5c7b', '#40395f', '#151c38', '#050b17'],
  plum: ['#f7f3e9', '#f9ebdc', '#f7d8c0', '#efb7a4', '#cf8a92', '#96597f', '#582f60', '#28123b', '#12061f'],
  charcoal: ['#f7f3e9', '#f8ebda', '#f4d7ba', '#e3b391', '#bb8369', '#80574a', '#4d3833', '#2a2422', '#191817'],
}
