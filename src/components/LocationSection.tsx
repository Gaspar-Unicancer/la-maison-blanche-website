import { SiteContent } from '@/lib/content'

export default function LocationSection({ content }: { content: SiteContent }) {
  return (
    <section id="location" className="bg-[#1A1A1A] py-20 md:py-28 px-4">
      <div className="max-w-5xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* Texte */}
          <div className="reveal">
            <p
              className="text-[#C8A040] text-xs uppercase tracking-[0.3em] mb-4"
              style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
            >
              {content.location_subtitle}
            </p>
            <h2
              className="text-white font-bold mb-6 leading-tight"
              style={{
                fontFamily: 'var(--font-oswald), Oswald, sans-serif',
                fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
              }}
            >
              {content.location_title}
            </h2>
            <div className="w-8 h-px bg-[#C8A040] mb-8" />
            <p
              className="text-white/65 leading-relaxed text-base mb-6"
              style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
            >
              {content.location_text}
            </p>
            <p
              className="text-[#C8A040] text-sm mb-8"
              style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
            >
              {content.location_capacite}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#C8A040] text-[#111111] font-semibold text-sm uppercase tracking-widest px-8 py-3.5 hover:bg-[#b8902e] transition-all duration-200"
              style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
            >
              {content.location_cta}
            </a>
          </div>

          {/* Atouts */}
          <div className="reveal grid grid-cols-1 gap-4">
            {[
              { icon: '🏢', title: 'Repas d\'équipe', desc: 'Déjeuner ou dîner en équipe dans un cadre atypique' },
              { icon: '🎉', title: 'Anniversaires', desc: 'Célébrez vos moments importants face à la rade' },
              { icon: '🤝', title: 'Séminaires & Réunions', desc: 'Un espace chaleureux pour vos événements pro' },
              { icon: '🏛️', title: 'Associations', desc: 'Tarifs adaptés pour les événements associatifs' },
            ].map(item => (
              <div key={item.title} className="bg-[#2A2A2A] border border-white/5 p-5 flex gap-4 items-start hover:border-[#C8A040]/30 transition-colors">
                <span className="text-2xl mt-0.5">{item.icon}</span>
                <div>
                  <p
                    className="text-white text-sm font-semibold mb-1"
                    style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
                  >
                    {item.title}
                  </p>
                  <p className="text-white/45 text-xs" style={{ fontFamily: 'var(--font-lora), Lora, serif' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
