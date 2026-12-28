'use client'

import React from 'react'
import Image from 'next/image'
import type { ActivityItem } from '@/data/fallbackHomeData'
import CurtainImage from '@/components/motion/CurtainImage'
import ScrollZoomItem from '@/components/motion/ScrollZoomItem'

interface ActivitiesDirectoryClientProps {
  activities: ActivityItem[]
}

export default function ActivitiesDirectoryClient({
  activities,
}: ActivitiesDirectoryClientProps) {
  return (
    <section className="bg-[#F2E9CE] py-16 text-[#153B2D] md:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {activities.length === 0 ? (
          <ScrollZoomItem className="rounded-2xl border border-[#153B2D]/14 bg-[#F7F1DF] px-6 py-12 text-center sm:px-10">
            <p className="text-sm text-[#153B2D]/80 sm:text-base">
              Belum ada kegiatan yang ditambahkan. Tambahkan kegiatan melalui panel Payload CMS.
            </p>
          </ScrollZoomItem>
        ) : (
          <div className="flex flex-col divide-y divide-[#153B2D]/12">
            {activities.map((item) => (
              <ScrollZoomItem
                key={item.id}
                fromScale={0.94}
                yOffset={20}
                className="py-10 first:pt-0 last:pb-0"
              >
                <article className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
                  {/* 16:10 Activity Photo with Progressive Scroll Zoom */}
                  <div className="lg:col-span-5">
                    <CurtainImage className="aspect-[16/10] w-full rounded-2xl bg-[#E5DABA] ring-1 ring-inset ring-[#153B2D]/12">
                      {item.photoUrl && (
                        <Image
                          src={item.photoUrl}
                          alt={item.photoAlt || item.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover"
                        />
                      )}
                    </CurtainImage>
                  </div>

                  {/* Distilled 3-Layer Editorial Details */}
                  <div className="flex flex-col gap-3 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#525E2D] tabular-nums">
                      {item.category && (
                        <span className="font-semibold text-[#356044]">{item.category}</span>
                      )}
                      {item.date && (
                        <>
                          {item.category && <span aria-hidden="true">·</span>}
                          <span>{item.date}</span>
                        </>
                      )}
                      {item.location && (
                        <>
                          {(item.category || item.date) && <span aria-hidden="true">·</span>}
                          <span>{item.location}</span>
                        </>
                      )}
                      {item.status === 'completed' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#356044]">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[#356044]"
                            />
                            Terlaksana
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="font-display text-xl font-normal leading-snug tracking-[0.01em] text-[#153B2D] sm:text-2xl md:text-[28px]">
                      {item.title}
                    </h2>

                    <p className="max-w-2xl text-[15px] leading-relaxed text-[#153B2D]/82">
                      {item.fullDescription || item.shortDescription}
                    </p>
                  </div>
                </article>
              </ScrollZoomItem>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
