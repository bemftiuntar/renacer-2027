import React from 'react'

export const ORMAWA_ITEMS = [
  {
    id: 'fti',
    name: 'FTI Universitas Tarumanagara',
    src: '/assets/logo/logo-fti.png',
    alt: 'Logo Fakultas Teknologi Informasi Universitas Tarumanagara',
  },
  {
    id: 'bem-fti',
    name: 'BEM FTI Untar',
    src: '/assets/logo/logo-bem-fti.png',
    alt: 'Logo BEM FTI Universitas Tarumanagara',
  },
] as const

interface OrmawaLogoImageProps {
  src: string
  alt: string
  size: 'md' | 'sm'
  tone?: 'color' | 'light'
}

export function OrmawaLogoImage({ src, alt, size, tone = 'color' }: OrmawaLogoImageProps) {
  const heightClass = size === 'md' ? 'h-14 sm:h-16 md:h-[72px]' : 'h-8 sm:h-9'
  const toneClass =
    tone === 'light'
      ? 'brightness-0 invert opacity-85 transition-opacity duration-200 hover:opacity-100'
      : ''

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`${heightClass} w-auto object-contain select-none ${toneClass}`}
    />
  )
}
