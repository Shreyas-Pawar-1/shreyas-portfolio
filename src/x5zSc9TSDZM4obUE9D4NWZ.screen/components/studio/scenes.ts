import type React from 'react'

import { Balance, balanceDot } from './art/Balance'
import { Checks, checksDot } from './art/Checks'
import { Person, personDot } from './art/Person'
import { Problem, problemDot } from './art/Problem'
import { SignOff, signOffDot } from './art/SignOff'
import { Sources, sourcesDot } from './art/Sources'
import type { Dot } from './draw'

export type StoryScene = {
  name: string
  title: string
  alt: string
  /** What AI may support here. */
  support: string[]
  /** Lines carrying that support from the foot of the drawing up into it. */
  feeds: string[]
  /** The scene's mark in the progress line, on a 24 grid. */
  mark: string
  Art: (props: { p: number }) => React.ReactElement
  /** Where the human's orange dot is. Each scene starts where the one before ends. */
  dot: (p: number) => Dot
}

export const scenes: StoryScene[] = [
  {
    name: 'Users',
    title: 'Understand real users in their context.',
    alt: 'A dashed outline fills in and becomes a person as their context gathers: short on time, bright light, one hand free, on the move.',
    support: ['Organising research notes'],
    feeds: ['M280 400V376'],
    mark: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 3-7 8-7s8 3 8 7',
    Art: Person,
    dot: personDot,
  },
  {
    name: 'Problem',
    title: 'Define the actual problem.',
    alt: 'Scattered notes. Most drift away, and four scraps come together to ask: what is really in the way?',
    support: ['Early exploration and ideation'],
    feeds: ['M280 400C280 370 130 390 118 350', 'M280 400C280 370 430 390 442 350'],
    mark: 'M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5M8 12h8',
    Art: Problem,
    dot: problemDot,
  },
  {
    name: 'Research',
    title: 'Assess research and verify information.',
    alt: 'Five sources are read one by one. Two are set aside. Three are verified, including an AI draft with a line corrected.',
    support: ['Drafting and refining non-sensitive content'],
    feeds: ['M280 400V292'],
    mark: 'M6 3h12v18H6zM9 12l2 2 4-5',
    Art: Sources,
    dot: sourcesDot,
  },
  {
    name: 'Decisions',
    title: 'Make decisions and weigh trade-offs.',
    alt: 'Three AI-offered options arrive. One is set aside, two sit on a balance, and the orange dot rolls across to tip it toward more clarity.',
    support: ['Alternative structures', 'Visual references', 'Early prototypes'],
    feeds: ['M93.5 400V372', 'M280 400V372', 'M466.5 400V372'],
    mark: 'm2 15 20-6M12 12l-4 9h8zM17 5h.01',
    Art: Balance,
    dot: balanceDot,
  },
  {
    name: 'Quality',
    title: 'Evaluate accessibility, usability and quality.',
    alt: 'A small form is checked. Its contrast, focus order, button size and alignment are each corrected and ticked off.',
    support: ['QA checklists and test ideas'],
    feeds: ['M280 400C280 360 62 400 62 312'],
    mark: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9.5h8v5H8z',
    Art: Checks,
    dot: checksDot,
  },
  {
    name: 'Responsibility',
    title: 'Take responsibility for the experience.',
    alt: 'Pieces from every scene assemble into one finished page, and the orange dot signs it off by hand.',
    support: ['Code explanations, troubleshooting and debugging'],
    feeds: ['M280 400C280 376 66 404 66 330V194', 'M66 164V140H122'],
    mark: 'M3 21h18M4 15c3-8 6-11 8-10s-5 11-2 11 3-5 5-5 0 4 2 4 2-1 3-2',
    Art: SignOff,
    dot: signOffDot,
  },
]
