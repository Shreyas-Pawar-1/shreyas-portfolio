import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

import { Equation } from './Equation'
import { Intro } from './Intro'
import { Reveal } from './Reveal'
import { StoryMap } from './StoryMap'

/** A sheet that rises over the pinned hero. Its first 40px overlap it, so the photo shows behind the corners. */
export function About() {
  const reduced = useReducedMotion()
  const sheet = useRef<HTMLElement>(null)
  // The corners ease square over the last stretch, as the sheet settles under the 72px header.
  const { scrollYProgress } = useScroll({ target: sheet, offset: ['start 0.4', 'start 72px'] })
  const radius = useTransform(scrollYProgress, [0, 1], reduced ? [36, 36] : [36, 0])

  return (
    <motion.section
      ref={sheet}
      id="about"
      style={{ borderTopLeftRadius: radius, borderTopRightRadius: radius }}
      className="relative z-10 -mt-10 scroll-mt-[72px] bg-ivory pt-12 pb-28 shadow-[0_-14px_36px_-10px_rgb(25_24_23/0.14)] lg:pt-4 lg:pb-52"
    >
      <Intro />

      <div className="mx-auto mt-16 max-w-[1320px] space-y-20 px-5 md:px-10 lg:mt-20 lg:space-y-32">
        <Reveal>
          <StoryMap />
        </Reveal>

        <Reveal>
          <Equation />
        </Reveal>
      </div>
    </motion.section>
  )
}
