'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { EASE_TIDE } from '@/components/motion/easing'
import RenacerLogoMark from './RenacerLogoMark'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Kegiatan', href: '/kegiatan' },
  { label: 'Dokumentasi', href: '/dokumentasi' },
] as const

export default function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isMobileOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobileOpen])

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 h-[72px] transition-[background-color,border-color,backdrop-filter] duration-300 ${
        isScrolled || isMobileOpen
          ? 'border-b border-[#C5B947]/15 bg-[#153B2D]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          aria-label="Renacer — Beranda"
          className="inline-flex items-center rounded-sm py-1"
        >
          <RenacerLogoMark size="nav" priority />
        </Link>

        {/* Desktop Navigation — strictly 4 links, zero CTA/Login/Search */}
        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`group relative inline-block py-2 text-[14px] font-medium tracking-[0.04em] transition-colors duration-200 ${
                      active ? 'text-[#E9D477]' : 'text-white/90 hover:text-[#E9D477]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[#C5B947] transition-transform duration-300 ease-out ${
                        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F2E9CE]/20 text-white transition-colors duration-200 hover:border-[#C5B947]/50 hover:text-[#E9D477] md:hidden"
          aria-expanded={isMobileOpen}
          aria-controls="renacer-mobile-drawer"
          aria-label={isMobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setIsMobileOpen((prev) => !prev)}
        >
          {isMobileOpen ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="renacer-mobile-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE_TIDE }}
            className="border-b border-[#C5B947]/20 bg-[#153B2D]/95 px-4 pb-6 pt-3 backdrop-blur-md md:hidden"
          >
            <nav aria-label="Navigasi seluler">
              <ul className="divide-y divide-[#F2E9CE]/10">
                {NAV_LINKS.map((item) => {
                  const active = isRouteActive(item.href)
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setIsMobileOpen(false)}
                        className={`flex h-12 items-center justify-between text-[15px] font-medium transition-colors duration-200 ${
                          active ? 'text-[#E9D477]' : 'text-[#F2E9CE]/90 hover:text-[#E9D477]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#C5B947]"
                          />
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
