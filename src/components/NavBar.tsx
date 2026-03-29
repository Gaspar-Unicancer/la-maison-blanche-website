'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const navLinks = [
  { label: 'Le Cadre', href: '#cadre' },
  { label: 'La Cuisine', href: '#cuisine' },
  { label: 'La Terrasse', href: '#terrasse' },
  { label: 'Location de Salle', href: '#location' },
  { label: 'Contact', href: '#contact' },
]

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#111111]/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <Link href="#" className="flex items-center gap-3 group">
          <Image
            src="/images/logo.jpg"
            alt="La Maison Blanche"
            width={44}
            height={44}
            className="rounded-full transition-opacity group-hover:opacity-80"
          />
          <span className="font-['var(--font-oswald)',Oswald,sans-serif] font-semibold text-white text-sm uppercase tracking-widest hidden sm:block">
            La Maison Blanche
          </span>
        </Link>

        {/* Liens desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/70 hover:text-white text-xs uppercase tracking-widest transition-colors duration-200"
              style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA + burger */}
        <div className="flex items-center gap-3">
          <a
            href="tel:0298284654"
            className="hidden sm:inline-flex items-center gap-2 border border-[#C8A040] text-[#C8A040] text-xs uppercase tracking-widest px-4 py-2 hover:bg-[#C8A040] hover:text-[#111111] transition-all duration-200"
            style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
          >
            Réserver
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span className={`block h-px w-6 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px w-6 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="md:hidden bg-[#111111]/98 border-t border-white/10 px-4 py-6 flex flex-col gap-4">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/80 hover:text-white text-sm uppercase tracking-widest py-2 border-b border-white/5"
              style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:0298284654"
            className="mt-2 text-center border border-[#C8A040] text-[#C8A040] text-sm uppercase tracking-widest py-3"
            style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
          >
            Réserver — 02.98.28.46.54
          </a>
        </div>
      )}
    </nav>
  )
}
