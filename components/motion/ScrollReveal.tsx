'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  fadeIn,
  fadeLeft,
  fadeRight,
  fadeUp,
  scaleIn,
  viewport,
} from '@/lib/motion'
import type { Variants } from 'framer-motion'

const variantsMap = {
  up: fadeUp,
  in: fadeIn,
  left: fadeLeft,
  right: fadeRight,
  scale: scaleIn,
} as const satisfies Record<string, Variants>

type ScrollRevealProps = {
  children: ReactNode
  variant?: keyof typeof variantsMap
  delay?: number
  className?: string
}

export function ScrollReveal({
  children,
  variant = 'up',
  delay = 0,
  className,
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variantsMap[variant]}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}
