import deepSeaScene from '../../assets/world-deepsea.jpg'
import fnLeisureScene from '../../assets/world-fn.jpg'
import night from '../../assets/night.jpg'
import valetScene from '../../assets/world-valet.jpg'
import { industries, type Industry } from '../industries'
import { deepSeaShot, fnLeisureShot, valetShot } from './shots'

/** The hero's valley at night. The world scenes share its exact composition, so they line up edge to edge. */
export const nightScene = night

/**
 * To swap a project's hero screenshot, change its files in `shots.ts`. It is always shown whole, at its own
 * proportions; `width` and `height` are the file's own size.
 */
export const deepSea: World = {
  name: 'DeepSea AI',
  screenshot: {
    ...deepSeaShot,
    alt: 'DeepSea website hero: "Precision in action" over an aerial view of a cargo ship in port at dusk.',
    width: 1857,
    height: 941,
  },
  category: 'Website UI/UX Design & Experience Strategy',
  industry: industries.deepSea,
  overview:
    'I worked across the website redesign, shaping its information architecture, user flows, navigation, interaction design and responsive experience.',
  chips: ['Information architecture', 'User flows', 'Navigation structure', 'Responsive UI design'],
  challenge:
    'Organising content into clear page hierarchies, with navigation that reflects how visitors look for information.',
  url: 'https://www.deepsea.ai/',
  details: {
    context: 'Project at Brain Quest Consultancy and Training, 2026',
    text: [
      'The work involved organising content into clear page hierarchies and developing navigation that reflects how visitors look for information.',
      'I also carried the UX requirements through into interface designs that maintain consistency across desktop and mobile experiences.',
    ],
    contributions: [
      'Information architecture',
      'Content hierarchy',
      'User flows',
      'Navigation structure',
      'Interaction design',
      'Responsive UI design',
      'Desktop and mobile experience',
    ],
    shows:
      'My ability to structure complex information, design clear navigation systems and translate UX requirements into responsive interfaces.',
  },
  scene: deepSeaScene,
  font: "'Poppins', sans-serif",
  accent: '#93c3ff',
  action: '#62a4fa',
  ink: '#07131f',
  surface: '#14181d',
  tint: 'rgb(14 17 21 / 0.6)',
  focus: '68% 50%',
}

export const valet: World = {
  name: 'Valet Away',
  screenshot: {
    ...valetShot,
    alt: 'Valet Away website hero: "Cleaner Communities. Faster Turns. Less Maintenance Drag." beside a Valet Away truck outside an apartment community.',
    width: 1857,
    height: 940,
  },
  category: 'Website UI/UX Design & User Journey Optimization',
  industry: industries.valet,
  overview:
    'I mapped the journeys people take when looking for services and redesigned the service categories to be easier to scan, understand and navigate.',
  chips: ['User journey mapping', 'Service categorisation', 'Service discovery', 'Wix Studio Interactions'],
  challenge:
    "Conventional map solutions didn't fit the website's visual language or browsing flow, so I created a custom map-like component using Wix Studio Interactions.",
  url: 'https://www.valet-away.com/',
  details: {
    context: 'Website redesign completed during my role at Brain Quest Consultancy and Training, 2026',
    text: [
      'The design direction focused on making service discovery clearer and reducing friction in the journey from browsing services to requesting a quote.',
      "Conventional map options did not fit the website's visual style and flow, and Wix Studio offered limited suitable options. I created a custom map-like interactive component using Wix Studio Interactions only. It presented selected locations and franchise service availability in a focused, visually integrated experience.",
    ],
    contributions: [
      'User journey mapping',
      'Service categorisation',
      'Content organisation',
      'Information hierarchy',
      'Service discovery',
      'Custom map-like interactive experience',
      'Wix Studio Interactions',
    ],
    shows:
      'My ability to identify experience problems, simplify service discovery and develop creative solutions within the capabilities of a website-building platform.',
  },
  scene: valetScene,
  font: "'Inter', sans-serif",
  accent: '#e3b551',
  action: '#e3b551',
  ink: '#0b2a24',
  surface: '#0b3029',
  tint: 'rgb(4 30 24 / 0.4)',
  focus: '62% 50%',
}

export const fnLeisure: World = {
  name: 'FN Leisure Solutions',
  screenshot: {
    ...fnLeisureShot,
    alt: 'FN Leisure Solutions website hero: "Social Competitive Entertainment, Redefined." beside a glass of beer on a games table.',
    width: 1857,
    height: 941,
  },
  category: 'Website UI/UX Design & Digital Experience',
  industry: industries.fnLeisure,
  overview:
    'I conducted competitor research and restructured website content to make services easier to find and understand.',
  chips: ['Competitor research', 'Content restructuring', 'Information architecture', 'Service discoverability'],
  challenge:
    'Bringing solution details, installation examples and credibility sections into one clear, consistent content hierarchy.',
  url: 'https://www.fnleisuresolutions.com/',
  details: {
    context: 'Website design work completed during my role at Brain Quest Consultancy and Training, 2026',
    text: [
      'The information architecture was organised so solution details, installation examples and credibility sections could be discovered within one clear and consistent content hierarchy.',
      'The work focused on improving the organisation and presentation of information while maintaining consistency with the wider website experience.',
    ],
    contributions: [
      'Competitor research',
      'Content restructuring',
      'Information architecture',
      'Service discoverability',
      'Solution presentation',
      'Installation example organisation',
      'Credibility and trust-building sections',
      'Website UI/UX design',
    ],
    shows:
      'My ability to analyse competing experiences, organise business information and create clearer digital experiences for service-oriented businesses.',
  },
  scene: fnLeisureScene,
  font: "'Familjen Grotesk', sans-serif",
  accent: '#ff86f5',
  action: '#8410f5',
  ink: '#ffffff',
  surface: '#1f0c33',
  tint: 'rgb(22 6 38 / 0.6)',
  focus: '66% 50%',
}

export const worlds = [deepSea, valet, fnLeisure]

/** `tint` settles the scene behind its text; `focus` is the crop used when the worlds stack. */
export type World = {
  name: string
  screenshot: { src: string; srcSet: string; alt: string; width: number; height: number }
  category: string
  industry: Industry
  overview: string
  chips: string[]
  challenge: string
  url?: string
  details: { context: string; text: string[]; contributions: string[]; shows: string }
  scene: string
  font: string
  accent: string
  action: string
  ink: string
  surface: string
  tint: string
  focus: string
}
