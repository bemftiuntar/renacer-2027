'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { EASE_TIDE } from './easing'

interface RevealLineProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
  immediate?: boolean
}

export default function RevealLine({
  children,
  delay = 0,
  duration = 0.7,
  className = '',
  immediate = false,
}: RevealLineProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })
  const shouldReveal = immediate || isInView

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={shouldReveal ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{
          duration,
          delay,
          ease: EASE_TIDE,
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
