'use client'

import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

interface CurtainImageProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
}

export default function CurtainImage({ children, className = '' }: CurtainImageProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  // Frame entrance progressive zoom as it scrolls into view
  const { scrollYProgress: enterProgress } = useScroll({
    target: ref,
    offset: ['start 0.96', 'start 0.48'],
  })

  // Continuous inner photo progressive zoom across the full viewport pass
  const { scrollYProgress: passProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const smoothEnter = useSpring(enterProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  })

  const smoothPass = useSpring(passProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  })

  const frameScale = useTransform(smoothEnter, [0, 1], [0.92, 1])
  const frameOpacity = useTransform(smoothEnter, [0, 0.6, 1], [0.3, 0.9, 1])
  const innerScale = useTransform(smoothPass, [0, 1], [1, 1.09])

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={`relative overflow-hidden ${className}`}>
        <div className="absolute inset-0">{children}</div>
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      style={{ scale: frameScale, opacity: frameOpacity }}
      className={`relative overflow-hidden will-change-transform ${className}`}
    >
      <motion.div
        style={{ scale: innerScale }}
        className="absolute inset-0 will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
