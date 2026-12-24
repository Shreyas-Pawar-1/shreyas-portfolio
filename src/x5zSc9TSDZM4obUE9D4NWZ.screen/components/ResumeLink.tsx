import React from 'react'
import { Mail } from 'lucide-react'

type Props = { email: string; url: string; className?: string }

/**
 * Opens the resume PDF in a new tab, where the browser's own viewer offers the download.
 * No `download` attribute: browsers ignore it for a file on another origin. With no file, it asks by email.
 */
export function ResumeLink({ email, url, className = '' }: Props) {
  return (
    <a
      href={url || `mailto:${email}?subject=${encodeURIComponent('Resume request')}`}
      {...(url && { target: '_blank', rel: 'noreferrer', 'aria-label': 'Request Resume (PDF, opens in a new tab)' })}
      className={`inline-flex h-13 items-center gap-2 rounded-full px-5 text-[15px] font-medium md:text-base whitespace-nowrap transition-[background-color,transform] duration-150 ease-strong active:scale-[0.98] md:px-7 ${className}`}
    >
      <Mail aria-hidden strokeWidth={1.75} className="size-5" />
      Request Resume
    </a>
  )
}
