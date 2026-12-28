import React from 'react'
import ScrollScrubQuote from '@/components/motion/ScrollScrubQuote'
import ScrollZoomItem from '@/components/motion/ScrollZoomItem'

interface TaglineReflectionSectionProps {
  quote: string
  reflectionNote: string
}

export default function TaglineReflectionSection({
  quote,
  reflectionNote,
}: TaglineReflectionSectionProps) {
  return (
    <section
      id="bab-makna"
      aria-label="Makna Renacer"
      className="border-t border-[#153B2D]/12 bg-[#153B2D] py-20 text-[#F2E9CE] md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <ScrollZoomItem
          fromScale={0.92}
          yOffset={20}
          className="mx-auto max-w-4xl border-y border-[#F2E9CE]/14 px-4 py-14 text-center sm:px-10 md:py-20"
        >
          <div className="flex flex-col items-center gap-6">
            <ScrollScrubQuote
              quote={quote}
              className="font-display text-2xl font-bold leading-[1.15] tracking-[0.02em] sm:text-4xl md:text-5xl"
            />

            <p className="max-w-xl text-sm leading-relaxed text-[#F2E9CE]/76 sm:text-base">
              {reflectionNote}
            </p>
          </div>
        </ScrollZoomItem>
      </div>
    </section>
  )
}
