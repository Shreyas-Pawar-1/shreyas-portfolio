export type Tool = {
  name: string
  /** One short line, shown when the tool is pointed at. */
  use: string
  /** A shorter name for under the tile. */
  label?: string
  /** Its key in logos.ts, or letters where no official mark is to hand. */
  logo?: string
  letters?: string
}

type Stage = { name: string; drawing: 'plan' | 'design' | 'build'; skills: string; tools: Tool[] }

export const stages: Stage[] = [
  {
    name: 'Plan',
    drawing: 'plan',
    skills: 'Information architecture, user flows and journeys',
    tools: [
      { name: 'Miro', logo: 'miro', use: 'mapping ideas and journeys' },
      { name: 'FigJam', letters: 'FJ', use: 'quick flows and sticky notes' },
      { name: 'Notion', logo: 'notion', use: 'notes and project plans' },
      { name: 'Google Workspace', logo: 'google', use: 'docs, sheets and feedback' },
    ],
  },
  {
    name: 'Design',
    drawing: 'design',
    skills: 'Interaction design, wireframing, prototyping and design systems',
    tools: [
      { name: 'Figma', logo: 'figma', use: 'wireframes, prototypes and final interfaces' },
      { name: 'Adobe XD', logo: 'adobexd', use: 'screens and clickable flows' },
      { name: 'ProtoPie', letters: 'Pp', use: 'detailed interactions' },
      { name: 'Photoshop', logo: 'adobephotoshop', use: 'image editing' },
      { name: 'Illustrator', logo: 'adobeillustrator', use: 'icons and vector artwork' },
      { name: 'InDesign', logo: 'adobeindesign', use: 'page and print layouts' },
      { name: 'Canva', logo: 'canva', use: 'quick visual content' },
    ],
  },
  {
    name: 'Build',
    drawing: 'build',
    skills: 'Responsive design',
    tools: [
      { name: 'Wix Studio', logo: 'wix', use: 'live sites, including Curtis Campers' },
      { name: 'Webflow', logo: 'webflow', use: 'responsive websites' },
      { name: 'Framer', logo: 'framer', use: 'interactive websites' },
      { name: 'HTML', logo: 'html5', use: 'page structure' },
      { name: 'CSS', logo: 'css3', use: 'layout and styling' },
      { name: 'JavaScript (basic)', label: 'JavaScript', logo: 'javascript', use: 'small interactions' },
    ],
  },
]

export const ai: { skills: string; tools: Tool[] } = {
  skills: 'Helps me explore at every stage',
  tools: [
    { name: 'ChatGPT', logo: 'openai', use: 'early ideas and wording' },
    { name: 'Claude', logo: 'claude', use: 'exploring structure and content' },
    { name: 'Magic Patterns AI', label: 'Magic Patterns', letters: 'MP', use: 'early interface ideas' },
    { name: 'Genspark', letters: 'Gs', use: 'finding references' },
    { name: 'Runway AI', label: 'Runway', logo: 'runway', use: 'moving-image concepts' },
  ],
}
