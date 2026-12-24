import React from 'react'

import { About } from './components/About'
import { AnchorLink } from './components/AnchorLink'
import { Blueprint } from './components/Blueprint'
import { Closing } from './components/Closing'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { LoadingScreen } from './components/LoadingScreen'
import { Process } from './components/Process'
import { useSectionInAddress } from './components/sections'
import { Studio } from './components/Studio'
import { Toolkit } from './components/Toolkit'
import { Worlds } from './components/Worlds'

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { intro, email, resumeUrl } = { ...args, ...props }
  useSectionInAddress()
  return (
    <div className="relative w-full overflow-x-clip bg-ivory font-sans text-charcoal">
      <LoadingScreen />
      <AnchorLink
        to="main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-charcoal focus:px-5 focus:py-3 focus:text-[15px] focus:font-medium focus:text-white"
      >
        Skip to content
      </AnchorLink>
      <Header />
      <main id="main">
        {/* The hero is pinned only within this block. #home marks where it starts, for links and the menu. */}
        <div className="relative isolate [--hero:900px] md:[--hero:1100px] lg:[--hero:clamp(800px,100svh,1080px)]">
          <div
            id="home"
            role="group"
            aria-label="Introduction"
            className="pointer-events-none absolute inset-x-0 top-0 h-(--hero)"
          />
          <Hero intro={intro} />
          <About />
        </div>
        <Worlds />
        <Process />
        <Studio />
        <Toolkit />
        <Gallery />
        <Blueprint email={email} resumeUrl={resumeUrl} />
      </main>
      <Closing email={email} resumeUrl={resumeUrl} />
    </div>
  )
}

export const args = {
  intro:
    "I'm Shreyas, a UI/UX and Website Designer creating thoughtful digital experiences through human-centred thinking, considered design and purposeful use of AI.",
  email: 'mrshreyaspawar@gmail.com',
  resumeUrl:
    'https://cdn.magicpatterns.com/uploads/7QdALfuDuFfb2vi3NT7yGb/Shreyas_Pawar_-_UI_UX_Designer_Resume.pdf',
}

export const argTypes = {
  intro: { control: 'text' },
  email: { control: 'text' },
  resumeUrl: { control: 'text' },
}
