'use client'

import React, { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import type { ActivityCategory, DocumentationItem } from '@/data/fallbackHomeData'
import { EASE_TIDE } from '@/components/motion/easing'

interface DocumentationGalleryClientProps {
  items: DocumentationItem[]
}

const FILTER_OPTIONS: ReadonlyArray<'Semua' | ActivityCategory> = [
  'Semua',
  'Edukasi',
  'Lingkungan',
  'Budaya',
  'Digital',
  'Kesehatan',
]

export default function DocumentationGalleryClient({ items }: DocumentationGalleryClientProps) {
  const [orderedItems, setOrderedItems] = useState<DocumentationItem[]>(items)
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ActivityCategory>('Semua')
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null)

  const visibleItems =
    selectedCategory === 'Semua'
      ? orderedItems
      : orderedItems.filter((item) => item.activityCategory === selectedCategory)

  const activeIndex = visibleItems.findIndex((item) => item.id === activePhotoId)
  const activePhoto = activeIndex >= 0 ? visibleItems[activeIndex] : null

  const goNext = useCallback(() => {
    if (visibleItems.length === 0 || activeIndex < 0) return
    const nextIdx = (activeIndex + 1) % visibleItems.length
    setActivePhotoId(visibleItems[nextIdx].id)
  }, [activeIndex, visibleItems])

  const goPrev = useCallback(() => {
    if (visibleItems.length === 0 || activeIndex < 0) return
    const prevIdx = (activeIndex - 1 + visibleItems.length) % visibleItems.length
    setActivePhotoId(visibleItems[prevIdx].id)
  }, [activeIndex, visibleItems])

  useEffect(() => {
    if (!activePhoto) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActivePhotoId(null)
      else if (event.key === 'ArrowRight') goNext()
      else if (event.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activePhoto, goNext, goPrev])

  const handleShuffleView = () => {
    setOrderedItems((prev) => {
      if (prev.length <= 1) return prev
      return [...prev.slice(2), ...prev.slice(0, 2)].reverse()
    })
  }

  return (
    <section className="rn-grain border-t border-[#C5B947]/25 bg-[#F2E9CE] py-16 text-[#153B2D] md:py-24">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Apple-Style Segmented Capsule Filter Bar + Shuffle */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#153B2D]/8 p-1.5">
            {FILTER_OPTIONS.map((category) => {
              const isActive = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 ${
                    isActive ? 'text-[#E9D477]' : 'text-[#153B2D]/75 hover:text-[#153B2D]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="doc-filter-pill"
                      transition={{ duration: 0.35, ease: EASE_TIDE }}
                      className="absolute inset-0 z-0 rounded-full bg-[#153B2D]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={handleShuffleView}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#153B2D]/20 bg-white/60 px-5 py-2 text-xs font-semibold tracking-[0.1em] uppercase text-[#153B2D] transition-colors duration-200 hover:border-[#153B2D] hover:bg-[#153B2D] hover:text-[#E9D477]"
          >
            <span>Acak Tampilan</span>
          </button>
        </div>

        {/* Clean Symmetrical 3-Column Grid with Apple Continuous Rounded Corners */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((photo) => (
            <motion.button
              key={photo.id}
              type="button"
              layout
              layoutId={photo.id}
              onClick={() => setActivePhotoId(photo.id)}
              className="group flex cursor-pointer flex-col text-left"
            >
              <div className="rn-squircle relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#153B2D] ring-1 ring-[#153B2D]/12 transition-shadow duration-300 group-hover:ring-[#C5B947]">
                {photo.photoUrl && (
                  <Image
                    src={photo.photoUrl}
                    alt={photo.photoAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="mt-3.5 flex flex-col gap-1 px-1">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.1em] uppercase text-[#788746]">
                  <span>{photo.activityTitle ?? 'Desa Binaan'}</span>
                  <span className="tabular-nums">{photo.takenDate}</span>
                </div>
                <p className="text-sm leading-snug text-[#153B2D]/85">{photo.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Smooth layoutId Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActivePhotoId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#153B2D]/92 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col gap-5"
            >
              <div className="flex items-center justify-between text-xs font-semibold tracking-[0.16em] uppercase text-[#E9D477]">
                <span className="tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleItems.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePhotoId(null)}
                  className="cursor-pointer rounded-full border border-[#C5B947]/40 px-4 py-1.5 text-[#F2E9CE] transition-colors hover:border-[#E9D477] hover:text-white"
                >
                  Tutup (Esc)
                </button>
              </div>

              <motion.div
                layoutId={activePhoto.id}
                transition={{ duration: 0.4, ease: EASE_TIDE }}
                className="rn-squircle relative aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-[#0F2A20] ring-1 ring-inset ring-[#F2E9CE]/20"
              >
                {activePhoto.photoUrl && (
                  <Image
                    src={activePhoto.photoUrl}
                    alt={activePhoto.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-contain"
                  />
                )}
              </motion.div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex max-w-2xl flex-col gap-1">
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C5B947]">
                    {activePhoto.activityTitle ?? 'Dokumentasi Renacer'} • {activePhoto.takenDate}
                  </span>
                  <p className="text-sm leading-relaxed text-[#F2E9CE] sm:text-base">
                    {activePhoto.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Foto sebelumnya"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C5B947]/35 text-[#F2E9CE] transition-colors hover:border-[#E9D477] hover:bg-white/10"
                  >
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
                    >
                      <path d="M19 12H5" />
                      <path d="m12 19-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Foto berikutnya"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C5B947]/35 text-[#F2E9CE] transition-colors hover:border-[#E9D477] hover:bg-white/10"
                  >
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
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
