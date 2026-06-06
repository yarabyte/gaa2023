'use client'

import { useEffect, useRef } from 'react'

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
}

export function AnimatedCounter({ value, prefix = '', suffix = '', duration = 2000 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const hasStarted = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true
          animateCounter()
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  const animateCounter = () => {
    if (!ref.current) return

    let current = 0
    const increment = value / (duration / 16)
    const interval = setInterval(() => {
      current += increment
      if (current >= value) {
        current = value
        clearInterval(interval)
      }
      ref.current!.textContent = `${prefix}${Math.floor(current).toLocaleString()}${suffix}`
    }, 16)
  }

  return <span ref={ref}>{prefix}0{suffix}</span>
}
