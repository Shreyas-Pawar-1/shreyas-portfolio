import React from 'react'

export function Equation() {
  return (
    <div>
      <h3 className="font-display text-[36px] leading-none font-semibold md:text-[44px]">How I think and design</h3>
      <div className="mt-8 grid items-stretch gap-3 lg:mt-10 lg:grid-cols-[1fr_auto_1fr_auto_1.2fr] lg:gap-5">
        <Term
          title="Visual creativity"
          text="Shaping how an interface looks through composition, typography, colour and visual expression."
          className="border border-line bg-white"
        >
          <path d="M8 88C44 88 40 22 84 22s40 66 78 66" strokeWidth="3" className="stroke-orange" />
          <path d="M44 22h80" strokeWidth="1.25" />
          <path d="M80 18h8v8h-8zM4 84h8v8H4zM158 84h8v8h-8z" className="fill-white" />
          <circle cx="44" cy="22" r="4" className="fill-charcoal" />
          <circle cx="124" cy="22" r="4" className="fill-charcoal" />
        </Term>
        <Sign label="plus">+</Sign>
        <Term
          title="Logical thinking"
          text="Figuring out how it should work, how interactions behave and how it can be produced in practice."
          className="border border-line bg-white"
        >
          <path d="M85 34v22M28 74V56h114v18M85 56v18" strokeWidth="1.5" />
          <rect x="65" y="10" width="40" height="24" rx="5" className="fill-lime" />
          <rect x="8" y="74" width="40" height="24" rx="5" className="fill-white" />
          <rect x="65" y="74" width="40" height="24" rx="5" className="fill-white" />
          <rect x="122" y="74" width="40" height="24" rx="5" className="fill-white" />
        </Term>
        <Sign label="equals">=</Sign>
        <Term
          title="Meaningful experiences"
          text="Together, the two sides create something natural, useful and thoughtfully made."
          className="bg-orange"
        >
          <circle cx="54" cy="54" r="46" strokeWidth="3" />
          <path d="M12 72c26 0 24-38 44-38s22 38 42 38" strokeWidth="3" />
          <path d="M54 8v26M54 72v28" strokeWidth="1.5" />
          <rect x="42" y="62" width="24" height="16" rx="4" className="fill-lime" />
        </Term>
      </div>
    </div>
  )
}

type TermProps = { title: string; text: string; className: string; children: React.ReactNode }

function Term({ title, text, className, children }: TermProps) {
  return (
    <div className={`rounded-[20px] p-6 md:max-lg:flex md:max-lg:items-center md:max-lg:gap-10 lg:p-8 ${className}`}>
      <svg
        aria-hidden
        viewBox="0 0 170 108"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[88px] w-auto shrink-0 lg:h-[108px]"
      >
        {children}
      </svg>
      <div className="mt-6 md:max-lg:mt-0">
        <h4 className="font-display text-[30px] leading-[1.02] font-semibold lg:text-[32px]">{title}</h4>
        <p className="mt-3 max-w-[40ch] text-base leading-relaxed">{text}</p>
      </div>
    </div>
  )
}

function Sign({ label, children }: { label: string; children: string }) {
  return (
    <span
      role="img"
      aria-label={label}
      className="flex items-center justify-center font-display text-[44px] leading-none font-medium lg:text-[56px]"
    >
      {children}
    </span>
  )
}
