import React, { useState } from 'react'

/** One problem fans out into many ideas with AI, then narrows to one through human decisions. */
export function IdeaPath() {
  const [active, setActive] = useState(workflow.length - 1)
  const shown = (step: number) =>
    `transition-opacity duration-200 ease-strong ${step <= active ? 'opacity-100' : 'opacity-20'}`

  return (
    <div className="mt-12 lg:mt-16">
      <div className="rounded-[20px] border border-white/20 bg-white/5 py-3 md:py-6">
        <svg
          role="img"
          aria-label="One problem opens into seven ideas with AI. Four are set aside, three are kept, one is chosen and refined, then checked."
          viewBox="0 0 800 220"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-full"
        >
          <g className={shown(1)} stroke="#b7ef39">
            {ideas.map((y) => (
              <path key={y} d={`M80 110C150 110 160 ${y} 240 ${y}`} />
            ))}
          </g>
          <g className={shown(2)} stroke="#fff">
            {ideas.map((y, i) => (
              <path key={y} d={`M240 ${y}H400`} strokeOpacity={kept.includes(i) ? 1 : 0.35} strokeDasharray={kept.includes(i) ? undefined : '3 7'} />
            ))}
          </g>
          <g className={shown(3)} stroke="#fff">
            {kept.map((i) => (
              <path key={i} d={`M400 ${ideas[i]}C470 ${ideas[i]} 490 110 560 110`} />
            ))}
          </g>
          <path d="M560 110h160" stroke="#f36b21" strokeWidth="3" className={shown(4)} />

          <g stroke="#fff">
            <circle cx="80" cy="110" r="24" fill="#191817" />
            <path d="M73 103a7 7 0 1 1 9 7c-2 1-2 3-2 5M80 122v.1" strokeWidth="2.5" />
          </g>
          <g className={shown(1)}>
            {ideas.map((y) => (
              <circle key={y} cx="240" cy={y} r="9" fill="#b7ef39" />
            ))}
          </g>
          <g className={shown(2)}>
            {ideas.map((y, i) =>
              kept.includes(i) ? (
                <circle key={y} cx="400" cy={y} r="9" fill="#fff" />
              ) : (
                <path key={y} d={`m394 ${y - 6} 12 12m0-12-12 12`} stroke="#fff" strokeOpacity="0.7" />
              )
            )}
          </g>
          <g className={shown(3)}>
            <rect x="534" y="88" width="52" height="44" rx="10" fill="#f36b21" />
            <path d="M547 104h26M547 115h16" stroke="#191817" strokeWidth="3" />
          </g>
          <g className={shown(4)}>
            <circle cx="720" cy="110" r="26" fill="#fff" />
            <path d="m708 110 9 9 16-18" stroke="#191817" strokeWidth="4" />
          </g>
        </svg>
      </div>

      <ol className="mt-3 grid gap-2 lg:grid-cols-5 lg:gap-0">
        {workflow.map((step, i) => (
          <li key={step.name} className="flex">
            <button
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`w-full cursor-pointer rounded-xl px-4 py-4 text-left transition-colors duration-150 ease-strong ${
                active === i ? 'bg-white/12' : 'hover:bg-white/6'
              }`}
            >
              <span className={`flex items-center gap-2 text-sm font-medium ${step.ai ? 'text-lime' : 'text-white/75'}`}>
                <span aria-hidden className={`size-2.5 rounded-full ${step.ai ? 'bg-lime' : 'bg-white'}`} />
                {step.ai ? 'AI' : 'Human'}
              </span>
              <span className="mt-2 block font-display text-[28px] leading-none font-semibold">{step.name}</span>
              <span className="mt-2.5 block text-base leading-relaxed text-white/85">{step.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

const ideas = [20, 50, 80, 110, 140, 170, 200]
const kept = [1, 3, 4]

const workflow = [
  { name: 'Define', text: 'I define the problem and its constraints.' },
  { name: 'Explore', text: 'AI helps me explore possibilities and speed up specific tasks.', ai: true },
  { name: 'Evaluate', text: 'I evaluate relevance, quality and accuracy.' },
  { name: 'Decide', text: 'I select, reject or refine the output.' },
  { name: 'Check', text: 'The resulting design is reviewed and tested where appropriate.' },
]
