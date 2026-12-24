import React from 'react'

import { useWorldLoading } from './near'

type Props = { src: string; edge: 'above' | 'below'; tint?: string }

/**
 * The pinned scene, flipped across the stage's edge at the stage's own size, then feathered away. Above, the
 * stars carry on past the top of the sky; below, the valley ends in its own reflection. Neither edge shows.
 */
export function Mirrored({ src, edge, tint }: Props) {
  const loading = useWorldLoading()
  const above = edge === 'above'
  const fade = `linear-gradient(to ${above ? 'top' : 'bottom'}, #000, rgb(0 0 0 / 0.72) 14%, rgb(0 0 0 / 0.3) 34%, transparent 56%)`
  return (
    <div className="absolute inset-0 hidden overflow-clip pinned:block" style={{ maskImage: fade }}>
      <div
        className={`absolute aspect-[1584/672] left-0 h-[calc(100svh-72px)] min-w-[118%] -scale-y-100 ${
          above ? 'bottom-0' : 'top-0 translate-x-[calc(100vw-100%)]'
        }`}
      >
        <img loading={loading} src={src} alt="" decoding="async" className="size-full max-w-none object-cover" />
        {tint && <div className="absolute inset-0" style={{ background: tint }} />}
      </div>
    </div>
  )
}
