import React, { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { ChapterHeading } from './ChapterHeading'
import { PageTakingShape } from './PageTakingShape'

export function Process() {
  const [active, setActive] = useState(0)
  return (
    <section id="process" aria-label="Inside the Architecture" className="scroll-mt-[72px] px-5 pt-16 pb-28 md:px-10 lg:pt-28 lg:pb-52" style={{ height: "100%" }}>
      <div className="mx-auto max-w-[1240px]">
        <ChapterHeading name="Inside the Architecture">
          From a problem <em>to something usable.</em>
        </ChapterHeading>
        <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed md:text-lg">
          Follow the same seven pieces from loose notes to a finished page. I adapt the model to the project, so not
          every one follows the same steps.
        </p>

        <div className="mt-10 flex flex-col gap-6 lg:mt-16 lg:grid lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="sticky top-[72px] z-10 -mx-5 bg-ivory px-5 pt-2 pb-2 md:mx-0 md:px-0 lg:static lg:col-span-6">
            <div className="overflow-hidden rounded-[20px] border border-line bg-white">
              <PageTakingShape stage={active} className="mx-auto max-h-[230px] w-full md:max-h-[380px] lg:max-h-none" />
              <div className="flex items-center justify-between gap-4 border-t border-line py-2 pr-2 pl-5 md:py-3 md:pr-3 md:pl-6">
                <p aria-live="polite" className="text-[15px]">
                  <span className="font-semibold">{steps[active].name}</span>
                  <span className="ml-2 text-charcoal/75">
                    {active + 1} of {steps.length}
                  </span>
                </p>
                <div className="flex gap-2">
                  <StepButton label="Previous step" disabled={active === 0} onClick={() => setActive(active - 1)}>
                    <ArrowLeft aria-hidden className="size-4" />
                  </StepButton>
                  <StepButton label="Next step" disabled={active === steps.length - 1} onClick={() => setActive(active + 1)}>
                    <ArrowRight aria-hidden className="size-4" />
                  </StepButton>
                </div>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-6">
            {steps.map((step, i) => <li key={step.name} className="border-t border-line last:border-b">
                <button type="button" aria-pressed={active === i} onClick={() => setActive(i)} className="group grid w-full scroll-mt-[400px] cursor-pointer md:scroll-mt-[540px] lg:scroll-mt-24 grid-cols-[32px_1fr] items-baseline gap-x-3 py-4 text-left md:grid-cols-[40px_160px_1fr] md:py-5">
                  <span className={`flex size-8 items-center justify-center rounded-full border text-sm font-semibold tabular-nums transition-colors duration-150 ease-strong ${active === i ? 'border-orange bg-orange' : 'border-charcoal/30 group-hover:border-charcoal'}`}>
                    {i + 1}
                  </span>
                  <span className={`font-display text-[30px] leading-none font-semibold transition-colors duration-150 ease-strong ${active === i ? 'text-orange-ink' : ''}`}>
                    {step.name}
                  </span>
                  <span className="col-start-2 mt-2 text-base leading-relaxed text-charcoal/80 md:col-start-3 md:mt-0">
                    {step.text}
                  </span>
                </button>
              </li>)}
          </ol>
        </div>
      </div>
    </section>
  )
}

const steps = [
  { name: 'Discover', text: 'Understand the brief, context, users and constraints.' },
  { name: 'Structure', text: 'Clarify the problem, information hierarchy and journey.' },
  { name: 'Design', text: 'Explore layouts, flows, wireframes and visual directions.' },
  { name: 'Prototype', text: 'Make the intended interaction tangible.' },
  { name: 'Build', text: 'Implement the experience in the chosen platform or technology.' },
  { name: 'Refine', text: 'Review the result and improve usability, responsiveness and quality.' },
]

function StepButton({ label, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-charcoal transition-colors duration-150 ease-strong hover:bg-charcoal hover:text-white disabled:pointer-events-none disabled:opacity-35"
      {...rest}
    />
  )
}
