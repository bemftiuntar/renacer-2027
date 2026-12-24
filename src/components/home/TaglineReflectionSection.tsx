import React from 'react'
import ScrollScrubQuote from '@/components/motion/ScrollScrubQuote'

interface TaglineReflectionSectionProps {
  eyebrow: string
  quote: string
  reflectionNote: string
}

export default function TaglineReflectionSection({
  eyebrow,
  quote,
  reflectionNote,
}: TaglineReflectionSectionProps) {
  return (
    <section
      id="bab-makna"
      aria-label="Gema Makna Renacer"
      className="rn-grain bg-[#153B2D] py-24 text-[#F2E9CE] md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto max-w-4xl border-y border-[#C5B947]/35 px-4 py-16 text-center sm:px-10 md:py-24">
          <div className="flex flex-col items-center gap-8">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C5B947]">
              {eyebrow}
            </span>

            <ScrollScrubQuote
              quote={quote}
              className="font-display text-3xl font-bold leading-[1.12] tracking-[0.02em] sm:text-4xl md:text-5xl"
            />

            <p className="max-w-xl text-sm leading-relaxed text-[#F2E9CE]/78 sm:text-base">
              {reflectionNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
