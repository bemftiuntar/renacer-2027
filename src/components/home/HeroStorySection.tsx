'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import RenacerLogoMark from '@/components/layout/RenacerLogoMark'
import RevealLine from '@/components/motion/RevealLine'

interface HeroStorySectionProps {
  narrativeLead: string
  scrollCueLabel: string
}

export default function HeroStorySection({ narrativeLead, scrollCueLabel }: HeroStorySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  })

  const bgScale = useTransform(smoothScroll, [0, 1], [1, 1.13])

  return (
    <section
      ref={sectionRef}
      id="bab-prolog"
      aria-labelledby="hero-story-heading"
      className="relative z-10 flex min-h-[88svh] items-end overflow-hidden bg-[#153B2D] pt-28 pb-16 text-[#F2E9CE] md:pb-24"
    >
      {/* Full-bleed Dawn Village Scene Hero with Progressive Scroll Zoom */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.div
          style={prefersReducedMotion ? undefined : { scale: bgScale }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/assets/images/hero-image.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#153B2D]/35 via-[#153B2D]/18 to-[#153B2D]/90" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 pt-8 lg:flex-row lg:items-end lg:gap-12">
          <div className="flex max-w-xl flex-col items-start gap-6">
            <h1 id="hero-story-heading" className="sr-only">
              Renacer — Desa Binaan FTI Untar 2027
            </h1>

            <RenacerLogoMark size="hero" priority />

            <RevealLine immediate delay={0.08}>
              <p className="text-lg leading-relaxed text-[#F2E9CE]/92 sm:text-xl">
                {narrativeLead}
              </p>
            </RevealLine>
          </div>

          <a
            href="#bab-konteks"
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg border border-[#F2E9CE]/20 bg-[#153B2D]/55 px-4 py-2.5 text-sm font-medium text-[#F2E9CE] backdrop-blur-sm transition-colors duration-150 hover:border-[#C5B947]/60 hover:text-white"
          >
            <span>{scrollCueLabel}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-[#F2E9CE]/75 transition-transform duration-200 ease-out group-hover:translate-y-0.5 group-hover:text-white"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
