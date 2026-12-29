import React from 'react'

import { CareerTrail } from './blueprint/CareerTrail'
import { Terrain } from './blueprint/Terrain'
import { ChapterHeading } from './ChapterHeading'
import { ResumeLink } from './ResumeLink'

/** The career so far, as one trail that draws itself down the page. */
export function Blueprint({ email, resumeUrl }: { email: string; resumeUrl: string }) {
  return (
    <section id="experience" aria-label="The Architect's Blueprint" className="relative scroll-mt-[72px] px-5 pt-14 pb-24 md:px-10 lg:pt-20 lg:pb-40">
      {/* Warms the ivory into the first light of the closing sky. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-64"
        style={{ background: 'linear-gradient(to bottom, rgb(253 242 241 / 0), rgb(253 242 241))' }}
      />
      <Terrain />
      <div className="relative mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <ChapterHeading name="The Architect's Blueprint" className="lg:col-span-7">
            Strategy, interface <em>and build.</em>
          </ChapterHeading>
          <div className="lg:col-span-5">
            <p className="max-w-[46ch] text-[17px] leading-relaxed">
              I work across experience strategy, interface design and website implementation, from the first user
              journey to the responsive build.
            </p>
            <ResumeLink email={email} url={resumeUrl} className="mt-5 bg-charcoal text-white hover:bg-charcoal/85" />
          </div>
        </div>

        <CareerTrail />

        <div className="mt-14 grid gap-x-16 gap-y-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className="font-display text-[30px] leading-none font-semibold md:text-[34px]">Certifications</h3>
            <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {certifications.map((item) => (
                <li key={item.name} className="flex gap-3 text-base leading-snug font-medium">
                  <span aria-hidden className="mt-1 size-3.5 shrink-0 rounded-full border-2 border-charcoal bg-white" />
                  <span>
                    {item.name}
                    <span className="mt-0.5 block text-[15px] font-normal text-charcoal/75">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h3 className="font-display text-[30px] leading-none font-semibold md:text-[34px]">Languages</h3>
            <ul className="mt-6 space-y-3 text-base leading-snug">
              {languages.map((item) => (
                <li key={item.name} className="flex max-w-[260px] justify-between gap-4">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-[15px] text-charcoal/75">{item.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

const certifications = [
  { name: 'AI Fluency: Framework & Foundations', detail: 'Anthropic, 2025' },
  { name: 'Design Thinking', detail: 'ProApp, 2025' },
  { name: 'Human Interface Guidelines', detail: 'ProApp, 2025' },
  { name: 'Product Design', detail: 'Skillto, 2024–2025' },
  { name: 'Programming', detail: 'Disha Computer Institute, 2024–2025' },
]

const languages = [
  { name: 'Marathi', level: 'Fluent' },
  { name: 'English', level: 'Fluent' },
  { name: 'Hindi', level: 'Fluent' },
]
