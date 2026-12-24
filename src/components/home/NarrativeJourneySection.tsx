'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import type { ActivityItem } from '@/data/fallbackHomeData'
import { EASE_TIDE } from '@/components/motion/easing'
import RevealLine from '@/components/motion/RevealLine'
import CurtainImage from '@/components/motion/CurtainImage'

interface NarrativeJourneySectionProps {
  eyebrow: string
  headline: string
  climaxEyebrow: string
  ctaLabel: string
  ctaHref: string
  activities: ActivityItem[]
}

export default function NarrativeJourneySection({
  eyebrow,
  headline,
  climaxEyebrow,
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
      {/* PART A — Flat, CMS-Driven Activity Index on Sand Cream #F2E9CE */}
      <section
        aria-labelledby="journey-intro-heading"
        className="rn-grain border-t border-[#153B2D]/15 bg-[#F2E9CE] py-20 text-[#153B2D] md:py-28"
      >
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          {/* Section Header */}
          <div className="mb-12 max-w-3xl border-b border-[#153B2D]/15 pb-8 md:mb-14">
            {eyebrow && (
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#788746]">
                {eyebrow}
              </span>
            )}
            <RevealLine className="mt-3">
              <h2
                id="journey-intro-heading"
                className="font-display text-3xl font-bold leading-[1.08] tracking-[0.02em] text-[#153B2D] sm:text-4xl md:text-[42px]"
              >
                {headline}
              </h2>
            </RevealLine>
          </div>

          {/* Empty State when CMS activities collection has no entries yet */}
          {indexActivities.length === 0 && !climaxActivity ? (
            <div className="rn-squircle rounded-[24px] border border-[#153B2D]/15 bg-white/45 px-6 py-12 text-center sm:px-10">
              <p className="text-sm font-medium text-[#153B2D]/80 sm:text-base">
                Belum ada kegiatan yang ditambahkan. Isi daftar kegiatan melalui panel Payload CMS.
              </p>
            </div>
          ) : (
            /* Desktop Editorial Interactive Index + Sticky Photo Frame */
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col lg:col-span-7">
              <div className="divide-y divide-[#153B2D]/15 border-b border-[#153B2D]/15">
                {indexActivities.map((item, idx) => {
                  const num = String(idx + 1).padStart(2, '0')
                  const isSelected = activeActivity?.id === item.id

                  return (
                    <article
                      key={item.id}
                      onMouseEnter={() => setActiveId(item.id)}
                      onFocus={() => setActiveId(item.id)}
                      onClick={() => setActiveId(item.id)}
                      tabIndex={0}
                      className={`group cursor-pointer py-7 first:pt-2 transition-colors duration-200 focus:outline-none ${
                        isSelected ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-start gap-5 sm:gap-6">
                        <span
                          className={`font-display shrink-0 text-2xl font-bold leading-none transition-colors duration-200 sm:text-3xl ${
                            isSelected ? 'text-[#153B2D]' : 'text-[#153B2D]/40'
                          }`}
                        >
                          {num}
                        </span>

                        <div className="flex flex-1 flex-col gap-2">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#788746]">
                            <span>{item.category}</span>
                            <span aria-hidden="true">•</span>
                            <span className="tabular-nums">{item.date}</span>
                          </div>

                          <h3 className="text-xl font-bold leading-snug text-[#153B2D] sm:text-2xl">
                            {item.title}
                          </h3>

                          {item.narrativeHook && (
                            <p className="text-sm font-medium leading-relaxed text-[#356044]">
                              {item.narrativeHook}
                            </p>
                          )}

                          <p className="text-sm leading-relaxed text-[#153B2D]/78">
                            {item.shortDescription}
                          </p>

                          {/* Mobile Inline CurtainImage */}
                          <div className="mt-4 lg:hidden">
                            <CurtainImage className="rn-squircle aspect-[16/10] w-full rounded-[20px] bg-[#153B2D] ring-1 ring-[#153B2D]/12">
                              {item.photoUrl && (
                                <Image
                                  src={item.photoUrl}
                                  alt={item.photoAlt || item.title}
                                  fill
                                  sizes="100vw"
                                  className="object-cover"
                                />
                              )}
                            </CurtainImage>
                          </div>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>

              {!climaxActivity && ctaLabel && (
                <div className="mt-10">
                  <Link
                    href={ctaHref}
                    className="group inline-flex items-center gap-3 border-b border-[#153B2D]/40 pb-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#153B2D] transition-colors duration-200 hover:border-[#C5B947]"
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
                      className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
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
              <div className="sticky top-28 flex flex-col gap-4">
                <div className="rn-squircle relative aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-[#153B2D] ring-1 ring-[#153B2D]/14">
                  <AnimatePresence mode="wait">
                    {activeActivity && (
                      <motion.div
                        key={activeActivity.id}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.99 }}
                        transition={{ duration: 0.45, ease: EASE_TIDE }}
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
                  <div className="flex items-baseline justify-between gap-4 border-t border-[#153B2D]/15 pt-3 text-xs">
                    <span className="font-semibold text-[#153B2D]">{activeActivity.title}</span>
                    <span className="text-right text-[#153B2D]/65">{activeActivity.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          )}
        </div>
      </section>

      {/* PART B — Optional Highlight Activity (when `isClimax: true` in Payload CMS) */}
      {climaxActivity && (
        <section
          aria-labelledby="climax-festival-heading"
          className="rn-grain border-t border-[#C5B947]/25 bg-[#153B2D] py-20 text-[#F2E9CE] md:py-28"
        >
          <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="flex max-w-2xl flex-col gap-3">
                {climaxEyebrow && (
                  <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C5B947]">
                    {climaxEyebrow}
                  </span>
                )}
                <RevealLine>
                  <h2
                    id="climax-festival-heading"
                    className="font-display text-3xl font-bold leading-[1.06] tracking-[0.02em] text-[#E9D477] sm:text-5xl"
                  >
                    {climaxActivity.title}
                  </h2>
                </RevealLine>
              </div>

              <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#F2E9CE]/70 tabular-nums">
                {climaxActivity.date} • {climaxActivity.location}
              </span>
            </div>

            <CurtainImage className="rn-squircle aspect-[16/9] w-full rounded-[28px] bg-[#0F2A20] ring-1 ring-inset ring-[#F2E9CE]/18">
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

            <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t border-[#C5B947]/20 pt-8 md:grid-cols-12">
              <div className="flex flex-col gap-3 md:col-span-7">
                {climaxActivity.narrativeHook && (
                  <p className="text-base font-medium leading-relaxed text-[#E9D477] sm:text-lg">
                    {climaxActivity.narrativeHook}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-[#F2E9CE]/80 sm:text-base">
                  {climaxActivity.fullDescription}
                </p>
              </div>

              {ctaLabel && (
                <div className="flex md:col-span-5 md:justify-end">
                  <Link
                    href={ctaHref}
                    className="group inline-flex items-center gap-3 border-b border-[#C5B947]/60 pb-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#E9D477] transition-colors duration-200 hover:border-white hover:text-white"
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
                      className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
