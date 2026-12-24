import React from 'react'
import type { Metadata } from 'next'
import RevealLine from '@/components/motion/RevealLine'
import DocumentationGalleryClient from '@/components/dokumentasi/DocumentationGalleryClient'
import NextChapterBanner from '@/components/layout/NextChapterBanner'
import { getAllDocumentation } from '@/lib/renacerData'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Dokumentasi — Renacer Desa Binaan FTI Untar 2027',
  description:
    'Arsip dokumentasi foto kegiatan mahasiswa FTI Untar bersama warga Desa Binuang Kampung Cereme.',
}

export default async function DokumentasiPage() {
  const items = await getAllDocumentation()

  return (
    <>
      {/* Editorial Dark Header */}
      <section className="rn-grain bg-[#153B2D] pt-32 pb-20 text-[#F2E9CE] md:pt-40 md:pb-24">
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="border-t border-[#C5B947]/25 pt-10">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C5B947]">
              BAB 04 • ARSIP LAPANGAN
            </span>
            <RevealLine immediate delay={0.08} className="mt-4">
              <h1 className="font-display max-w-4xl text-3xl font-bold leading-[1.06] tracking-[0.02em] text-[#E9D477] sm:text-5xl md:text-[54px]">
                Arsip Dokumentasi
              </h1>
            </RevealLine>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F2E9CE]/85 sm:text-lg">
              Jejak wajah, kerja bersama, dan momen hangat di Desa Binuang Kampung Cereme. Klik
              foto mana pun untuk melihat detail dan keterangan lengkapnya.
            </p>
          </div>
        </div>
      </section>

      <DocumentationGalleryClient items={items} />

      {/* Epilogue Handoff -> Back to / */}
      <NextChapterBanner
        data={{
          chapterLabel: 'EPILOG • AKHIR PERJALANAN',
          title: 'Kembali ke Awal Cerita',
          description:
            'Setiap langkah di Desa Binuang Kampung Cereme selalu berawal dari semangat yang sama: melampaui pasang, merawat perubahan.',
          ctaLabel: 'Kembali ke Beranda',
          href: '/',
        }}
      />
    </>
  )
}
