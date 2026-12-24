import React from 'react'

import { glyphs } from './glyphs'

export function SocialLinks({ email }: { email: string }) {
  const links = [...profiles, { label: 'Email', href: `mailto:${email}`, glyph: glyphs.email }]
  return (
    <div className="flex flex-col items-start gap-2 md:items-end">
      <a
        href={`mailto:${email}`}
        className="inline-flex min-h-11 items-center text-[17px] font-medium underline decoration-white/35 underline-offset-[6px] transition-colors duration-150 ease-strong hover:decoration-orange"
      >
        {email}
      </a>
      <ul className="-mx-3 flex">
        {links.map(({ label, href, glyph }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
              className="group relative flex size-12 items-center justify-center rounded-full text-white/85 transition-[color,transform] duration-150 ease-strong hover:text-orange focus-visible:text-orange active:scale-[0.94]"
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-[22px]">
                <path d={glyph} />
              </svg>
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 translate-y-1 rounded-md bg-ivory px-2.5 py-1.5 text-[13px] leading-none font-medium whitespace-nowrap text-charcoal opacity-0 transition-[opacity,transform] duration-150 ease-strong group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:translate-y-0"
              >
                {label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const profiles = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pawarshreyas/', glyph: glyphs.linkedin },
  { label: 'Behance', href: 'https://www.behance.net/uxuishreyas', glyph: glyphs.behance },
  { label: 'Medium', href: 'https://medium.com/@uxuishreyas', glyph: glyphs.medium },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/shreyaspawar1',
    glyph: glyphs.instagram,
  },
]
