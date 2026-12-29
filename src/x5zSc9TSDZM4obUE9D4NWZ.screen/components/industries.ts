/**
 * Who each website serves: the one source for the Gallery's cards and the Multiverse's project details.
 * `context` is written for the three worlds, whose details have room for it.
 */
export const industries = {
  deepSea: {
    tags: ['Maritime Technology', 'AI & Data', 'B2B SaaS'],
    context: 'AI-powered vessel intelligence, fleet performance monitoring and voyage optimisation.',
  },
  valet: {
    tags: ['Property Services', 'Facility Operations', 'B2B Website'],
    context: 'Multifamily property services, waste removal, property maintenance and operational support.',
  },
  fnLeisure: {
    tags: ['Entertainment', 'Interactive Attractions', 'B2B Website'],
    context: 'Social competitive entertainment, interactive attractions and entertainment venue solutions.',
  },
  curtisCampers: { tags: ['Travel & Tourism', 'Campervan Rental', 'Booking Experience'] },
  momrize: { tags: ['Wellness', 'Motherhood & Yoga', 'Community'] },
  enterpryze: { tags: ['Enterprise Software', 'Cloud ERP', 'B2B SaaS'] },
}

export type Industry = { tags: string[]; context: string }
