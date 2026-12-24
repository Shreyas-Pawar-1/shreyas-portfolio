import React, { useEffect, useRef } from 'react'
import { ArrowUpRight, FileText, X } from 'lucide-react'

import { PageViewer } from './PageViewer'
import { paint, Visual } from './ProjectCard'
import type { Project } from './projects'

/** The few facts behind a card. A native modal: it holds focus, closes with Escape and returns to the card. */
export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)

  // The page holds still behind the panel, without shifting as its scrollbar goes.
  useEffect(() => {
    if (!project) return
    dialog.current?.showModal()
    const root = document.documentElement
    const { overflow, paddingRight } = root.style
    const bar = window.innerWidth - root.clientWidth
    root.style.overflow = 'hidden'
    if (bar) root.style.paddingRight = `${bar}px`
    return () => {
      root.style.overflow = overflow
      root.style.paddingRight = paddingRight
    }
  }, [project])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="gallery-project"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      className="m-auto max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[720px] overflow-y-auto overscroll-contain rounded-[24px] bg-ivory text-charcoal transition-[opacity,transform] duration-200 ease-strong backdrop:bg-black/60 motion-reduce:transition-none starting:open:scale-[0.97] starting:open:opacity-0"
    >
      {project && (
        <>
          <div className="sticky top-0 z-10 h-0">
            <button
              type="button"
              aria-label="Close project"
              onClick={() => dialog.current?.close()}
              className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full border border-charcoal bg-white transition-colors duration-150 ease-strong hover:bg-charcoal hover:text-white"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <div style={paint(project)} className="bg-(--card) pt-[68px] text-(--ink)">
            {project.image && project.pages ? (
              <PageViewer name={project.name} pages={[project.image, ...project.pages]} />
            ) : (
              <Visual project={project} className={project.image ? '' : 'h-[200px] md:h-[370px]'} />
            )}
          </div>

          <div className="p-6 md:p-8">
            <h3 id="gallery-project" className="font-display text-[36px] leading-none font-semibold md:text-[44px]">
              {project.name}
            </h3>
            <p className="mt-3 text-base leading-normal font-semibold">{project.role}</p>
            {project.context && <p className="text-[15px] leading-normal text-charcoal/75">{project.context}</p>}
            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed">{project.about}</p>
            {project.work && project.work.length > 0 && (
              <>
                <h4 className="mt-6 text-base font-semibold">Areas of work</h4>
                <ul className="mt-2 grid gap-x-8 text-[15px] leading-snug sm:grid-cols-2">
                  {project.work.map((item) => (
                    <li key={item} className="border-t border-line py-2.5">
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="mt-6 flex items-start gap-2 text-base leading-snug font-medium">
              <FileText aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0" />
              Project overview
            </p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex h-12 items-center gap-2 rounded-full bg-orange px-6 text-[15px] font-semibold whitespace-nowrap transition-colors duration-150 ease-strong hover:bg-[#ff8038]"
              >
                Visit live site
                <span className="sr-only">: {project.name} (opens in a new tab)</span>
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            )}
          </div>
        </>
      )}
    </dialog>
  )
}
