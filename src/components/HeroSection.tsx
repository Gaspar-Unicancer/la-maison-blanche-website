import Image from 'next/image'
import MaritimePattern from './MaritimePattern'
import { SiteContent, getImageUrl } from '@/lib/content'

export default function HeroSection({ content }: { content: SiteContent }) {
  const heroImg = getImageUrl(content, 'img_hero')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#111111]">

      {/* Photo de fond */}
      <div className="absolute inset-0">
        <Image
          src={heroImg}
          alt="La rade de Brest vue depuis La Maison Blanche"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Overlay dégradé */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/60 via-[#111111]/50 to-[#111111]/90" />
      </div>

      {/* Pattern maritime SVG en overlay */}
      <MaritimePattern />

      {/* Contenu central */}
      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">

        {/* Logo badge */}
        <div className="flex justify-center mb-8">
          <Image
            src="/images/logo.jpg"
            alt="Logo La Maison Blanche"
            width={110}
            height={110}
            className="rounded-full shadow-2xl shadow-black/50 animate-fade-in-up"
          />
        </div>

        {/* Tagline */}
        <p
          className="text-[#C8A040] text-xs uppercase tracking-[0.35em] mb-4 animate-fade-in-up-delay-1"
          style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
        >
          {content.hero_subtitle}
        </p>

        {/* Titre principal */}
        <h1
          className="text-white font-bold leading-tight mb-4 animate-fade-in-up-delay-1"
          style={{
            fontFamily: 'var(--font-oswald), Oswald, sans-serif',
            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
            letterSpacing: '0.04em',
          }}
        >
          {content.hero_title}
        </h1>

        {/* Séparateur */}
        <div className="w-10 h-px bg-[#C8A040] mx-auto my-5 animate-fade-in-up-delay-2" />

        {/* Accroche */}
        <p
          className="text-white/60 text-base italic mb-10 animate-fade-in-up-delay-2"
          style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
        >
          {content.hero_tagline}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up-delay-3">
          <a
            href="#cuisine"
            className="bg-[#C8A040] text-[#111111] font-semibold text-sm uppercase tracking-widest px-8 py-3.5 hover:bg-[#b8902e] transition-all duration-200"
            style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
          >
            {content.hero_cta1}
          </a>
          <a
            href="tel:0298284654"
            className="border border-white/40 text-white text-sm uppercase tracking-widest px-8 py-3.5 hover:border-[#C8A040] hover:text-[#C8A040] transition-all duration-200"
            style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
          >
            {content.hero_cta2}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/30 text-[10px] uppercase tracking-widest" style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}>
          Découvrir
        </span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className="text-white/30">
          <path d="M8 0v20M1 13l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>

    </section>
  )
}
