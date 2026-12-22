'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'

const NAV_ITEMS = [
  { label: 'Pratinjau', href: '#pratinjau' },
  { label: 'Program', href: '#program' },
]

export default function RenacerNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className={`rn-nav${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="rn-container rn-nav-inner">
        <a href="#beranda" className="rn-nav-brand" aria-label="Renacer — Kembali ke atas">
          <span className="rn-logo-crop">
            <Image
              src="/assets/logo/LOGO RENACER.png"
              alt="Renacer — Desa Binaan FTI Untar 2027"
              width={400}
              height={400}
              sizes="148px"
              priority
              className="rn-logo-crop-img"
            />
          </span>
        </a>

        <nav aria-label="Navigasi utama">
          <ul className="rn-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rn-nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="rn-nav-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="rn-mobile-nav"
          aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? (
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

      <div id="rn-mobile-nav" className={`rn-nav-drawer${isMenuOpen ? ' is-open' : ''}`}>
        <ul className="rn-nav-drawer-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rn-nav-drawer-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
