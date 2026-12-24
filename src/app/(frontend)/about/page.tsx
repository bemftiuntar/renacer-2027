import React from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import RevealLine from '@/components/motion/RevealLine'
import CurtainImage from '@/components/motion/CurtainImage'
import NextChapterBanner from '@/components/layout/NextChapterBanner'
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
      {/* Editorial Dark Header */}
      <section className="rn-grain bg-[#153B2D] pt-32 pb-20 text-[#F2E9CE] md:pt-40 md:pb-28">
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="border-t border-[#C5B947]/25 pt-10">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C5B947]">
              {data.headerEyebrow}
            </span>
            <RevealLine immediate delay={0.08} className="mt-4">
              <h1 className="font-display max-w-4xl text-3xl font-bold leading-[1.06] tracking-[0.02em] text-[#E9D477] sm:text-5xl md:text-[54px]">
                {data.headerTitle}
              </h1>
            </RevealLine>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F2E9CE]/85 sm:text-lg">
              {data.headerSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Profil Desa (#F2E9CE) */}
      <section className="rn-grain border-t border-[#C5B947]/25 bg-[#F2E9CE] py-20 text-[#153B2D] md:py-28">
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col gap-5 lg:col-span-6">
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#788746]">
                01 / PROFIL DESA
              </span>
              <RevealLine>
                <h2 className="font-display text-2xl font-bold leading-[1.1] tracking-[0.02em] text-[#153B2D] sm:text-3xl md:text-4xl">
                  {data.profileTitle}
                </h2>
              </RevealLine>
              <p className="border-t border-[#153B2D]/15 pt-5 text-base leading-[1.8] text-[#153B2D]/82">
                {data.profileNarrative}
              </p>
            </div>

            <div className="lg:col-span-6">
              <CurtainImage className="rn-squircle aspect-[4/3] w-full rounded-[24px] bg-[#153B2D] ring-1 ring-[#153B2D]/12">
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

      {/* Data Singkat Desa (#FFFFFF) */}
      <section className="border-t border-[#153B2D]/12 bg-white py-20 text-[#153B2D] md:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#788746]">
            02 / DATA SINGKAT DESA
          </span>
          <dl className="mt-8 grid grid-cols-1 divide-y divide-[#153B2D]/12 border-y border-[#153B2D]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {data.villageFacts.map((fact) => (
              <div key={fact.id} className="flex flex-col gap-2 py-6 sm:px-6 first:sm:pl-0">
                <dt className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#788746]">
                  {fact.label}
                </dt>
                <dd className="text-base font-bold leading-snug text-[#153B2D] sm:text-lg">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sejarah Desa (#F2E9CE) */}
      <section className="rn-grain border-t border-[#153B2D]/12 bg-[#F2E9CE] py-20 text-[#153B2D] md:py-28">
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <CurtainImage className="rn-squircle aspect-[4/3] w-full rounded-[24px] bg-[#153B2D] ring-1 ring-[#153B2D]/12">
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

            <div className="flex flex-col gap-5 lg:col-span-6">
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#788746]">
                03 / SEJARAH DESA
              </span>
              <RevealLine>
                <h2 className="font-display text-2xl font-bold leading-[1.1] tracking-[0.02em] text-[#153B2D] sm:text-3xl md:text-4xl">
                  {data.historyTitle}
                </h2>
              </RevealLine>
              <p className="border-t border-[#153B2D]/15 pt-5 text-base leading-[1.8] text-[#153B2D]/82">
                {data.historyNarrative}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Potensi Unggulan (#FFFFFF) */}
      <section className="border-t border-[#153B2D]/12 bg-white py-20 text-[#153B2D] md:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-12 max-w-2xl">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#788746]">
              04 / POTENSI UNGGULAN
            </span>
            <RevealLine className="mt-3">
              <h2 className="font-display text-2xl font-bold leading-[1.1] tracking-[0.02em] text-[#153B2D] sm:text-3xl md:text-4xl">
                Kekuatan Lokal Desa Binuang
              </h2>
            </RevealLine>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {data.potentials.map((item, idx) => (
              <article key={item.id} className="flex flex-col">
                <CurtainImage
                  delay={idx * 0.08}
                  className="rn-squircle aspect-[4/3] w-full rounded-[20px] bg-[#153B2D] ring-1 ring-[#153B2D]/12"
                >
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
                <div className="mt-5 flex flex-col gap-2">
                  <span className="font-display text-xs font-bold text-[#788746]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-bold text-[#153B2D]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#153B2D]/78">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Teaser Galeri Desa (#F2E9CE) */}
      <section className="rn-grain border-t border-[#153B2D]/12 bg-[#F2E9CE] py-20 text-[#153B2D] md:py-28">
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-12 flex flex-col gap-3">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#788746]">
              05 / WAJAH &amp; SUASANA DESA
            </span>
            <RevealLine>
              <h2 className="font-display text-2xl font-bold leading-[1.1] tracking-[0.02em] text-[#153B2D] sm:text-3xl">
                Potret Keseharian di Kampung Cereme
              </h2>
            </RevealLine>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.galleryTeaser.map((photo, idx) => (
              <figure key={photo.id} className="flex flex-col gap-2.5">
                <CurtainImage
                  delay={idx * 0.06}
                  className="rn-squircle aspect-[4/5] w-full rounded-[20px] bg-[#153B2D] ring-1 ring-[#153B2D]/12"
                >
                  {photo.imageUrl && (
                    <Image
                      src={photo.imageUrl}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  )}
                </CurtainImage>
                <figcaption className="px-1 text-xs leading-snug text-[#153B2D]/72">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Handoff -> /kegiatan */}
      <NextChapterBanner
        data={{
          chapterLabel: 'BAB BERIKUTNYA • 03',
          title: 'Rencana & Program Kegiatan',
          description:
            'Melihat potensi itu, inilah rencana aksi bersama warga yang kami susun dalam enam kegiatan utama.',
          ctaLabel: 'Lihat Rencana Aksi',
          href: '/kegiatan',
        }}
      />
    </>
  )
}
