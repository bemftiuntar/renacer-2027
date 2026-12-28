import React from 'react'
import type { Metadata } from 'next'
import RevealLine from '@/components/motion/RevealLine'
import ActivitiesDirectoryClient from '@/components/kegiatan/ActivitiesDirectoryClient'
import { getAllActivities } from '@/lib/renacerData'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Kegiatan — Renacer Desa Binaan FTI Untar 2027',
  description:
    'Rencana lengkap dan detail program pengabdian masyarakat Renacer 2027 di Desa Binuang Kampung Cereme.',
}

export default async function KegiatanPage() {
  const activities = await getAllActivities()

  return (
    <>
      <section className="bg-[#153B2D] pt-32 pb-16 text-[#F2E9CE] md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="border-t border-[#F2E9CE]/12 pt-10">
            <RevealLine immediate delay={0.05}>
              <h1 className="font-display max-w-4xl text-3xl font-normal leading-[1.12] tracking-[0.01em] text-[#F2E9CE] sm:text-5xl md:text-[50px]">
                Rencana &amp; Program Kegiatan
              </h1>
            </RevealLine>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F2E9CE]/78 sm:text-lg">
              Program kolaborasi mahasiswa FTI Untar bersama masyarakat Desa Binuang Kampung
              Cereme—disusun dari merawat pesisir hingga merayakan kebersamaan.
            </p>
          </div>
        </div>
      </section>

      <ActivitiesDirectoryClient activities={activities} />
    </>
  )
}
