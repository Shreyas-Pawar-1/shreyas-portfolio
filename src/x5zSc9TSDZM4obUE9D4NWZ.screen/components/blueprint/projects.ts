/** The Brain Quest projects shown on the timeline, by start date. Only starts are recorded. */
export const projects = [
  { name: 'DeepSea AI', start: '2026-01-01' },
  { name: 'Enterpryze', start: '2026-02-05' },
  { name: 'FN Leisure Solutions', start: '2026-04-10' },
  { name: 'Valet Away', start: '2026-04-30' },
  { name: 'Curtis Campers', start: '2026-06-22' },
  { name: 'Momrize', start: '2026-07-09' },
  { name: "Children's Workbook", start: '2026-08-06' },
]

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const parts = (iso: string) => iso.split('-').map(Number)

/** Months since the start of January 2026, with the day as a fraction of its month. */
export function monthsIn(iso: string) {
  const [year, month, day] = parts(iso)
  return month - 1 + (day - 1) / new Date(year, month, 0).getDate()
}

/** "05 Feb 2026", which reads the same everywhere. */
export function formatDate(iso: string) {
  const [year, month] = parts(iso)
  return `${iso.slice(8)} ${MONTHS[month - 1]} ${year}`
}
