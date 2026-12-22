import React from 'react'
import type { Metadata } from 'next'
import localFont from 'next/font/local'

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
    {
      path: '../../../fonts/cinzel/CinzelDecorative-Black.otf',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-display',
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
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
})

export const metadata: Metadata = {
  title: 'Renacer — Desa Binaan FTI Untar 2027',
  description:
    'Beyond The Tide, Shaping Sustainable Change. Situs resmi program pengabdian mahasiswa FTI Universitas Tarumanagara 2027 di Desa Binuang Kampung Cereme — saat ini dalam tahap pengembangan.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="id" className={`${cinzelDecorative.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  )
}
