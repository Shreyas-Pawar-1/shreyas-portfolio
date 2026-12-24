import React from 'react'

import { nightScene, type World } from './data'
import { useWorldLoading } from './near'

type Props = {
  index: number
  world?: World
  onFocusCapture: (event: React.FocusEvent) => void
  children: React.ReactNode
}

/** One full view of the journey. When the worlds stack, it carries its own scene. */
export function Panel({ index, world, onFocusCapture, children }: Props) {
  const loading = useWorldLoading()
  return (
    <div
      data-panel={index}
      onFocusCapture={onFocusCapture}
      style={
        world &&
        ({
          '--accent': world.accent,
          '--action': world.action,
          '--ink': world.ink,
          '--surface': world.surface,
          '--brand': world.font,
        } as React.CSSProperties)
      }
      className="relative isolate w-full shrink-0 scroll-mt-[72px] pinned:h-full"
    >
      <div aria-hidden className="absolute inset-0 -z-10 overflow-clip pinned:hidden">
        <img
          loading={loading}
          src={world?.scene ?? nightScene}
          alt=""
          decoding="async"
          className="size-full object-cover"
          style={{ objectPosition: world?.focus ?? '14% 50%' }}
        />
        {world && <div className="absolute inset-0" style={{ background: world.tint }} />}
        {/* Stacked, the first sky and the last valley fade into the passages above and below. */}
        {index === 0 && (
          <div className="absolute inset-x-0 top-0 h-40" style={{ background: 'linear-gradient(#050b17, rgb(5 11 23 / 0))' }} />
        )}
        {index === 3 && (
          <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: 'linear-gradient(rgb(18 6 31 / 0), #12061f)' }} />
        )}
      </div>
      <div
        className={`mx-auto flex w-full max-w-[1320px] flex-col min-[1500px]:[@media(min-height:860px)]:max-w-[1480px] justify-center px-5 pt-16 md:px-10 lg:pt-24 pinned:h-full pinned:pt-[76px] pinned:pb-4 ${
          index === 3 ? 'pb-28 lg:pb-40' : 'pb-16 lg:pb-24'
        }`}
      >
        {/* Laptops with little height keep the same composition, drawn slightly smaller. */}
        <div className="[@media(min-width:1024px)_and_(max-height:679px)]:[zoom:0.86]">{children}</div>
      </div>
    </div>
  )
}
