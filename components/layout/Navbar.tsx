'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { CONTACT } from '@/lib/constants'
import { CATEGORIES } from '@/lib/products'

export default function Navbar({ locale }: { locale: string }) {
  const [menuOpen, setMenuOpen]         = useState(false)
  const [machinesOpen, setMachinesOpen] = useState(false)
  const [scrolled, setScrolled]         = useState(false)
  const base = `/${locale}`

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white shadow-md border-b border-gray-100'
        : 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100/60'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

        {/* ── Logo ── */}
        <Link href={base} className="flex-shrink-0 transition-transform duration-300 hover:scale-105" onClick={() => setMenuOpen(false)}>
          <Image
            src="/logo.avif"
            alt="HDB Engineering Lanka"
            width={160}
            height={48}
            className="h-10 sm:h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
          {[
            ['Home',              base],
            ['About Us',         `${base}/about`],
            ['Our Clients',      `${base}/clients`],
            ['Service & Support',`${base}/contact`],
            ['Contact Us',       `${base}/contact`],
          ].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="text-[15px] font-medium px-4 py-2 rounded-lg transition-all duration-200 text-gray-600 hover:text-navy hover:bg-gray-100"
            >
              {label}
            </Link>
          ))}

          {/* Machines dropdown */}
          <div className="relative" onMouseEnter={() => setMachinesOpen(true)} onMouseLeave={() => setMachinesOpen(false)}>
            <button className="flex items-center gap-1 text-[15px] font-medium px-4 py-2 rounded-lg transition-all duration-200 text-gray-600 hover:text-navy hover:bg-gray-100">
              Machines
              <svg className={`w-4 h-4 transition-transform duration-200 ${machinesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            {machinesOpen && (
              <div className="absolute top-full left-0 mt-2 w-60 bg-white rounded-2xl shadow-2xl py-2 z-50 border border-gray-100 animate-scale-in">
                <Link href={`${base}/liquid-machine`} className="flex items-center gap-3 px-4 py-3 text-orange hover:bg-orange/5 text-sm font-bold border-b border-gray-100">
                  💧 Liquid Machine
                  <span className="ml-auto bg-orange/10 text-orange text-xs px-2 py-0.5 rounded-full">🔥 Hot</span>
                </Link>
                {CATEGORIES.slice(1).map(cat => (
                  <Link key={cat.slug} href={`${base}/machines/${cat.slug}`}
                    className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-ice hover:text-navy text-sm transition-colors">
                    <span className="text-lg">{cat.icon}</span>{cat.nameEn}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* ── Desktop right CTA ── */}
        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
          <Link href={locale === 'si' ? '/en' : '/si'}
            className="text-base font-bold border-2 rounded-full px-6 py-2.5 transition-all border-gray-300 text-gray-500 hover:border-navy hover:text-navy">
            {locale === 'si' ? 'EN' : 'සිං'}
          </Link>
          <a href="https://maps.app.goo.gl/mNvdmrDnghDnYvZG8" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-[13px] font-bold px-4 py-2.5 rounded-full transition-all btn-press bg-navy text-white hover:bg-navy/90">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            Visit Our Showroom — Dambulla
          </a>
        </div>

        {/* ── Mobile right: lang toggle + hamburger ── */}
        <div className="flex lg:hidden items-center gap-2">
          <Link href={locale === 'si' ? '/en' : '/si'}
            className="text-sm font-bold border-2 rounded-full px-3 py-1 border-gray-300 text-gray-600 hover:border-navy hover:text-navy transition-all">
            {locale === 'si' ? 'EN' : 'සිං'}
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg text-navy transition-colors hover:bg-gray-100"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>}
            </svg>
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-2xl">
          <nav className="px-4 py-3 flex flex-col">

            {/* Main links */}
            {[
              ['🏠 Home',              base],
              ['ℹ️ About Us',           `${base}/about`],
              ['⭐ Our Clients',        `${base}/clients`],
              ['🔧 Service & Support',  `${base}/contact`],
              ['📞 Contact Us',         `${base}/contact`],
              ['💧 Liquid Machine 🔥',  `${base}/liquid-machine`],
              ['⚙️ All Machines',       `${base}/machines`],
            ].map(([label, href]) => (
              <Link key={label} href={href} onClick={() => setMenuOpen(false)}
                className="text-gray-800 text-[15px] font-medium py-3.5 border-b border-gray-50 last:border-0 hover:text-navy hover:pl-1 transition-all">
                {label}
              </Link>
            ))}

            {/* Showroom CTA */}
            <a href="https://maps.app.goo.gl/mNvdmrDnghDnYvZG8" target="_blank" rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-4 mb-2 flex items-center justify-center gap-2 bg-navy text-white font-bold py-3.5 rounded-xl text-sm">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              Visit Our Showroom — Dambulla
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
