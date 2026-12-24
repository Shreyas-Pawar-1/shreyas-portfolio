import React from 'react'

import { nightScene, worlds } from './data'
import { useWorldLoading } from './near'

/**
 * The pinned landscape. Every scene drifts together, slower than the panels. Each world is uncovered from the
 * right by its own panel's edge, so the river becomes a road, then a sea, right where the edge crosses it.
 */
export function Backdrop() {
  return (
    <div aria-hidden className="absolute inset-0 hidden overflow-clip pinned:block">
      <Scene src={nightScene} />
      {worlds.map((world, i) => {
        const offset = `max(0, ${i + 1} - var(--s, 0)) * 100%`
        return (
          <div
            key={world.name}
            className="absolute inset-0 overflow-clip will-change-transform"
            style={{ transform: `translateX(calc(${offset}))` }}
          >
            <div className="absolute inset-0 will-change-transform" style={{ transform: `translateX(calc(${offset} * -1))` }}>
              <Scene src={world.scene} />
              <div className="absolute inset-0" style={{ background: world.tint }} />
            </div>
            <div className="absolute inset-y-0 left-0 w-0.5" style={{ background: world.accent }} />
          </div>
        )
      })}
    </div>
  )
}

function Scene({ src }: { src: string }) {
  const loading = useWorldLoading()
  return (
    <div
      className="absolute inset-y-0 left-0 aspect-[1584/672] h-full min-w-[118%]"
      style={{ transform: 'translateX(calc(var(--s, 0) / 3 * (100vw - 100%)))' }}
    >
      <img loading={loading} src={src} alt="" decoding="async" className="size-full max-w-none object-cover" />
    </div>
  )
}
