import React from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import RevealLine from '@/components/motion/RevealLine'
import CurtainImage from '@/components/motion/CurtainImage'
import ScrollZoomItem from '@/components/motion/ScrollZoomItem'
import { getAboutPageData } from '@/lib/renacerData'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Tentang Desa — Renacer Desa Binaan FTI Untar 2027',
  description:
    'Profil, sejarah, data demografi, dan potensi unggulan Desa Binuang Kampung Cereme sebagai mitra Desa Binaan FTI Untar 2027.',
}

export default async function AboutPage() {
  const data = await getAboutPageData()

  return (
    <>
      {/* Editorial Header (#153B2D) */}
      <section className="bg-[#153B2D] pt-32 pb-16 text-[#F2E9CE] md:pt-40 md:pb-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="border-t border-[#F2E9CE]/12 pt-10">
            <RevealLine immediate delay={0.05}>
              <h1 className="font-display max-w-4xl text-3xl font-normal leading-[1.12] tracking-[0.01em] text-[#F2E9CE] sm:text-5xl md:text-[50px]">
                {data.headerTitle}
              </h1>
            </RevealLine>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F2E9CE]/78 sm:text-lg">
              {data.headerSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Profil Desa — Warm Cream (#F2E9CE) */}
      <section className="bg-[#F2E9CE] py-20 text-[#153B2D] md:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <ScrollZoomItem
              fromScale={0.95}
              yOffset={18}
              className="flex flex-col gap-4 lg:col-span-6"
            >
              <h2 className="font-display text-2xl font-normal leading-[1.18] tracking-[0.01em] text-[#153B2D] sm:text-3xl">
                {data.profileTitle}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#153B2D]/82 sm:text-base">
                {data.profileNarrative}
              </p>
            </ScrollZoomItem>

            <div className="lg:col-span-6">
              <CurtainImage className="aspect-[4/3] w-full rounded-2xl bg-[#E5DABA] ring-1 ring-inset ring-[#153B2D]/12">
                {data.profilePhotoUrl && (
                  <Image
                    src={data.profilePhotoUrl}
                    alt={data.profilePhotoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
              </CurtainImage>
            </div>
          </div>
        </div>
      </section>

      {/* Data Singkat Desa — Deep Emerald Band (#153B2D) */}
      <section
        aria-label="Data singkat desa"
        className="bg-[#153B2D] py-14 text-[#F2E9CE] md:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ScrollZoomItem fromScale={0.95} yOffset={14}>
            <dl className="grid grid-cols-1 divide-y divide-[#F2E9CE]/12 border-y border-[#F2E9CE]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {data.villageFacts.map((fact) => (
                <div key={fact.id} className="flex flex-col gap-1.5 py-6 sm:px-6 first:sm:pl-0">
                  <dt className="text-xs font-medium text-[#F2E9CE]/60">{fact.label}</dt>
                  <dd className="text-base font-semibold leading-snug text-white tabular-nums sm:text-lg">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </ScrollZoomItem>
        </div>
      </section>

      {/* Sejarah Desa — Warm Cream (#F2E9CE) */}
      <section className="bg-[#F2E9CE] py-20 text-[#153B2D] md:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <CurtainImage className="aspect-[4/3] w-full rounded-2xl bg-[#E5DABA] ring-1 ring-inset ring-[#153B2D]/12">
                {data.historyPhotoUrl && (
                  <Image
                    src={data.historyPhotoUrl}
                    alt={data.historyPhotoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
              </CurtainImage>
            </div>

            <ScrollZoomItem
              fromScale={0.95}
              yOffset={18}
              className="flex flex-col gap-4 lg:col-span-6"
            >
              <h2 className="font-display text-2xl font-normal leading-[1.18] tracking-[0.01em] text-[#153B2D] sm:text-3xl">
                {data.historyTitle}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#153B2D]/82 sm:text-base">
                {data.historyNarrative}
              </p>
            </ScrollZoomItem>
          </div>
        </div>
      </section>

      {/* Potensi Unggulan — Light Warm Cream (#F7F1DF) */}
      <section className="border-t border-[#153B2D]/12 bg-[#F7F1DF] py-20 text-[#153B2D] md:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ScrollZoomItem fromScale={0.95} yOffset={16} className="mb-12 max-w-2xl">
            <h2 className="font-display text-2xl font-normal leading-[1.18] tracking-[0.01em] text-[#153B2D] sm:text-3xl">
              Kekuatan Lokal Desa Binuang
            </h2>
          </ScrollZoomItem>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {data.potentials.map((item) => (
              <ScrollZoomItem key={item.id} fromScale={0.93} yOffset={20}>
                <article className="flex flex-col gap-4">
                  <CurtainImage className="aspect-[4/3] w-full rounded-2xl bg-[#E5DABA] ring-1 ring-inset ring-[#153B2D]/12">
                    {item.photoUrl && (
                      <Image
                        src={item.photoUrl}
                        alt={item.photoAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    )}
                  </CurtainImage>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg font-semibold text-[#153B2D]">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#153B2D]/78">{item.description}</p>
                  </div>
                </article>
              </ScrollZoomItem>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
