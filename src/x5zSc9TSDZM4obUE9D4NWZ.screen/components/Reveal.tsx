import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/** Settles its content into place the first time it comes into view. */
export function Reveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: reduced ? 0 : 0.3, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}
