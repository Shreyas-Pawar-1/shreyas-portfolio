import { Compass, Footprints, Sprout, Tent, type LucideIcon } from 'lucide-react'

export type CareerStop = {
  name: string
  kind: 'Education' | 'Employment'
  dates: string
  detail: string
  icon: LucideIcon
  /** Where it sits across the lane, 0 to 1. */
  x: number
  /** The trail left after it, before the next stop. */
  space: string
  points?: string[]
  hasProjects?: boolean
}

/** In the order they began. useTrail draws its lines between these four, so keep the two in step. */
export const stops: CareerStop[] = [
  {
    name: 'B.Sc. in Agriculture',
    kind: 'Education',
    dates: '2020–2024',
    detail: 'Degree',
    icon: Sprout,
    x: 0.1,
    space: 'pb-20 lg:pb-[320px]',
  },
  {
    name: 'UI/UX & Product Design Executive Program',
    kind: 'Education',
    dates: '2024–2025',
    detail: 'Certificate course, Skillto Education Platform',
    icon: Compass,
    x: 0.35,
    space: 'pb-28 lg:pb-[200px]',
    points: [
      'User research, wireframing, prototyping and usability testing',
      'Design thinking and human-centred design',
      'Interaction design, responsive design and design systems',
    ],
  },
  {
    name: 'Skillto',
    kind: 'Employment',
    dates: 'Nov 2024 – Sep 2025',
    detail: 'UI/UX Design Intern, remote',
    icon: Footprints,
    x: 0.8,
    space: 'pb-32 lg:pb-[280px]',
    points: [
      'User research, interviews, usability testing and heuristic evaluation',
      'Wireframes, interactive prototypes and high-fidelity design in Figma',
      'Design systems, component libraries and visual standards',
      'Working with product, business and development teams',
    ],
  },
  {
    name: 'Brain Quest Consultancy and Training',
    kind: 'Employment',
    dates: 'Dec 2025 – Oct 2026',
    detail: 'UI/UX Designer & Wix Studio Designer, remote',
    icon: Tent,
    x: 0.3,
    space: '',
    points: [
      'Translating business requirements into user journeys, flows and responsive interfaces',
      'Applying journey mapping and information architecture to navigation and content',
      'Creating wireframes, prototypes and high-fidelity designs',
      'Implementing responsive designs and reusable components',
    ],
    hasProjects: true,
  },
]
