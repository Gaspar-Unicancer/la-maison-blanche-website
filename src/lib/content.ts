import { supabase } from './supabase'

export type SiteContent = Record<string, string>

// Valeurs par défaut du site (fallback si Supabase vide)
export const defaultContent: SiteContent = {
  // Hero
  hero_title: 'La Maison Blanche',
  hero_subtitle: 'Bistrot de la Rade · Brest',
  hero_tagline: 'Cuisine sans chichis et locale au possible',
  hero_cta1: 'Voir la carte',
  hero_cta2: 'Réserver une table',

  // Le Cadre
  cadre_title: 'Un cadre exceptionnel',
  cadre_subtitle: 'Au bord de la Rade',
  cadre_text: 'À deux pas de la rade de Brest, entre kayaks et galets, La Maison Blanche vous accueille dans un cadre unique. Face à l\'eau, entouré des cabanons colorés du port, notre bistrot vous invite à prendre le temps — celui d\'un bon repas, d\'une terrasse ensoleillée, d\'un moment hors du quotidien.',

  // La Cuisine
  cuisine_title: 'La Cuisine',
  cuisine_subtitle: 'Du marché, locale au possible',
  cuisine_text: 'Chaque semaine, une cuisine de saison pensée avec les producteurs locaux. Pas de chichis, des saveurs vraies, des portions généreuses. Pack lunch à 16,50€ — plat + dessert + boisson.',
  cuisine_cta: 'Voir le menu',
  cuisine_menu_label: 'Menu de la semaine',
  cuisine_menu_dates: 'Menu du mardi au vendredi',

  // La Terrasse
  terrasse_title: 'La Terrasse',
  terrasse_text: 'Quand le soleil est de la partie, notre terrasse devient l\'endroit idéal pour déjeuner face à la rade. Parasols en paille, tables en bois, ambiance décontractée — le bistrot s\'invite dehors.',

  // Location de Salle
  location_title: 'Location de Salle',
  location_subtitle: 'Privatisez notre espace',
  location_text: 'Notre salle est disponible pour vos événements privés et professionnels : repas d\'équipe, anniversaires, réunions associatives, séminaires. Un cadre atypique au bord de la rade pour des moments qui sortent de l\'ordinaire.',
  location_capacite: 'Capacité jusqu\'à 50 personnes',
  location_cta: 'Nous contacter',

  // Contact
  contact_title: 'Nous Trouver',
  contact_subtitle: 'La Maison Blanche · Bistrot de la Rade',
  horaires_titre: 'Horaires d\'ouverture',
  horaires_texte: 'Ouvert tous les jours\nService du déjeuner : 12h – 14h30\n(Horaires à confirmer)',
  adresse: 'Brest, Finistère (29)',
  telephone: '02.98.28.46.54',
  email: 'contact@lamaisonblanche-brest.fr',

  // Footer
  footer_tagline: 'Bistrot de la Rade · Brest',
  footer_copy: '© La Maison Blanche',
}

// Récupère tout le contenu depuis Supabase
export async function getSiteContent(): Promise<SiteContent> {
  try {
    const { data, error } = await supabase
      .from('site_content')
      .select('id, value')

    if (error || !data) return defaultContent

    const content = { ...defaultContent }
    data.forEach((row: { id: string; value: string }) => {
      content[row.id] = row.value
    })
    return content
  } catch {
    return defaultContent
  }
}

// Met à jour une valeur
export async function updateContent(key: string, value: string) {
  const { error } = await supabase
    .from('site_content')
    .upsert({ id: key, value, updated_at: new Date().toISOString() })
  return { error }
}

// ── Images ──────────────────────────────────────────────────────────
// Slots d'images avec label et format attendu
export const imageSlots = [
  {
    key: 'img_hero',
    label: 'Photo Hero (fond principal)',
    description: 'Image plein écran en arrière-plan du hero',
    format: 'Paysage · 1920×1080 recommandé · WebP ou JPG',
    defaultSrc: '/images/plage-devant-le-bistrot.webp',
  },
  {
    key: 'img_cadre',
    label: 'Photo Le Cadre',
    description: 'Section "Un cadre exceptionnel" — colonne droite',
    format: 'Paysage · 800×600 recommandé · WebP ou JPG',
    defaultSrc: '/images/ambiance-bistrot.webp',
  },
  {
    key: 'img_plat1',
    label: 'Photo Plat 1',
    description: 'Première photo de plat dans la section Cuisine',
    format: 'Carré ou Paysage · 800×600 · WebP ou JPG',
    defaultSrc: '/images/assiete-plat.webp',
  },
  {
    key: 'img_plat2',
    label: 'Photo Plat 2',
    description: 'Deuxième photo de plat dans la section Cuisine',
    format: 'Carré ou Paysage · 800×600 · WebP ou JPG',
    defaultSrc: '/images/plat-repas.webp',
  },
  {
    key: 'img_menu_semaine',
    label: '⭐ Menu de la semaine',
    description: 'Photo du menu hebdomadaire — à mettre à jour chaque semaine',
    format: 'Portrait · 900×1200 recommandé · JPG ou WebP',
    defaultSrc: '/images/menu-semaine.jpg',
  },
  {
    key: 'img_terrasse',
    label: 'Photo Terrasse',
    description: 'Section Terrasse — image plein largeur',
    format: 'Paysage large · 1600×800 recommandé · WebP ou JPG',
    defaultSrc: '/images/terrasse.webp',
  },
  {
    key: 'img_facade',
    label: 'Photo Façade / Équipe',
    description: 'Section À propos ou Footer',
    format: 'Paysage · 1200×800 · JPG ou WebP',
    defaultSrc: '/images/facade.jpg',
  },
]

// Récupère l'URL d'une image (Supabase Storage ou fallback local)
export function getImageUrl(content: SiteContent, key: string): string {
  const slot = imageSlots.find(s => s.key === key)
  return content[key] || slot?.defaultSrc || ''
}
