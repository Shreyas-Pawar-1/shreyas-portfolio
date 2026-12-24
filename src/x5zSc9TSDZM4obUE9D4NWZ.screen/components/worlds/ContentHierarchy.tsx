import React, { useState } from 'react'

/** FN Leisure Solutions: three kinds of content in one structure. Pick one to open it. */
export function ContentHierarchy() {
  const [active, setActive] = useState(0)

  return (
    <div className="rounded-xl bg-(--surface)/90 p-3">
      <div role="group" aria-label="Open part of the content hierarchy" className="grid grid-cols-3 gap-2">
        {parts.map((part, i) => (
          <button
            key={part.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-11 cursor-pointer rounded-lg px-2 py-2 text-[13px] leading-tight font-semibold transition-colors duration-150 ease-strong md:text-[15px] ${
              i === active ? 'bg-(--action) text-(--ink)' : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            {part.name}
          </button>
        ))}
      </div>
      {/* One trunk, three branches: the open one lights up. */}
      <svg aria-hidden viewBox="0 0 600 24" preserveAspectRatio="none" fill="none" className="mt-1 h-5 w-full">
        {[1, 0].map((layer) =>
          parts.map((part, i) =>
            (i === active) === (layer === 0) ? (
              <path
                key={part.name}
                d={`M${100 + i * 200} 0V12H300V24`}
                stroke={i === active ? 'var(--accent)' : 'rgb(255 255 255 / 0.35)'}
                strokeWidth={i === active ? 2.5 : 1.5}
                vectorEffect="non-scaling-stroke"
              />
            ) : null
          )
        )}
      </svg>
      <p aria-live="polite" className="mx-auto min-h-[60px] max-w-[58ch] px-2 text-center text-sm leading-snug md:min-h-10">
        {parts[active].text}
      </p>
    </div>
  )
}

const parts = [
  { name: 'Solution details', text: 'Content restructured to make services easier to find and understand.' },
  { name: 'Installation examples', text: 'Examples organised to be discovered within the same consistent hierarchy.' },
  { name: 'Credibility', text: 'Trust-building sections given a clear place in the same structure.' },
]
