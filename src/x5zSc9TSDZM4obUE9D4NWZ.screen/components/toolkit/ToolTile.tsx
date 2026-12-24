import React from 'react'

import { logos } from './logos'
import type { Tool } from './tools'

type Props = { tool: Tool; active: boolean; onShow: () => void; onHide: () => void }

export function ToolTile({ tool, active, onShow, onHide }: Props) {
  const logo = logos[tool.logo ?? '']
  return (
    <button
      type="button"
      aria-label={`${tool.name}: ${tool.use}`}
      onMouseEnter={onShow}
      onFocus={onShow}
      onClick={onShow}
      onBlur={onHide}
      className="block w-full cursor-pointer rounded-2xl text-center"
    >
      <span
        className={`flex h-[72px] items-center justify-center rounded-2xl border transition-colors duration-150 ease-strong ${
          active ? 'border-orange bg-orange' : 'border-line bg-white'
        }`}
      >
        {logo ? (
          <svg aria-hidden viewBox="0 0 24 24" className="size-8 fill-charcoal">
            <path d={logo} fillRule={tool.logo === 'runway' ? 'evenodd' : 'nonzero'} />
          </svg>
        ) : (
          <span aria-hidden className="flex size-8 items-center justify-center rounded-lg bg-charcoal text-[13px] font-bold text-white">
            {tool.letters}
          </span>
        )}
      </span>
      <span className="mt-2 block text-[13px] leading-tight font-medium">{tool.label ?? tool.name}</span>
    </button>
  )
}
