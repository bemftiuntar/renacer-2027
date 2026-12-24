'use client'

import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

interface ParallaxFrameProps {
  children: React.ReactNode
  distance?: number
  className?: string
}

export default function ParallaxFrame({
  children,
  distance = 28,
  className = '',
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance])

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={prefersReducedMotion ? undefined : { y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  )
}
