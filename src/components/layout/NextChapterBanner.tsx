'use client'

import React from 'react'
import Link from 'next/link'
import type { NextChapterData } from '@/data/fallbackHomeData'
import RevealLine from '@/components/motion/RevealLine'

interface NextChapterBannerProps {
  data: NextChapterData
  id?: string
}

export default function NextChapterBanner({ data, id }: NextChapterBannerProps) {
  return (
    <section
      id={id}
      aria-labelledby="next-chapter-heading"
      className="rn-grain relative overflow-hidden border-t border-[#C5B947]/25 bg-gradient-to-b from-[#153B2D] to-[#234B3A] py-20 text-[#F2E9CE] md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        <Link
          href={data.href}
          className="rn-squircle group block rounded-[28px] border border-[#C5B947]/25 bg-[#153B2D]/45 p-8 transition-colors duration-300 hover:border-[#C5B947]/65 hover:bg-[#153B2D]/65 sm:p-12 md:p-16"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
            <div className="flex max-w-2xl flex-col gap-4">
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C5B947]">
                {data.chapterLabel}
              </span>

              <RevealLine>
                <h2
                  id="next-chapter-heading"
                  className="font-display text-2xl font-bold leading-[1.1] tracking-[0.02em] text-[#E9D477] transition-colors duration-200 group-hover:text-white sm:text-3xl md:text-4xl"
                >
                  {data.title}
                </h2>
              </RevealLine>

              <p className="max-w-xl text-sm leading-relaxed text-[#F2E9CE]/80 sm:text-base">
                {data.description}
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-3 border-b border-[#C5B947]/50 pb-1.5 text-sm font-semibold tracking-[0.08em] uppercase text-[#E9D477] transition-colors duration-200 group-hover:border-[#E9D477]">
              <span>{data.ctaLabel}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover:translate-x-2"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </div>
        </Link>
      </div>
    </section>
  )
}
