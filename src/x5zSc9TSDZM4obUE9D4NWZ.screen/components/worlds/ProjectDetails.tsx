import React, { useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

import { ProjectTags } from '../ProjectTags'
import type { World } from './data'

/** The longer story. A native modal, so it sits above the moving track, holds focus and closes with Escape. */
export function ProjectDetails({ world }: { world: World }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const title = useId()
  const { name, category, industry, details, overview, url } = world

  // The page holds still behind the panel, without shifting as its scrollbar goes.
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const { overflow, paddingRight } = root.style
    const bar = window.innerWidth - root.clientWidth
    root.style.overflow = 'hidden'
    if (bar) root.style.paddingRight = `${bar}px`
    return () => {
      root.style.overflow = overflow
      root.style.paddingRight = paddingRight
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal()
          setOpen(true)
        }}
        className="h-11 cursor-pointer rounded-full bg-(--action) px-5 text-[15px] font-semibold whitespace-nowrap text-(--ink) transition-[filter,transform] duration-150 ease-strong hover:brightness-115 active:scale-[0.98]"
      >
        Project details
        <span className="sr-only">: {name}</span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={title}
        onClose={() => setOpen(false)}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[920px] overflow-y-auto overscroll-contain rounded-[20px] bg-(--surface) text-white transition-[opacity,transform] duration-200 ease-strong backdrop:bg-black/70 motion-reduce:transition-none starting:open:scale-[0.97] starting:open:opacity-0"
      >
        <div className="p-6 md:p-9">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h4
                id={title}
                className="text-[28px] leading-[1.05] font-bold tracking-[-0.025em] [font-family:var(--brand)] md:text-[36px]"
              >
                {name}
              </h4>
              <p className="mt-2 text-[15px] leading-normal font-semibold text-(--accent)">{category}</p>
              <p className="text-[15px] leading-normal text-white/85">{details.context}</p>
            </div>
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => dialog.current?.close()}
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/50 transition-colors duration-150 ease-strong hover:bg-white hover:text-(--surface)"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <div className="mt-5">
            <h5 className="font-semibold text-(--accent)">Industry</h5>
            <ProjectTags tags={industry.tags} className="mt-2" />
            <p className="mt-2 text-[15px] leading-normal text-white/85">{industry.context}</p>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12">
            <div className="space-y-4 text-base leading-relaxed">
              <p>{overview}</p>
              {details.text.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div>
              <h5 className="font-semibold text-(--accent)">My contributions</h5>
              <ul className="mt-2 text-[15px]">
                {details.contributions.map((item) => (
                  <li key={item} className="border-b border-white/20 py-2 leading-snug last:border-b-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 border-t border-white/25 pt-5">
            <h5 className="font-semibold text-(--accent)">What this project communicates</h5>
            <p className="mt-1 max-w-[68ch] text-base leading-relaxed">{details.shows}</p>
          </div>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex h-11 items-center gap-1.5 text-[15px] font-semibold underline decoration-(--accent) decoration-2 underline-offset-[6px] transition-colors duration-150 ease-strong hover:text-(--accent)"
            >
              Visit {name}
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          )}
        </div>
      </dialog>
    </>
  )
}
