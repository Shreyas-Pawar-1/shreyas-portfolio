import { industries } from '../industries'
import { deepSea, fnLeisure, valet, type World } from '../worlds/data'
import type { CoverName } from './Cover'
import { curtisShot, enterpryzeShot, momrizeShot, workbookCover, workbookPages } from './shots'

/** Kinds of work, in the content file's own terms. It asks not to sort by client, personal or experiment yet. */
export const kinds = ['Websites', 'Editorial'] as const

/**
 * To give a project its real picture, add `image: { src, srcSet, alt, width, height }`. It replaces the drawn
 * cover and is always shown whole. A project with a `url` is presented as live.
 *
 * Colours come from each project's own picture, and Enterpryze's from its live site.
 */
export const projects: Project[] = [
  featured(deepSea, {
    role: 'Website UX/UI Design & Experience Strategy',
    context: 'Project at Brain Quest Consultancy and Training · 2026',
    about:
      'I redesigned and implemented the DeepSea AI website, shaping its information architecture, navigation, user flows, interaction patterns and responsive experience across desktop and mobile.',
    work: [
      'Website redesign',
      'Information architecture',
      'Content hierarchy',
      'User flows',
      'Navigation structure',
      'Interaction design',
      'Responsive UI design',
      'Website implementation',
    ],
    colours: { card: '#12385f', ink: '#ffffff', a: '#62a4fa', b: '#93c3ff' },
  }),
  featured(valet, {
    role: 'Website UX/UI Design & User Journey Optimization',
    context: 'Website redesign during my role at Brain Quest Consultancy and Training · 2026',
    about:
      'I redesigned the website experience by mapping service-discovery journeys, reorganising service categories and improving how visitors scan, understand and navigate the available services. The project also included a custom map-like interactive experience.',
    work: [
      'User journey mapping',
      'Service categorisation',
      'Information architecture',
      'Content organisation',
      'Information hierarchy',
      'Service discovery',
      'Interactive map-like experience',
      'Wix Studio interactions',
    ],
    colours: { card: '#0d4a3d', ink: '#ffffff', a: '#e3b551', b: '#e3b551' },
  }),
  featured(fnLeisure, {
    role: 'Website UX/UI Design & Digital Experience',
    context: 'Website design work at Brain Quest Consultancy and Training · 2026',
    about:
      'I researched competitors and restructured website content to make services easier to discover, understand and navigate.',
    work: [
      'Competitor research',
      'Content restructuring',
      'Information architecture',
      'Service discoverability',
      'Solution presentation',
      'Installation example organisation',
      'Credibility and trust-building sections',
      'Website UX/UI design',
    ],
    colours: { card: '#3d1463', ink: '#ffffff', a: '#8410f5', b: '#ff86f5' },
  }),
  {
    name: 'Curtis Campers',
    kind: 'Websites',
    type: 'UK campervan rental and booking website',
    tags: industries.curtisCampers.tags,
    role: 'Website Design & Development',
    context: 'UK campervan rental and booking website · Built in Wix Studio',
    about:
      'I personally designed and created every element of this website, including its responsive layouts and booking setup, bringing the complete campervan rental experience together in Wix Studio.',
    work: [
      'Website design',
      'Responsive layouts',
      'Page structure',
      'Booking setup',
      'Wix Studio development',
    ],
    url: 'https://www.curtiscampers.com/',
    image: {
      ...curtisShot,
      alt: 'Curtis Campers website hero: "Freedom Awaits Beyond Every Road" over a campervan parked beside a Highland loch.',
      width: 1857,
      height: 941,
    },
    colours: { card: '#056ba3', ink: '#ffffff', a: '#0680c3', b: '#fedc01' },
  },
  {
    name: 'Momrize',
    kind: 'Websites',
    type: 'Mama wellbeing brand website',
    tags: industries.momrize.tags,
    role: 'Website Design & Wix Studio Development',
    context: 'Mama wellbeing brand website',
    about: 'A website project for a mama wellbeing brand, developed in Wix Studio.',
    work: [
      'Website design',
      'Content presentation',
      'Responsive website development',
    ],
    url: 'https://www.momrize.com/',
    image: {
      ...momrizeShot,
      alt: 'Momrize website page: "Wellbeing Morning for Moms" beside a woman resting on a yoga mat.',
      width: 1857,
      height: 941,
    },
    colours: { card: '#b9c691', ink: '#26301a', a: '#8a9a5b', b: '#fdd06f' },
  },
  {
    name: 'Enterpryze',
    kind: 'Websites',
    type: 'Optimisation and responsiveness',
    tags: industries.enterpryze.tags,
    role: 'Website Optimization & Responsive Design',
    context: 'Website project · 2026',
    about: "I worked on improving the website's responsiveness and overall website experience through optimization.",
    url: 'https://www.enterpryze.com/',
    image: {
      ...enterpryzeShot,
      alt: 'Enterpryze homepage: "Buy better, stock smarter, sell with confidence" above a laptop showing the live business dashboard, with a phone and the Ask Finn assistant beside it.',
      width: 1856,
      height: 940,
    },
    colours: { card: '#b41e8e', ink: '#ffffff', a: '#fbd1e0', b: '#1a1325' },
  },
  {
    name: "Children's Workbook",
    kind: 'Editorial',
    type: 'Editorial and workbook project',
    role: 'Editorial Design & Workbook Layout',
    context: "Children's educational workbook · 2026",
    about:
      "I worked on the editorial design and layout of a children's workbook, developing page compositions and chapter layouts for a structured print publication.",
    work: [
      'Editorial layout',
      'Page composition',
      'Chapter layouts',
      'Typography and content hierarchy',
      'Print layout preparation',
    ],
    image: {
      ...workbookCover,
      alt: 'Workbook cover: a cheerful illustrated hen strides across a sunny meadow, with three small birds behind her.',
      width: 960,
      height: 1359,
    },
    pages: [
      'Contents page: every children\'s right in the workbook, with its focus and page numbers.',
      'Welcome page: Helga the hen waves and introduces the book in a speech bubble.',
      'Character page: Helga\'s three hen friends, Frieda, Lotte and Wilma, stand in a meadow.',
      'Lesson page: Helga explains in a speech bubble what children\'s rights are.',
    ].map((alt, i) => ({ ...workbookPages[i], alt, width: 960, height: 1359 })),
    colours: { card: '#f6dc8c', ink: '#3b2a1c', a: '#45763f', b: '#e63b43' },
  },
]

/** The Multiverse's three share its name, card line, industry, link and screenshot. Their popup copy is the gallery's own. */
function featured(world: World, popup: Pick<Project, 'role' | 'context' | 'about' | 'work' | 'colours'>): Project {
  return {
    name: world.name,
    kind: 'Websites',
    type: world.category,
    tags: world.industry.tags,
    url: world.url,
    image: world.screenshot,
    ...popup,
  }
}

export type Kind = (typeof kinds)[number]

/** `card` and `ink` are the ground and its text; `a` and `b` paint the cover. */
export type Colours = { card: string; ink: string; a: string; b: string }

export type Picture = { src: string; srcSet: string; alt: string; width: number; height: number }

export type Project = {
  name: string
  kind: Kind
  /** The line under the name on the card. */
  type: string
  /** The website's industry, on the card. Printed work has none. */
  tags?: string[]
  /** The popup's own copy, from here to `work`. */
  role: string
  context?: string
  about: string
  /** Left out when there is no confirmed list, and the popup drops the section. */
  work?: string[]
  url?: string
  image?: Picture
  /** Inside pages of a printed piece. They fan out behind the cover and can be leafed through once open. */
  pages?: Picture[]
  cover?: CoverName
  colours: Colours
}
