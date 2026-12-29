import React from 'react'

import { Passage } from './Passage'
import { Backdrop } from './worlds/Backdrop'
import { ContentHierarchy } from './worlds/ContentHierarchy'
import { HierarchySlider } from './worlds/HierarchySlider'
import { Mirrored } from './worlds/Mirrored'
import { Opening } from './worlds/Opening'
import { Panel } from './worlds/Panel'
import { ProjectWorld } from './worlds/ProjectWorld'
import { QuoteJourney } from './worlds/QuoteJourney'
import { WorldsNav } from './worlds/WorldsNav'
import { deepSea, fnLeisure, nightScene, valet } from './worlds/data'
import { Near, useNear } from './worlds/near'
import { landings, useSidewaysScroll } from './worlds/useSidewaysScroll'

/** One night valley, three universes. Scrolling down travels through them sideways, then on down the page. */
export function Worlds() {
  const { section, stage, active, isPinned, jump } = useSidewaysScroll()
  const { mark, near } = useNear()

  /** Tabbing into a world that is off to the side brings it into view. */
  const reach = (panel: number) => (event: React.FocusEvent) => {
    if (panel === active || !isPinned() || !event.target.matches(':focus-visible')) return
    requestAnimationFrame(() => jump(panel, true))
  }

  return (
    <Near.Provider value={near}>
      <div ref={mark}>
      <Passage to="night" ground="sky" className="-mt-14 h-[300px] md:h-[400px] lg:-mt-36 lg:h-[min(520px,62svh)]">
        <Mirrored src={nightScene} edge="above" />
      </Passage>

      <section
        ref={section}
        id="worlds"
        aria-label="The Multiverse"
        className="relative isolate scroll-mt-[72px] bg-[#050b17] text-white pinned:h-[calc(470svh-72px)]"
      >
        {landings.map((at, i) => (
          <span
            key={at}
            aria-hidden
            data-landing={i}
            className="pointer-events-none absolute left-0 hidden size-px scroll-mt-[72px] pinned:block"
            style={{ top: `${at}svh` }}
          />
        ))}

        <div ref={stage} className="pinned:sticky pinned:top-[72px] pinned:h-[calc(100svh-72px)] pinned:overflow-clip">
          <Backdrop />
          <WorldsNav active={active} onJump={jump} />
          <div className="relative flex flex-col pinned:h-full pinned:[transform:translateX(calc(var(--s,0)*-100%))] pinned:flex-row pinned:will-change-transform">
            <Panel index={0} onFocusCapture={reach(0)}>
              <Opening onJump={jump} />
            </Panel>
            <Panel index={1} world={deepSea} onFocusCapture={reach(1)}>
              <ProjectWorld world={deepSea} side="left">
                <HierarchySlider />
              </ProjectWorld>
            </Panel>
            <Panel index={2} world={valet} onFocusCapture={reach(2)}>
              <ProjectWorld world={valet} side="right">
                <QuoteJourney />
              </ProjectWorld>
            </Panel>
            <Panel index={3} world={fnLeisure} onFocusCapture={reach(3)}>
              <ProjectWorld world={fnLeisure} side="left">
                <ContentHierarchy />
              </ProjectWorld>
            </Panel>
          </div>
        </div>
      </section>

      <Passage to="day" ground="plum" className="h-[260px] md:h-[360px] lg:h-[min(460px,56svh)]">
        <Mirrored src={fnLeisure.scene} tint={fnLeisure.tint} edge="below" />
      </Passage>
      </div>
    </Near.Provider>
  )
}
