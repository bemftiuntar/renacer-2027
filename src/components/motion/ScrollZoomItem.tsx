'use client'

import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

interface ScrollZoomItemProps {
  children: React.ReactNode
  className?: string
  fromScale?: number
  yOffset?: number
}

export default function ScrollZoomItem({
  children,
  className = '',
  fromScale = 0.93,
  yOffset = 22,
}: ScrollZoomItemProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.96', 'start 0.52'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  })

  const scale = useTransform(smooth, [0, 1], [fromScale, 1])
  const opacity = useTransform(smooth, [0, 0.65, 1], [0.28, 0.88, 1])
  const y = useTransform(smooth, [0, 1], [yOffset, 0])

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  )
}
