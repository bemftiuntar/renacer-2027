'use client'

import React from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

interface NarrativeThreadProps {
  chapters?: ReadonlyArray<{ id: string; number: string; label: string }>
}

const DEFAULT_CHAPTERS = [
  { id: 'bab-prolog', number: '01', label: 'Prolog' },
  { id: 'bab-konteks', number: '02', label: 'Konteks' },
  { id: 'bab-perjalanan', number: '03', label: 'Perjalanan' },
  { id: 'bab-makna', number: '04', label: 'Makna' },
  { id: 'bab-berikutnya', number: '05', label: 'Lanjut' },
] as const

export default function NarrativeThread({ chapters = DEFAULT_CHAPTERS }: NarrativeThreadProps) {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  })

  const progress = prefersReducedMotion ? scrollYProgress : smoothProgress

  return (
    <>
      {/* Subtle 1px Top Progress Hairline for Mobile & Tablet */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-[72px] right-0 left-0 z-40 h-px bg-[#C5B947]/15 xl:hidden"
      >
        <motion.div
          style={{ scaleX: progress }}
          className="h-full w-full origin-left bg-[#C5B947]"
        />
      </div>

      {/* Minimal Vertical Editorial Narrative Thread on Desktop Edge */}
      <aside
        aria-label="Progres baca cerita"
        className="pointer-events-none fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        <span className="font-display text-[10px] tracking-[0.18em] text-[#C5B947]/90">
          {chapters[0]?.number ?? '01'}
        </span>

        <div className="relative h-36 w-px overflow-hidden bg-[#C5B947]/25">
          <motion.div
            style={{ scaleY: progress }}
            className="h-full w-full origin-top bg-[#C5B947]"
          />
        </div>

        <span className="font-display text-[10px] tracking-[0.18em] text-[#C5B947]/90">
          {chapters[chapters.length - 1]?.number ?? '05'}
        </span>
      </aside>
    </>
  )
}
