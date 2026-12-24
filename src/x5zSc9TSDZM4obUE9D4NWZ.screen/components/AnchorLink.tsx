import React from 'react'

import { goTo } from './sections'

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string }

/** A link to a chapter on this page. It updates the address, so chapters can be shared and Back returns. */
export function AnchorLink({ to, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      href={`#${to}`}
      onClick={(event) => {
        // Opening in a new tab or window stays the browser's.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        onClick?.(event)
        goTo(to)
      }}
    />
  )
}
