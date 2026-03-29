import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin — La Maison Blanche',
  robots: 'noindex, nofollow',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 font-sans" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {children}
    </div>
  )
}
