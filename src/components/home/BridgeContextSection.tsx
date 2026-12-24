import React from 'react'
import Image from 'next/image'
import type { EditorialPhoto } from '@/data/fallbackHomeData'
import RevealLine from '@/components/motion/RevealLine'
import CurtainImage from '@/components/motion/CurtainImage'

interface BridgeContextSectionProps {
  eyebrow: string
  headline: string
  storyParagraphs: string[]
  photos: EditorialPhoto[]
}

export default function BridgeContextSection({
  eyebrow,
  headline,
  storyParagraphs,
  photos,
}: BridgeContextSectionProps) {
  const primaryPhoto = photos[0]

  return (
    <section
      id="bab-konteks"
      aria-labelledby="bridge-context-heading"
      className="rn-grain relative z-0 scroll-mt-[72px] border-t border-[#C5B947]/25 bg-[#F2E9CE] py-16 text-[#153B2D] md:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Narrative (6 cols) */}
          <div className="flex flex-col gap-4 lg:col-span-6 lg:pr-4">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#788746]">
              {eyebrow}
            </span>

            <RevealLine>
              <h2
                id="bridge-context-heading"
                className="font-display text-2xl font-bold leading-[1.12] tracking-[0.02em] text-[#153B2D] sm:text-3xl md:text-[38px]"
              >
                {headline}
              </h2>
            </RevealLine>

            <div className="mt-1 flex flex-col gap-4 border-t border-[#153B2D]/15 pt-5">
              {storyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-[1.75] text-[#153B2D]/82 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right Single Balanced Photo (6 cols) */}
          {primaryPhoto && (
            <figure className="flex flex-col gap-3 lg:col-span-6">
              <CurtainImage className="rn-squircle aspect-[4/3] w-full rounded-[24px] bg-[#153B2D] ring-1 ring-[#153B2D]/12">
                {primaryPhoto.imageUrl && (
                  <Image
                    src={primaryPhoto.imageUrl}
                    alt={primaryPhoto.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
              </CurtainImage>
              <figcaption className="px-1 text-xs tracking-[0.04em] text-[#153B2D]/68">
                {primaryPhoto.caption}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  )
}
