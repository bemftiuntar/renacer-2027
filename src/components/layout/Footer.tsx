import React from 'react'
import Link from 'next/link'
import type { SiteFooterData } from '@/data/fallbackHomeData'
import RenacerLogoMark from './RenacerLogoMark'
import { ORMAWA_ITEMS, OrmawaLogoImage } from './OrmawaLogosLockup'

interface FooterProps {
  data: SiteFooterData
}

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Kegiatan', href: '/kegiatan' },
  { label: 'Dokumentasi', href: '/dokumentasi' },
] as const

export default function Footer({ data }: FooterProps) {
  const cleanPhoneHref = data.phone.replace(/[^\d+]/g, '')

  return (
    <footer className="border-t border-[#F2E9CE]/12 bg-[#153B2D] text-[#F2E9CE]">
      <div className="mx-auto max-w-[1200px] px-4 pt-16 pb-10 sm:px-6">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Column 1: Identitas Program */}
          <div className="flex flex-col items-start gap-4 md:col-span-5">
            <Link href="/" aria-label="Renacer — Beranda" className="rounded-lg">
              <RenacerLogoMark size="footer" />
            </Link>
            <p className="text-sm font-medium text-[#E9D477]">
              Beyond The Tide, Shaping Sustainable Change
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#F2E9CE]/75">
              {data.programDescription}
            </p>
          </div>

          {/* Column 2: Kontak Desa (informational only — no form, no Maps embed) */}
          <div className="flex flex-col gap-4 md:col-span-4">
            <h2 className="text-sm font-semibold text-white">Kontak desa</h2>
            <ul className="flex flex-col gap-3 text-sm text-[#F2E9CE]/78">
              <li className="flex items-start gap-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#F2E9CE]/55"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="leading-relaxed">{data.address}</span>
              </li>

              <li className="flex items-start gap-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#F2E9CE]/55"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {cleanPhoneHref ? (
                  <a
                    href={`tel:${cleanPhoneHref}`}
                    className="leading-relaxed transition-colors duration-200 hover:text-[#E9D477]"
                  >
                    {data.phone}
                  </a>
                ) : (
                  <span className="leading-relaxed">{data.phone}</span>
                )}
              </li>

              <li className="flex items-start gap-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#F2E9CE]/55"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a
                  href={`mailto:${data.email}`}
                  className="break-all leading-relaxed transition-colors duration-200 hover:text-[#E9D477]"
                >
                  {data.email}
                </a>
              </li>

              <li className="flex items-start gap-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#F2E9CE]/55"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span className="leading-relaxed">{data.operationalHours}</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigasi Cepat */}
          <div className="flex flex-col gap-4 md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Navigasi</h2>
            <nav aria-label="Navigasi footer">
              <ul className="flex flex-col gap-2.5">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block text-sm text-[#F2E9CE]/78 transition-colors duration-150 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Diselenggarakan Oleh — Ormawa FTI Untar Lockup (frameless, monochrome light) */}
        <div className="border-t border-[#F2E9CE]/10 py-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <p className="text-center text-xs text-[#F2E9CE]/65 sm:text-left">
              Diselenggarakan oleh FTI Universitas Tarumanagara bersama BEM FTI &amp; DPM FTI Untar
            </p>

            <div className="flex flex-wrap items-center justify-center gap-7">
              {ORMAWA_ITEMS.map((item) => (
                <OrmawaLogoImage
                  key={item.id}
                  src={item.src}
                  alt={item.alt}
                  size="sm"
                  tone="light"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row — strictly no social media links in v1 */}
        <div className="border-t border-[#F2E9CE]/10 pt-6 text-center">
          <p className="text-xs text-[#F2E9CE]/56 tabular-nums">{data.copyrightText}</p>
        </div>
      </div>
    </footer>
  )
}
