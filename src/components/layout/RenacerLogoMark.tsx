'use client'

import React, { useState } from 'react'
import Image from 'next/image'

interface RenacerLogoMarkProps {
  size: 'nav' | 'hero' | 'footer'
  priority?: boolean
}

const SIZE_CLASSES: Record<RenacerLogoMarkProps['size'], string> = {
  nav: 'w-[126px]',
  hero: 'w-[300px] sm:w-[420px] md:w-[500px]',
  footer: 'w-[164px]',
}

const IMAGE_SIZES: Record<RenacerLogoMarkProps['size'], string> = {
  nav: '150px',
  hero: '(max-width: 640px) 340px, (max-width: 768px) 460px, 560px',
  footer: '190px',
}

export default function RenacerLogoMark({ size, priority = false }: RenacerLogoMarkProps) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    if (size === 'hero') {
      return (
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-xs font-medium tracking-[0.22em] uppercase text-[#F2E9CE]/85">
            Desa Binaan FTI Untar 2027
          </span>
          <span className="font-display text-4xl sm:text-6xl font-bold tracking-[0.12em] text-white drop-shadow-[0_0_18px_rgba(233,212,119,0.35)]">
            RENACER
          </span>
          <span className="font-display text-sm sm:text-base tracking-[0.06em] text-[#E9D477]">
            Beyond The Tide, Shaping Sustainable Change
          </span>
        </div>
      )
    }

    return (
      <span className="font-display text-lg font-bold tracking-[0.12em] text-[#E9D477]">
        RENACER
      </span>
    )
  }

  return (
    <span className={`rn-logo-crop ${SIZE_CLASSES[size]}`}>
      <Image
        src="/assets/logo/LOGO RENACER.png"
        alt="Renacer — Desa Binaan FTI Untar 2027: Beyond The Tide, Shaping Sustainable Change"
        width={size === 'hero' ? 960 : 400}
        height={size === 'hero' ? 960 : 400}
        sizes={IMAGE_SIZES[size]}
        priority={priority}
        className="rn-logo-crop-img"
        onError={() => setHasError(true)}
      />
    </span>
  )
}
