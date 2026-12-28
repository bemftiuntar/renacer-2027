'use client'

import React, { useState } from 'react'
import Image from 'next/image'

interface RenacerLogoMarkProps {
  size: 'nav' | 'hero' | 'footer'
  priority?: boolean
}

const SIZE_CLASSES: Record<RenacerLogoMarkProps['size'], string> = {
  nav: 'w-[126px] max-w-full',
  hero: 'w-[280px] sm:w-[380px] md:w-[440px] max-w-full',
  footer: 'w-[164px] max-w-full',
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
        <div className="flex flex-col items-start gap-1.5">
          <span className="font-display text-4xl font-normal tracking-[0.04em] text-white sm:text-5xl">
            Renacer
          </span>
          <span className="text-sm text-[#E9D477]">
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
