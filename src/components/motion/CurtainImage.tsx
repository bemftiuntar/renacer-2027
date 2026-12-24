'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { EASE_TIDE } from './easing'

interface CurtainImageProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
}

export default function CurtainImage({
  children,
  className = '',
  delay = 0,
  duration = 0.85,
}: CurtainImageProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={
          isInView
            ? { clipPath: 'inset(0% 0% 0% 0%)' }
            : { clipPath: 'inset(100% 0% 0% 0%)' }
        }
        transition={{ duration, delay, ease: EASE_TIDE }}
        className="absolute inset-0"
      >
        <motion.div
          initial={{ scale: 1.08 }}
          animate={isInView ? { scale: 1 } : { scale: 1.08 }}
          transition={{ duration: duration * 1.1, delay, ease: EASE_TIDE }}
          className="absolute inset-0"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}
