import React from 'react'

import Home from '../x5zSc9TSDZM4obUE9D4NWZ.screen'

import { useSiteHead } from './components/useSiteHead'

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export default function Prototype() {
  useSiteHead()
  return <Home />
}
