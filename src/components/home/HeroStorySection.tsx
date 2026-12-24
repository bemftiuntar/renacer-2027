import React from 'react'
import Image from 'next/image'
import type { EditorialPhoto } from '@/data/fallbackHomeData'
import RenacerLogoMark from '@/components/layout/RenacerLogoMark'
import RevealLine from '@/components/motion/RevealLine'
import ParallaxFrame from '@/components/motion/ParallaxFrame'

interface HeroStorySectionProps {
  eyebrow: string
  narrativeLead: string
  scrollCueLabel: string
  photos: EditorialPhoto[]
}

export default function HeroStorySection({
  eyebrow,
  narrativeLead,
  scrollCueLabel,
  photos,
}: HeroStorySectionProps) {
  const visiblePhotos = photos.slice(0, 3)

  return (
    <section
      id="bab-prolog"
      aria-labelledby="hero-story-heading"
      className="rn-grain relative z-10 bg-[#153B2D] pt-28 pb-16 text-[#F2E9CE] sm:pt-36 md:pt-40 md:pb-24"
    >
      {/* Subtle Dawn Atmospheric Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/assets/images/Gemini_Generated_Image_047f9a3203bbd677.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#153B2D]/85 via-[#153B2D]/78 to-[#153B2D]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Architectural Gold Hairline Header Frame */}
        <div className="border-t border-[#C5B947]/25 pt-10 sm:pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="flex flex-col items-start gap-6 lg:col-span-7">
              <RevealLine immediate delay={0.05}>
                <span className="inline-block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C5B947]">
                  {eyebrow}
                </span>
              </RevealLine>

              <h1 id="hero-story-heading" className="sr-only">
                Renacer — Desa Binaan FTI Untar 2027
              </h1>

              <div className="w-full max-w-[440px]">
                <RenacerLogoMark size="hero" priority />
              </div>

              <RevealLine immediate delay={0.18}>
                <p className="max-w-xl text-lg leading-relaxed text-[#F2E9CE]/90 sm:text-xl">
                  {narrativeLead}
                </p>
              </RevealLine>
            </div>

            <div className="flex flex-col items-start justify-end gap-4 lg:col-span-5 lg:items-end">
              <a
                href="#bab-konteks"
                className="group inline-flex items-center gap-3 border-b border-[#C5B947]/50 pb-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#E9D477] transition-colors duration-200 hover:border-[#E9D477] hover:text-white"
              >
                <span>{scrollCueLabel}</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-y-1"
                >
                  <path d="M12 5v14" />
                  <path d="m19 12-7 7-7-7" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Symmetrical 3-Column Photo Grid with Apple-Style Continuous Rounded Corners */}
        <ParallaxFrame distance={12} className="mt-14 md:mt-20">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {visiblePhotos.map((photo, index) => (
              <figure key={photo.id} className="flex flex-col gap-3">
                <div className="rn-squircle relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#0F2A20] ring-1 ring-inset ring-[#F2E9CE]/18">
                  {photo.imageUrl && (
                    <Image
                      src={photo.imageUrl}
                      alt={photo.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <figcaption className="px-1 text-[11px] tracking-[0.06em] text-[#F2E9CE]/70">
                  0{index + 1} — {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </ParallaxFrame>
      </div>
    </section>
  )
}
