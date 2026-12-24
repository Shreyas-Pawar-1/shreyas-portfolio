import React from 'react'

export type CoverName = 'sizes'

/** A flat poster in the project's own colours. It is plainly a drawing, never a stand-in for a screenshot. */
export function Cover({ name }: { name: CoverName }) {
  return (
    <svg aria-hidden viewBox="0 0 560 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
      {covers[name]}
    </svg>
  )
}

/** One arrangement of blocks settling into three widths. */
const covers: Record<CoverName, React.ReactNode> = {
  sizes: (
    <>
      <path d="M0 262H560V300H0Z" fill="var(--b)" />
      <g fill="var(--a)">
        <rect x="42" y="34" width="308" height="228" rx="14" />
        <rect x="368" y="98" width="98" height="164" rx="12" />
        <rect x="482" y="152" width="46" height="110" rx="9" />
      </g>
      <g fill="var(--card)">
        <rect x="62" y="54" width="268" height="88" rx="6" />
        <rect x="380" y="110" width="74" height="54" rx="5" />
        <rect x="489" y="160" width="32" height="30" rx="4" />
      </g>
      <g fill="var(--b)">
        <path d="M62 156h80v86H62zM156 156h80v86h-80zM250 156h80v86h-80z" />
        <path d="M380 174h33v34h-33zM421 174h33v34h-33zM380 216h74v34h-74z" />
        <path d="M489 197h32v14h-32zM489 217h32v14h-32zM489 237h32v14h-32z" />
      </g>
    </>
  ),
}
