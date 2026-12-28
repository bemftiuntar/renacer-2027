'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import type { DocumentationItem } from '@/data/fallbackHomeData'
import { EASE_TIDE } from '@/components/motion/easing'
import ScrollZoomItem from '@/components/motion/ScrollZoomItem'

interface DocumentationGalleryClientProps {
  items: DocumentationItem[]
}

export default function DocumentationGalleryClient({ items }: DocumentationGalleryClientProps) {
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        items
          .map((item) => item.activityCategory?.trim() ?? '')
          .filter((category) => category.length > 0),
      ),
    )
    return ['Semua', ...unique]
  }, [items])

  const [selectedCategory, setSelectedCategory] = useState<string>('Semua')
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null)

  const visibleItems =
    selectedCategory === 'Semua'
      ? items
      : items.filter((item) => item.activityCategory === selectedCategory)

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

  return (
    <section className="bg-[#F2E9CE] py-16 text-[#153B2D] md:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Quiet Sentence-Case Dynamic Category Filter on Warm Cream */}
        {categories.length > 2 && (
          <div
            role="tablist"
            aria-label="Filter kategori dokumentasi"
            className="mb-10 inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#153B2D]/[0.06] p-1 ring-1 ring-[#153B2D]/12"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#153B2D] text-[#F2E9CE]'
                      : 'text-[#153B2D]/75 hover:text-[#153B2D]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        )}

        {/* Clean Visual Grid on Warm Cream with Progressive Scroll Zoom */}
        {visibleItems.length === 0 ? (
          <div className="rounded-2xl border border-[#153B2D]/14 bg-[#F7F1DF] px-6 py-12 text-center sm:px-10">
            <p className="text-sm text-[#153B2D]/80 sm:text-base">
              Belum ada foto dokumentasi pada kategori ini.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((photo) => (
              <ScrollZoomItem key={photo.id} fromScale={0.92} yOffset={22}>
                <button
                  type="button"
                  onClick={() => setActivePhotoId(photo.id)}
                  aria-label={
                    photo.activityTitle
                      ? `${photo.activityTitle} — ${photo.caption}`
                      : photo.caption
                  }
                  className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#E5DABA] text-left ring-1 ring-inset ring-[#153B2D]/12 transition-[box-shadow,transform] duration-150 hover:ring-[#153B2D]/35 active:scale-[0.985]"
                >
                  {photo.photoUrl && (
                    <Image
                      src={photo.photoUrl}
                      alt={photo.photoAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  )}

                  {/* Quiet Hover / Focus Caption Preview */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F2B20]/90 via-[#0F2B20]/45 to-transparent px-4 pt-10 pb-3.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {photo.activityTitle && (
                      <span className="block text-[11px] font-medium text-[#E9D477]">
                        {photo.activityTitle}
                      </span>
                    )}
                    <p className="mt-0.5 line-clamp-1 text-xs text-[#F2E9CE]/92">{photo.caption}</p>
                  </div>
                </button>
              </ScrollZoomItem>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal — Immersive Dark Backdrop */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_TIDE }}
            onClick={() => setActivePhotoId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#153B2D]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: EASE_TIDE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col gap-4 text-[#F2E9CE]"
            >
              <div className="flex items-center justify-between text-xs font-medium text-[#F2E9CE]/65">
                <span className="tabular-nums">
                  {activeIndex + 1} dari {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePhotoId(null)}
                  className="cursor-pointer rounded-lg border border-[#F2E9CE]/18 bg-[#1B4636]/70 px-3.5 py-1.5 text-xs font-medium text-[#F2E9CE] transition-colors duration-150 hover:border-[#F2E9CE]/40 hover:text-white"
                >
                  Tutup
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0F2B20] ring-1 ring-inset ring-[#F2E9CE]/14">
                {activePhoto.photoUrl && (
                  <Image
                    src={activePhoto.photoUrl}
                    alt={activePhoto.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-contain"
                  />
                )}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex max-w-2xl flex-col gap-1">
                  <span className="text-xs font-medium text-[#E9D477] tabular-nums">
                    {activePhoto.activityTitle ?? 'Dokumentasi Renacer'}
                    {activePhoto.takenDate ? ` · ${activePhoto.takenDate}` : ''}
                  </span>
                  <p className="text-sm leading-relaxed text-[#F2E9CE]/90 sm:text-base">
                    {activePhoto.caption}
                  </p>
                </div>

                {visibleItems.length > 1 && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Foto sebelumnya"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#F2E9CE]/18 bg-[#1B4636]/60 text-[#F2E9CE] transition-colors duration-150 hover:border-[#F2E9CE]/40 hover:text-white"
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
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#F2E9CE]/18 bg-[#1B4636]/60 text-[#F2E9CE] transition-colors duration-150 hover:border-[#F2E9CE]/40 hover:text-white"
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
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
