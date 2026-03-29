import Image from 'next/image'
import { SiteContent, getImageUrl } from '@/lib/content'

export default function CadreSection({ content }: { content: SiteContent }) {
  const cadreImg = getImageUrl(content, 'img_cadre')

  return (
    <section id="cadre" className="bg-[#1A1A1A] py-20 md:py-28 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Texte */}
        <div className="reveal">
          <p
            className="text-[#C8A040] text-xs uppercase tracking-[0.3em] mb-4"
            style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
          >
            {content.cadre_subtitle}
          </p>
          <h2
            className="text-white font-bold mb-6 leading-tight"
            style={{
              fontFamily: 'var(--font-oswald), Oswald, sans-serif',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
            }}
          >
            {content.cadre_title}
          </h2>
          <div className="w-10 h-px bg-[#C8A040] mb-8" />
          <p
            className="text-white/65 leading-relaxed text-base"
            style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
          >
            {content.cadre_text}
          </p>

          {/* Points clés */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { icon: '⚓', label: 'Bord de Rade' },
              { icon: '🛶', label: 'Accès Kayaks' },
              { icon: '🌊', label: 'Vue sur l\'eau' },
              { icon: '☀️', label: 'Terrasse' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="text-xl">{item.icon}</span>
                <span
                  className="text-white/50 text-xs uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Photo */}
        <div className="reveal relative aspect-[4/3] overflow-hidden">
          <Image
            src={cadreImg}
            alt="Cadre exceptionnel bord de rade"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/30 to-transparent" />
        </div>

      </div>
    </section>
  )
}
