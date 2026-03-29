import Image from 'next/image'
import { SiteContent } from '@/lib/content'

export default function Footer({ content }: { content: SiteContent }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 py-12 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

        {/* Logo + tagline */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <Image src="/images/logo.jpg" alt="La Maison Blanche" width={64} height={64} className="rounded-full" />
          <div>
            <p className="font-semibold text-white uppercase tracking-widest text-sm" style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}>
              La Maison Blanche
            </p>
            <p className="text-white/40 text-xs mt-1">{content.footer_tagline}</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center md:text-left">
          <p className="text-[#C8A040] text-xs uppercase tracking-widest mb-4" style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}>
            Navigation
          </p>
          <div className="flex flex-col gap-2">
            {['#cadre', '#cuisine', '#terrasse', '#location', '#contact'].map((href, i) => (
              <a key={href} href={href} className="text-white/50 hover:text-white text-sm transition-colors">
                {['Le Cadre', 'La Cuisine', 'La Terrasse', 'Location de Salle', 'Contact'][i]}
              </a>
            ))}
          </div>
        </div>

        {/* Coordonnées */}
        <div className="text-center md:text-left">
          <p className="text-[#C8A040] text-xs uppercase tracking-widest mb-4" style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}>
            Contact
          </p>
          <div className="flex flex-col gap-2">
            <a href={`tel:${content.telephone?.replace(/\./g, '')}`} className="text-white/70 hover:text-white text-sm transition-colors">
              📞 {content.telephone}
            </a>
            <p className="text-white/50 text-sm">{content.adresse}</p>
            <div className="mt-2 text-white/40 text-xs whitespace-pre-line">
              {content.horaires_texte}
            </div>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-white/20 text-xs">
          {content.footer_copy} {year} — Tous droits réservés
        </p>
        <a href="/admin" className="text-white/15 hover:text-white/40 text-xs transition-colors">
          Espace admin
        </a>
      </div>
    </footer>
  )
}
