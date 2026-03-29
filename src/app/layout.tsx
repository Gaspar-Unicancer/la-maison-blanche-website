import type { Metadata } from 'next'
import { Oswald, Lora } from 'next/font/google'
import './globals.css'

const oswald = Oswald({
  variable: '--font-oswald',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

const lora = Lora({
  variable: '--font-lora',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'La Maison Blanche — Bistrot de la Rade · Brest',
  description: 'Cuisine sans chichis et locale au possible. Bistrot de la Rade à Brest. Déjeuner, terrasse, location de salle. Réservations au 02.98.28.46.54.',
  keywords: 'bistrot, restaurant, brest, rade, cuisine locale, déjeuner, terrasse, location salle',
  openGraph: {
    title: 'La Maison Blanche — Bistrot de la Rade',
    description: 'Cuisine sans chichis et locale au possible, à deux pas de la rade de Brest.',
    type: 'website',
    locale: 'fr_FR',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${oswald.variable} ${lora.variable}`}>
      <body className="min-h-full antialiased">
        {children}
      </body>
    </html>
  )
}
