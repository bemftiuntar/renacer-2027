'use client'

import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import type { ActivityItem } from '@/data/fallbackHomeData'
import { EASE_TIDE } from '@/components/motion/easing'

interface ActivitiesDirectoryClientProps {
  activities: ActivityItem[]
}

export default function ActivitiesDirectoryClient({
  activities,
}: ActivitiesDirectoryClientProps) {
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(activities.map((a) => a.category.trim()).filter((c) => c.length > 0)),
    )
    return ['Semua', ...unique]
  }, [activities])

  const [activeCategory, setActiveCategory] = useState<string>('Semua')

  const filtered =
    activeCategory === 'Semua'
      ? activities
      : activities.filter((item) => item.category === activeCategory)

  return (
    <section className="rn-grain border-t border-[#C5B947]/25 bg-[#F2E9CE] py-16 text-[#153B2D] md:py-24">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Apple-Style Segmented Capsule Filter Bar (auto-generated from CMS categories) */}
        <div
          role="tablist"
          aria-label="Filter kategori kegiatan"
          className="mb-12 inline-flex flex-wrap items-center gap-1 rounded-full bg-[#153B2D]/8 p-1.5"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 ${
                  isActive ? 'text-[#E9D477]' : 'text-[#153B2D]/75 hover:text-[#153B2D]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-category-pill"
                    transition={{ duration: 0.35, ease: EASE_TIDE }}
                    className="absolute inset-0 z-0 rounded-full bg-[#153B2D]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            )
          })}
        </div>

        {/* Physical Layout-Animated Editorial Activity List */}
        {filtered.length === 0 ? (
          <div className="rn-squircle rounded-[24px] border border-[#153B2D]/15 bg-white/45 px-6 py-12 text-center sm:px-10">
            <p className="text-sm font-medium text-[#153B2D]/80 sm:text-base">
              Belum ada kegiatan yang ditambahkan. Tambahkan kegiatan melalui panel Payload CMS.
            </p>
          </div>
        ) : (
          <motion.div layout className="flex flex-col divide-y divide-[#153B2D]/15">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const statusLabel = item.status === 'completed' ? 'Terlaksana' : 'Akan Datang'

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE_TIDE }}
                  className="grid grid-cols-1 gap-8 py-10 first:pt-2 lg:grid-cols-12 lg:gap-12"
                >
                  {/* 16:10 Activity Photo */}
                  <div className="lg:col-span-5">
                    <div className="rn-squircle relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#153B2D] ring-1 ring-[#153B2D]/12">
                      {item.photoUrl && (
                        <Image
                          src={item.photoUrl}
                          alt={item.photoAlt || item.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover"
                        />
                      )}
                    </div>
                  </div>

                  {/* Full Editorial Details */}
                  <div className="flex flex-col justify-between gap-5 lg:col-span-7">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-semibold tracking-[0.16em] uppercase">
                        <span className="text-[#788746]">{item.category}</span>
                        <span aria-hidden="true" className="text-[#153B2D]/30">
                          /
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] ${
                            item.status === 'completed'
                              ? 'border-[#356044]/40 bg-[#356044]/10 text-[#153B2D]'
                              : 'border-[#C5B947]/60 bg-[#C5B947]/15 text-[#153B2D]'
                          }`}
                        >
                          {statusLabel}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl font-bold leading-snug text-[#153B2D] sm:text-3xl">
                        {item.title}
                      </h2>

                      {item.narrativeHook && (
                        <p className="text-sm font-medium leading-relaxed text-[#356044]">
                          {item.narrativeHook}
                        </p>
                      )}

                      <p className="text-sm leading-[1.75] text-[#153B2D]/82 sm:text-[15px]">
                        {item.fullDescription}
                      </p>
                    </div>

                    <dl className="grid grid-cols-1 gap-4 border-t border-[#153B2D]/12 pt-4 text-xs sm:grid-cols-3">
                      <div>
                        <dt className="font-semibold tracking-[0.12em] uppercase text-[#788746]">
                          Jadwal
                        </dt>
                        <dd className="mt-1 font-medium text-[#153B2D] tabular-nums">
                          {item.date}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold tracking-[0.12em] uppercase text-[#788746]">
                          Lokasi
                        </dt>
                        <dd className="mt-1 font-medium text-[#153B2D]">{item.location}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold tracking-[0.12em] uppercase text-[#788746]">
                          Target Peserta
                        </dt>
                        <dd className="mt-1 font-medium text-[#153B2D]">{item.targetAudience}</dd>
                      </div>
                    </dl>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
        )}
      </div>
    </section>
  )
}
