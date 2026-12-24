import React from 'react'

type Props = { name: 'plan' | 'design' | 'build'; className?: string }

/** The same page as a map, a layout, then working screens. The orange route meets the next drawing at y 105. */
export function StageDrawing({ name, className }: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 360 210"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`stroke-charcoal ${className}`}
    >
      {name === 'plan' && <Plan />}
      {name === 'design' && <Design />}
      {name === 'build' && <Build />}
    </svg>
  )
}

const route = 'stroke-orange [stroke-width:4]'

function Plan() {
  return (
    <>
      <path d="M156 105C186 105 180 41 212 41M156 105C186 105 180 169 212 169" strokeDasharray="2 7" />
      <path d="M28 105H360" className={route} />
      <circle cx="28" cy="105" r="11" className="fill-orange" />
      <rect x="84" y="79" width="72" height="52" rx="10" className="fill-white" />
      <path d="M98 97h44M98 111h26" />
      {[17, 81, 145].map((y) => (
        <g key={y}>
          <rect x="212" y={y} width="76" height="48" rx="10" className={y === 81 ? 'fill-orange' : 'fill-white'} />
          <path d={`M226 ${y + 17}h48M226 ${y + 31}h28`} />
        </g>
      ))}
    </>
  )
}

function Design() {
  return (
    <>
      <path d="M0 105H360" className={route} />
      <rect x="58" y="17" width="244" height="176" rx="14" className="fill-white" />
      <path d="M58 45h244M74 31h.1M86 31h.1M98 31h.1" />
      <path d="M78 71h72M78 87h50" />
      <rect x="78" y="105" width="46" height="18" rx="9" />
      <path d="M78 143h60v32H78zM150 143h60v32h-60zM222 143h60v32h-60z" strokeDasharray="4 6" />
      <path d="M176 121C196 58 252 58 276 121" className={route} />
      <path d="M190 72h72" />
      <circle cx="190" cy="72" r="4" className="fill-white" />
      <circle cx="262" cy="72" r="4" className="fill-white" />
      <path d="M171 116h10v10h-10zM271 116h10v10h-10zM221 69h10v10h-10z" className="fill-white" />
    </>
  )
}

function Build() {
  return (
    <>
      <path d="M0 105H60" className={route} />
      <rect x="52" y="25" width="226" height="142" rx="12" className="fill-white" />
      <path d="M30 167h270l-10 18H40Z" className="fill-white" />
      <path d="M72 51h62M72 67h42" />
      <rect x="72" y="83" width="44" height="18" rx="9" className="fill-charcoal" />
      <rect x="152" y="43" width="106" height="60" rx="8" className="fill-orange" />
      <path d="M160 97c22-38 66-38 88 0" />
      <path d="M72 117h50v32H72zM134 117h50v32h-50zM196 117h50v32h-50z" className="fill-ivory" />
      <rect x="262" y="75" width="70" height="122" rx="12" className="fill-white" />
      <rect x="272" y="89" width="50" height="38" rx="6" className="fill-orange" />
      <path d="M278 122c8-18 30-18 38 0" />
      <path d="M272 141h42M272 153h26" />
      <rect x="272" y="167" width="50" height="16" rx="8" className="fill-charcoal" />
    </>
  )
}
