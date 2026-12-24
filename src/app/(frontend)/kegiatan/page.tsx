import React from 'react'
import type { Metadata } from 'next'
import RevealLine from '@/components/motion/RevealLine'
import ActivitiesDirectoryClient from '@/components/kegiatan/ActivitiesDirectoryClient'
import NextChapterBanner from '@/components/layout/NextChapterBanner'
import { getAllActivities } from '@/lib/renacerData'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Kegiatan — Renacer Desa Binaan FTI Untar 2027',
  description:
    'Rencana lengkap dan detail enam program pengabdian masyarakat Renacer 2027 di Desa Binuang Kampung Cereme.',
}

export default async function KegiatanPage() {
  const activities = await getAllActivities()

  return (
    <>
      {/* Editorial Dark Header */}
      <section className="rn-grain bg-[#153B2D] pt-32 pb-20 text-[#F2E9CE] md:pt-40 md:pb-24">
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="border-t border-[#C5B947]/25 pt-10">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C5B947]">
              BAB 03 • RENCANA &amp; PROGRAM KERJA
            </span>
            <RevealLine immediate delay={0.08} className="mt-4">
              <h1 className="font-display max-w-4xl text-3xl font-bold leading-[1.06] tracking-[0.02em] text-[#E9D477] sm:text-5xl md:text-[54px]">
                Rencana &amp; Program Kegiatan
              </h1>
            </RevealLine>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F2E9CE]/85 sm:text-lg">
              Enam program kolaborasi mahasiswa FTI Untar bersama masyarakat Desa Binuang Kampung
              Cereme—disusun dari merawat pesisir hingga merayakan kebersamaan.
            </p>
          </div>
        </div>
      </section>

      <ActivitiesDirectoryClient activities={activities} />

      {/* Handoff -> /dokumentasi */}
      <NextChapterBanner
        data={{
          chapterLabel: 'BAB BERIKUTNYA • 04',
          title: 'Arsip Dokumentasi Lapangan',
          description:
            'Dan inilah jejak momen yang terekam di lapangan bersama warga dan mahasiswa FTI Untar.',
          ctaLabel: 'Buka Dokumentasi',
          href: '/dokumentasi',
        }}
      />
    </>
  )
}
