import React from 'react'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MotionProvider from '@/components/motion/MotionProvider'
import { getSiteFooterData } from '@/lib/renacerData'
import './frontend.css'

const cinzelDecorative = localFont({
  src: [
    {
      path: '../../../fonts/cinzel/CinzelDecorative-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../fonts/cinzel/CinzelDecorative-Bold.otf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-cinzel-decorative',
  display: 'swap',
  fallback: ['Cinzel', 'Cormorant Garamond', 'Georgia', 'serif'],
})

const montserrat = localFont({
  src: [
    {
      path: '../../../fonts/montserrat/Montserrat-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../fonts/montserrat/Montserrat-Medium.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../../fonts/montserrat/Montserrat-SemiBold.otf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../../fonts/montserrat/Montserrat-Bold.otf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-montserrat',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
})

export const metadata: Metadata = {
  title: 'Renacer — Desa Binaan FTI Untar 2027',
  description:
    'Beyond The Tide, Shaping Sustainable Change. Kisah pengabdian mahasiswa Fakultas Teknologi Informasi Universitas Tarumanagara 2027 bersama warga Desa Binuang Kampung Cereme.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const footerData = await getSiteFooterData()

  return (
    <html lang="id" className={`${cinzelDecorative.variable} ${montserrat.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#153B2D] text-[#153B2D] antialiased">
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer data={footerData} />
        </MotionProvider>
      </body>
    </html>
  )
}
