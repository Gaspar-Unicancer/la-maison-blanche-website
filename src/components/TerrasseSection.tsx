import Image from 'next/image'
import { SiteContent, getImageUrl } from '@/lib/content'

export default function TerrasseSection({ content }: { content: SiteContent }) {
  const terrasseImg = getImageUrl(content, 'img_terrasse')

  return (
    <section id="terrasse" className="relative py-20 md:py-32 overflow-hidden bg-[#111111]">

      {/* Photo plein largeur en fond */}
      <div className="absolute inset-0">
        <Image
          src={terrasseImg}
          alt="Terrasse La Maison Blanche"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#111111]/75" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center reveal">
        <p
          className="text-[#C8A040] text-xs uppercase tracking-[0.3em] mb-4"
          style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
        >
          Plein air · Bord de rade
        </p>
        <h2
          className="text-white font-bold mb-6 leading-tight"
          style={{
            fontFamily: 'var(--font-oswald), Oswald, sans-serif',
            fontSize: 'clamp(2rem, 5vw, 3rem)',
          }}
        >
          {content.terrasse_title}
        </h2>
        <div className="divider-gold" />
        <p
          className="text-white/70 mt-6 leading-relaxed text-base"
          style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
        >
          {content.terrasse_text}
        </p>
      </div>

    </section>
  )
}
