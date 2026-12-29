import React from 'react'

import { ChapterHeading } from './ChapterHeading'
import { IdeaPath } from './IdeaPath'
import { Passage } from './Passage'
import { HumanStory } from './studio/HumanStory'

export function Studio() {
  return (
    <>
      <Passage to="night" ground="charcoal" className="-mt-14 h-[240px] md:h-[320px] lg:-mt-36 lg:h-[min(420px,52svh)]" />

      <section id="studio" aria-label="The Human + AI Studio" className="relative scroll-mt-[72px] bg-charcoal px-5 pt-20 pb-28 text-white md:px-10 lg:pt-28 lg:pb-52">
        <div className="mx-auto max-w-[1240px]">
          <ChapterHeading name="The Human + AI Studio" dark className="max-w-[900px]">
            I use AI to explore more possibilities, <em>not to think for me.</em>
          </ChapterHeading>

          <IdeaPath />

          <HumanStory />
        </div>
      </section>

      <Passage to="day" ground="charcoal" className="-mt-14 h-[240px] md:h-[320px] lg:-mt-36 lg:h-[min(420px,52svh)]" />
    </>
  )
}
