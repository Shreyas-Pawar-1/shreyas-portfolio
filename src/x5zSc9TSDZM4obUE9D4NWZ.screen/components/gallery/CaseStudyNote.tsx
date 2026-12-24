import React from 'react'
import { PenLine } from 'lucide-react'

/** Says the full story is still being written. A project with no live site keeps it shorter. */
export function CaseStudyNote({ live, className = '' }: { live: boolean; className?: string }) {
  return (
    <p className={`flex items-start gap-2 ${className}`}>
      <PenLine aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0" />
      <span>Case study in the making{live && ': the full story is on its way.'}</span>
    </p>
  )
}
