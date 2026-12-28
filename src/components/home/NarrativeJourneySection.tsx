'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import type { ActivityItem } from '@/data/fallbackHomeData'
import { EASE_TIDE } from '@/components/motion/easing'
import CurtainImage from '@/components/motion/CurtainImage'
import ScrollZoomItem from '@/components/motion/ScrollZoomItem'

interface NarrativeJourneySectionProps {
  headline: string
  ctaLabel: string
  ctaHref: string
  activities: ActivityItem[]
}

export default function NarrativeJourneySection({
  headline,
  ctaLabel,
  ctaHref,
  activities,
}: NarrativeJourneySectionProps) {
  const sorted = [...activities].sort((a, b) => a.order - b.order)
  const climaxActivity = sorted.find((item) => item.isClimax) ?? null
  const indexActivities = climaxActivity
    ? sorted.filter((item) => item.id !== climaxActivity.id)
    : sorted

  const [activeId, setActiveId] = useState<string>(indexActivities[0]?.id ?? '')
  const activeActivity =
    indexActivities.find((item) => item.id === activeId) ?? indexActivities[0]

  return (
    <div id="bab-perjalanan" className="scroll-mt-[72px]">
      {/* PART A — Distilled Activity Index on Light Warm Cream (#F7F1DF) */}
      <section
        aria-labelledby="journey-intro-heading"
        className="border-t border-[#153B2D]/12 bg-[#F7F1DF] py-20 text-[#153B2D] md:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ScrollZoomItem fromScale={0.95} yOffset={16} className="mb-12 max-w-3xl">
            <h2
              id="journey-intro-heading"
              className="font-display text-2xl font-normal leading-[1.18] tracking-[0.01em] text-[#153B2D] sm:text-3xl md:text-[36px]"
            >
              {headline}
            </h2>
          </ScrollZoomItem>

          {indexActivities.length === 0 && !climaxActivity ? (
            <ScrollZoomItem className="rounded-2xl border border-[#153B2D]/14 bg-[#F2E9CE]/75 px-6 py-12 text-center sm:px-10">
              <p className="text-sm text-[#153B2D]/80 sm:text-base">
                Belum ada kegiatan yang ditambahkan. Isi daftar kegiatan melalui panel Payload CMS.
              </p>
            </ScrollZoomItem>
          ) : (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="flex flex-col lg:col-span-7">
                <div className="divide-y divide-[#153B2D]/12 border-y border-[#153B2D]/12">
                  {indexActivities.map((item, idx) => {
                    const num = String(idx + 1).padStart(2, '0')
                    const isSelected = activeActivity?.id === item.id

                    return (
                      <ScrollZoomItem key={item.id} fromScale={0.96} yOffset={14}>
                        <article
                          onMouseEnter={() => setActiveId(item.id)}
                          onFocus={() => setActiveId(item.id)}
                          onClick={() => setActiveId(item.id)}
                          tabIndex={0}
                          className={`group cursor-pointer py-6 transition-opacity duration-150 focus-visible:outline-none ${
                            isSelected ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                          }`}
                        >
                          <div className="flex items-baseline gap-4 sm:gap-6">
                            <span
                              className={`w-6 shrink-0 text-sm font-semibold tabular-nums transition-colors duration-150 ${
                                isSelected ? 'text-[#356044]' : 'text-[#153B2D]/40'
                              }`}
                            >
                              {num}
                            </span>

                            <div className="flex flex-1 flex-col gap-1.5">
                              <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#525E2D] tabular-nums">
                                <span className="font-semibold text-[#356044]">
                                  {item.category}
                                </span>
                                {item.date && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span>{item.date}</span>
                                  </>
                                )}
                              </div>

                              <h3 className="text-lg font-semibold leading-snug text-[#153B2D] sm:text-xl">
                                {item.title}
                              </h3>

                              <p className="text-sm leading-relaxed text-[#153B2D]/78">
                                {item.shortDescription}
                              </p>

                              {/* Mobile Inline Photo */}
                              {item.photoUrl && (
                                <div className="mt-3 lg:hidden">
                                  <CurtainImage className="aspect-[16/10] w-full rounded-2xl bg-[#E5DABA] ring-1 ring-inset ring-[#153B2D]/12">
                                    <Image
                                      src={item.photoUrl}
                                      alt={item.photoAlt || item.title}
                                      fill
                                      sizes="100vw"
                                      className="object-cover"
                                    />
                                  </CurtainImage>
                                </div>
                              )}
                            </div>
                          </div>
                        </article>
                      </ScrollZoomItem>
                    )
                  })}
                </div>

                {!climaxActivity && ctaLabel && (
                  <div className="mt-8">
                    <Link
                      href={ctaHref}
                      className="group inline-flex items-center gap-2 rounded-lg bg-[#153B2D] px-4 py-2.5 text-sm font-medium text-[#F2E9CE] transition-colors duration-150 hover:bg-[#1E4F3D]"
                    >
                      <span>{ctaLabel}</span>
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
                        className="text-[#F2E9CE]/80 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-white"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                )}
              </div>

              {/* Right Column (Desktop Only): Sticky Crossfading Photo Frame */}
              <div className="hidden lg:col-span-5 lg:block">
                <ScrollZoomItem className="sticky top-28 flex flex-col gap-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#E5DABA] ring-1 ring-inset ring-[#153B2D]/12">
                    <AnimatePresence mode="wait">
                      {activeActivity && (
                        <motion.div
                          key={activeActivity.id}
                          initial={{ opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.32, ease: EASE_TIDE }}
                          className="relative h-full w-full"
                        >
                          {activeActivity.photoUrl && (
                            <Image
                              src={activeActivity.photoUrl}
                              alt={activeActivity.photoAlt || activeActivity.title}
                              fill
                              sizes="40vw"
                              className="object-cover"
                            />
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {activeActivity && (
                    <div className="flex items-baseline justify-between gap-4 px-0.5 text-xs text-[#525E2D]">
                      <span className="font-semibold text-[#153B2D]">{activeActivity.title}</span>
                      <span className="text-right">{activeActivity.location}</span>
                    </div>
                  )}
                </ScrollZoomItem>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PART B — Optional Highlight Activity on Warm Cream (#F2E9CE) */}
      {climaxActivity && (
        <section
          aria-labelledby="climax-festival-heading"
          className="border-t border-[#153B2D]/12 bg-[#F2E9CE] py-20 text-[#153B2D] md:py-28"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <ScrollZoomItem
              fromScale={0.95}
              yOffset={16}
              className="mb-8 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between"
            >
              <h2
                id="climax-festival-heading"
                className="font-display text-2xl font-normal leading-[1.15] tracking-[0.01em] text-[#153B2D] sm:text-4xl"
              >
                {climaxActivity.title}
              </h2>

              <span className="text-sm text-[#525E2D] tabular-nums">
                {climaxActivity.date}
                {climaxActivity.location ? ` · ${climaxActivity.location}` : ''}
              </span>
            </ScrollZoomItem>

            <CurtainImage className="aspect-[16/9] w-full rounded-2xl bg-[#E5DABA] ring-1 ring-inset ring-[#153B2D]/12">
              {climaxActivity.photoUrl && (
                <Image
                  src={climaxActivity.photoUrl}
                  alt={climaxActivity.photoAlt || climaxActivity.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              )}
            </CurtainImage>

            <ScrollZoomItem
              fromScale={0.96}
              yOffset={14}
              className="mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
            >
              <p className="max-w-2xl text-[15px] leading-relaxed text-[#153B2D]/82 sm:text-base">
                {climaxActivity.fullDescription || climaxActivity.shortDescription}
              </p>

              {ctaLabel && (
                <Link
                  href={ctaHref}
                  className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#153B2D] px-4 py-2.5 text-sm font-medium text-[#F2E9CE] transition-colors duration-150 hover:bg-[#1E4F3D]"
                >
                  <span>{ctaLabel}</span>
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
                    className="text-[#F2E9CE]/80 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-white"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              )}
            </ScrollZoomItem>
          </div>
        </section>
      )}
    </div>
  )
}
