'use client'

import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

interface ScrubWordProps {
  word: string
  range: [number, number]
  progress: MotionValue<number>
  reduced: boolean
}

function ScrubWord({ word, range, progress, reduced }: ScrubWordProps) {
  const opacity = useTransform(progress, range, [0.18, 1])

  return (
    <motion.span style={{ opacity: reduced ? 1 : opacity }} className="inline-block text-[#E9D477]">
      {word}
    </motion.span>
  )
}

interface ScrollScrubQuoteProps {
  quote: string
  className?: string
}

export default function ScrollScrubQuote({ quote, className = '' }: ScrollScrubQuoteProps) {
  const containerRef = useRef<HTMLQuoteElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'center 0.45'],
  })

  const words = quote.trim().split(/\s+/)

  return (
    <blockquote
      ref={containerRef}
      aria-label={quote}
      className={`relative flex flex-wrap items-baseline justify-center gap-x-[0.28em] gap-y-2 ${className}`}
    >
      <span aria-hidden="true" className="text-[#C5B947]/70">
        &ldquo;
      </span>
      {words.map((word, index) => {
        const start = index / words.length
        const end = Math.min(start + 1 / words.length, 1)
        return (
          <ScrubWord
            key={`${word}-${index}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
            reduced={Boolean(prefersReducedMotion)}
          />
        )
      })}
      <span aria-hidden="true" className="text-[#C5B947]/70">
        &rdquo;
      </span>
    </blockquote>
  )
}
