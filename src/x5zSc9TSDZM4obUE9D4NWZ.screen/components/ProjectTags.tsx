import React from 'react'

/** A project's industry, as quiet pills. They take their tint from the text around them, so they suit any ground. */
export function ProjectTags({ tags, className = '' }: { tags: string[]; className?: string }) {
  return (
    <ul aria-label="Industry" className={`flex flex-wrap gap-1 md:gap-1.5 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-current/30 bg-current/8 px-2 py-0.5 text-xs leading-4 font-medium whitespace-nowrap md:px-2.5"
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}
