import React from 'react'
import Image from 'next/image'
import type { EditorialPhoto } from '@/data/fallbackHomeData'
import CurtainImage from '@/components/motion/CurtainImage'
import ScrollZoomItem from '@/components/motion/ScrollZoomItem'

interface BridgeContextSectionProps {
  headline: string
  storyParagraphs: string[]
  photos: EditorialPhoto[]
}

export default function BridgeContextSection({
  headline,
  storyParagraphs,
  photos,
}: BridgeContextSectionProps) {
  const primaryPhoto = photos[0]

  return (
    <section
      id="bab-konteks"
      aria-labelledby="bridge-context-heading"
      className="relative z-0 scroll-mt-[72px] bg-[#F2E9CE] py-20 text-[#153B2D] md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Narrative (6 cols) */}
          <ScrollZoomItem fromScale={0.95} yOffset={18} className="flex flex-col gap-5 lg:col-span-6">
            <h2
              id="bridge-context-heading"
              className="font-display text-2xl font-normal leading-[1.18] tracking-[0.01em] text-[#153B2D] sm:text-3xl md:text-[34px]"
            >
              {headline}
            </h2>

            <div className="flex flex-col gap-4">
              {storyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-relaxed text-[#153B2D]/82 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </ScrollZoomItem>

          {/* Right Single Balanced Photo with Progressive Scroll Zoom (6 cols) */}
          {primaryPhoto && (
            <figure className="flex flex-col gap-2.5 lg:col-span-6">
              <CurtainImage className="aspect-[4/3] w-full rounded-2xl bg-[#E5DABA] ring-1 ring-inset ring-[#153B2D]/12">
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
              {primaryPhoto.caption && (
                <figcaption className="px-0.5 text-xs text-[#525E2D]">
                  {primaryPhoto.caption}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </div>
    </section>
  )
}
