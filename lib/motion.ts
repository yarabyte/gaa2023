import type { Transition, Variants } from 'framer-motion'

export const easeOut = [0.22, 1, 0.36, 1] as const

export const viewport = {
  once: true,
  margin: '-10% 0px -8% 0px' as const,
  amount: 0.2 as const,
}

export const transition = {
  smooth: { duration: 0.75, ease: easeOut } satisfies Transition,
  slow: { duration: 0.9, ease: easeOut } satisfies Transition,
  spring: { type: 'spring', stiffness: 90, damping: 18 } satisfies Transition,
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: transition.smooth,
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: transition.smooth,
  },
}

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -48, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: transition.slow,
  },
}

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 48, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: transition.slow,
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: transition.slow,
  },
}

export const lineGrow: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: easeOut, delay: 0.2 },
  },
}
