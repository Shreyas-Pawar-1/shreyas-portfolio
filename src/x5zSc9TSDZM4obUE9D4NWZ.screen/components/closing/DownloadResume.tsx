import React, { useEffect, useRef, useState } from 'react'
import { Download } from 'lucide-react'

/**
 * One click opens the PDF in a new tab and saves a copy named FILE_NAME.
 *
 * The PDF lives on another origin, where browsers ignore `download`, so the page fetches it as the section
 * nears and saves that copy. If the fetch fails, the link still opens the PDF, which can be saved from there.
 */
export function DownloadResume({ url }: { url: string }) {
  const link = useRef<HTMLAnchorElement>(null)
  const file = useResumeFile(url, link)
  return (
    <a
      ref={link}
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Download My Resume (PDF)"
      onClick={(event) => {
        if (!file) return
        // With no built-in PDF viewer, the new tab would only save a second copy.
        if (navigator.pdfViewerEnabled === false) event.preventDefault()
        save(file)
      }}
      className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium whitespace-nowrap transition-[background-color,transform] duration-150 ease-strong hover:bg-ivory active:scale-[0.98] md:px-7 md:text-base"
    >
      <Download aria-hidden strokeWidth={1.75} className="size-5" />
      Download My Resume
    </a>
  )
}

const FILE_NAME = 'Shreyas_Pawar_Resume.pdf'

function save(file: string) {
  const copy = document.createElement('a')
  copy.href = file
  copy.download = FILE_NAME
  copy.click()
}

/** The PDF as a local address, fetched once the button is within a screen or so of view. */
function useResumeFile(url: string, near: React.RefObject<HTMLElement>) {
  const [file, setFile] = useState<string | null>(null)
  useEffect(() => {
    if (!near.current) return
    const request = new AbortController()
    let local = ''
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        try {
          const response = await fetch(url, { signal: request.signal })
          if (!response.ok) return
          const pdf = await response.blob()
          if (request.signal.aborted) return
          local = URL.createObjectURL(pdf)
          setFile(local)
        } catch {
          // The link itself still opens the PDF.
        }
      },
      { rootMargin: '800px 0px' }
    )
    observer.observe(near.current)
    return () => {
      observer.disconnect()
      request.abort()
      if (local) URL.revokeObjectURL(local)
      setFile(null)
    }
  }, [url, near])
  return file
}
