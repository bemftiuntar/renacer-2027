import React from 'react'
import type { Metadata } from 'next'
import RevealLine from '@/components/motion/RevealLine'
import DocumentationGalleryClient from '@/components/dokumentasi/DocumentationGalleryClient'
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
      <section className="bg-[#153B2D] pt-32 pb-16 text-[#F2E9CE] md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="border-t border-[#F2E9CE]/12 pt-10">
            <RevealLine immediate delay={0.05}>
              <h1 className="font-display max-w-4xl text-3xl font-normal leading-[1.12] tracking-[0.01em] text-[#F2E9CE] sm:text-5xl md:text-[50px]">
                Arsip Dokumentasi
              </h1>
            </RevealLine>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F2E9CE]/78 sm:text-lg">
              Jejak wajah, kerja bersama, dan momen hangat di Desa Binuang Kampung Cereme. Pilih
              foto untuk melihat detail kegiatan dan keterangan lengkapnya.
            </p>
          </div>
        </div>
      </section>

      <DocumentationGalleryClient items={items} />
    </>
  )
}
