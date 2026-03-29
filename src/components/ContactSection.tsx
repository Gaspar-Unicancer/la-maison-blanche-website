'use client'

import { useState } from 'react'
import { SiteContent } from '@/lib/content'

export default function ContactSection({ content }: { content: SiteContent }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-[#2A2A2A] py-20 md:py-28 px-4">
      <div className="max-w-5xl mx-auto">

        {/* En-tête */}
        <div className="text-center mb-14 reveal">
          <p
            className="text-[#C8A040] text-xs uppercase tracking-[0.3em] mb-4"
            style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
          >
            {content.contact_subtitle}
          </p>
          <h2
            className="text-white font-bold"
            style={{
              fontFamily: 'var(--font-oswald), Oswald, sans-serif',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
            }}
          >
            {content.contact_title}
          </h2>
          <div className="divider-gold mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Infos pratiques */}
          <div className="reveal space-y-8">

            {/* Horaires */}
            <div>
              <h3
                className="text-[#C8A040] text-xs uppercase tracking-widest mb-4"
                style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
              >
                {content.horaires_titre}
              </h3>
              <p
                className="text-white/65 text-sm leading-relaxed whitespace-pre-line"
                style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
              >
                {content.horaires_texte}
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3
                className="text-[#C8A040] text-xs uppercase tracking-widest mb-4"
                style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
              >
                Coordonnées
              </h3>
              <div className="space-y-3">
                <a
                  href={`tel:${content.telephone?.replace(/\./g, '')}`}
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
                  style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
                >
                  <span className="text-[#C8A040] text-base">📞</span>
                  {content.telephone}
                </a>
                <p className="flex items-center gap-3 text-white/50 text-sm" style={{ fontFamily: 'var(--font-lora), Lora, serif' }}>
                  <span className="text-[#C8A040] text-base">📍</span>
                  {content.adresse}
                </p>
              </div>
            </div>

            {/* CTA téléphone */}
            <a
              href={`tel:${content.telephone?.replace(/\./g, '')}`}
              className="inline-flex items-center gap-3 border border-[#C8A040] text-[#C8A040] text-sm uppercase tracking-widest px-6 py-3.5 hover:bg-[#C8A040] hover:text-[#111111] transition-all duration-200"
              style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
            >
              Appeler directement
            </a>

          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="reveal space-y-4">

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/40 text-xs uppercase tracking-widest mb-2 block" style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}>
                  Nom
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[#1A1A1A] border border-white/10 text-white text-sm px-4 py-3 focus:outline-none focus:border-[#C8A040] transition-colors"
                  style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
                />
              </div>
              <div>
                <label className="text-white/40 text-xs uppercase tracking-widest mb-2 block" style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-[#1A1A1A] border border-white/10 text-white text-sm px-4 py-3 focus:outline-none focus:border-[#C8A040] transition-colors"
                  style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
                />
              </div>
            </div>

            <div>
              <label className="text-white/40 text-xs uppercase tracking-widest mb-2 block" style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}>
                Sujet
              </label>
              <select
                value={form.subject}
                onChange={e => setForm({ ...form, subject: e.target.value })}
                className="w-full bg-[#1A1A1A] border border-white/10 text-white text-sm px-4 py-3 focus:outline-none focus:border-[#C8A040] transition-colors"
                style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
              >
                <option value="">Choisir un sujet…</option>
                <option value="reservation">Réservation table</option>
                <option value="location">Location de salle</option>
                <option value="info">Renseignement</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div>
              <label className="text-white/40 text-xs uppercase tracking-widest mb-2 block" style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}>
                Message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#1A1A1A] border border-white/10 text-white text-sm px-4 py-3 focus:outline-none focus:border-[#C8A040] transition-colors resize-none"
                style={{ fontFamily: 'var(--font-lora), Lora, serif' }}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-[#C8A040] text-[#111111] font-semibold text-sm uppercase tracking-widest py-3.5 hover:bg-[#b8902e] disabled:opacity-50 transition-all duration-200"
              style={{ fontFamily: 'var(--font-oswald), Oswald, sans-serif' }}
            >
              {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
            </button>

            {status === 'sent' && (
              <p className="text-green-400 text-sm text-center" style={{ fontFamily: 'var(--font-lora), Lora, serif' }}>
                ✓ Message envoyé ! Nous vous répondrons rapidement.
              </p>
            )}
            {status === 'error' && (
              <p className="text-red-400 text-sm text-center" style={{ fontFamily: 'var(--font-lora), Lora, serif' }}>
                Une erreur est survenue. Appelez-nous directement.
              </p>
            )}

          </form>

        </div>
      </div>
    </section>
  )
}
