import Image from 'next/image'
import { SiteContent, getImageUrl } from '@/lib/content'

export default function CuisineSection({ content }: { content: SiteContent }) {
  const plat1 = getImageUrl(content, 'img_plat1')
  const plat2 = getImageUrl(content, 'img_plat2')
  const menuImg = getImageUrl(content, 'img_menu_semaine')

  return (
    <section id="cuisine" className="bg-[#111111] py-20 md:py-28 px-4">
      <div className="max-w-6xl mx-auto">

        {/* En-tête */}
        <div className="text-center mb-14 reveal">
          <p
            className="text-[#C8A040] text-xs uppercase tracking-[0.3em] mb-4"
            style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
          >
            {content.cuisine_subtitle}
          </p>
          <h2
            className="text-white font-bold leading-tight mb-4"
            style={{
              fontFamily: 'var(--font-oswald), Oswald, sans-serif',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
            }}
          >
            {content.cuisine_title}
          </h2>
          <div className="divider-gold" />
          <p
            className="text-white/60 max-w-lg mx-auto mt-4 text-base leading-relaxed"
            style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
          >
            {content.cuisine_text}
          </p>
        </div>

        {/* Grille plats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16 reveal">
          <div className="relative aspect-[4/3] overflow-hidden group">
            <Image
              src={plat1}
              alt="Plat de la Maison Blanche"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden group">
            <Image
              src={plat2}
              alt="Plat cuisiné maison"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        {/* Menu de la semaine */}
        <div className="bg-[#1A1A1A] border border-white/10 p-8 md:p-12 reveal">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

            <div>
              <p
                className="text-[#C8A040] text-xs uppercase tracking-[0.3em] mb-3"
                style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
              >
                {content.cuisine_menu_dates}
              </p>
              <h3
                className="text-white font-semibold text-2xl mb-4"
                style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
              >
                {content.cuisine_menu_label}
              </h3>
              <div className="w-8 h-px bg-[#C8A040] mb-6" />
              <p
                className="text-white/50 text-sm leading-relaxed mb-6"
                style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
              >
                Notre cuisine change chaque semaine au fil du marché et des saisons. Pack lunch à{' '}
                <span className="text-[#C8A040] font-semibold">16,50€</span>{' '}
                — plat + dessert + boisson 33cl ou café.
              </p>
              <a
                href="tel:0298284654"
                className="inline-flex items-center gap-2 border border-[#C8A040] text-[#C8A040] text-xs uppercase tracking-widest px-6 py-3 hover:bg-[#C8A040] hover:text-[#111111] transition-all duration-200"
                style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
              >
                Réserver — 02.98.28.46.54
              </a>
            </div>

            {/* Photo menu de la semaine */}
            <div className="relative aspect-[3/4] overflow-hidden max-w-xs mx-auto md:mx-0 w-full">
              <Image
                src={menuImg}
                alt="Menu de la semaine"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 80vw, 300px"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
