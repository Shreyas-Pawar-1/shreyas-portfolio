import React from 'react'

type Props = { name: string; dark?: boolean; className?: string; children: React.ReactNode }

/** Section name, then its headline. Wrap the accent phrase in <em>. */
export function ChapterHeading({ name, dark, className = '', children }: Props) {
  return (
    <div className={className}>
      <p className="text-sm font-medium">{name}</p>
      <h2
        className={`mt-5 font-display text-[42px] leading-[0.98] font-semibold tracking-[-0.02em] md:text-[60px] lg:text-[72px] ${
          dark ? '[&_em]:text-orange' : '[&_em]:text-orange-ink'
        }`}
      >
        {children}
      </h2>
    </div>
  )
}
