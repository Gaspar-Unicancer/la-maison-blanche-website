'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { defaultContent, imageSlots, updateContent, type SiteContent } from '@/lib/content'

// ── Types ────────────────────────────────────────────────────────────
type Tab = 'textes' | 'images' | 'horaires' | 'messages'
type Message = { id: string; name: string; email: string; subject: string; message: string; read: boolean; created_at: string }

// ── Sections de textes à éditer ──────────────────────────────────────
const textSections = [
  {
    label: 'Hero',
    keys: [
      { key: 'hero_title', label: 'Titre principal' },
      { key: 'hero_subtitle', label: 'Sous-titre (ex: Bistrot de la Rade · Brest)' },
      { key: 'hero_tagline', label: 'Accroche italique' },
      { key: 'hero_cta1', label: 'Bouton principal' },
      { key: 'hero_cta2', label: 'Bouton secondaire' },
    ],
  },
  {
    label: 'Le Cadre',
    keys: [
      { key: 'cadre_subtitle', label: 'Surtitre (petit)' },
      { key: 'cadre_title', label: 'Titre' },
      { key: 'cadre_text', label: 'Texte descriptif', multiline: true },
    ],
  },
  {
    label: 'La Cuisine',
    keys: [
      { key: 'cuisine_subtitle', label: 'Surtitre' },
      { key: 'cuisine_title', label: 'Titre' },
      { key: 'cuisine_text', label: 'Texte descriptif', multiline: true },
      { key: 'cuisine_menu_label', label: 'Titre menu semaine' },
      { key: 'cuisine_menu_dates', label: 'Dates du menu' },
    ],
  },
  {
    label: 'La Terrasse',
    keys: [
      { key: 'terrasse_title', label: 'Titre' },
      { key: 'terrasse_text', label: 'Texte', multiline: true },
    ],
  },
  {
    label: 'Location de Salle',
    keys: [
      { key: 'location_subtitle', label: 'Surtitre' },
      { key: 'location_title', label: 'Titre' },
      { key: 'location_text', label: 'Texte descriptif', multiline: true },
      { key: 'location_capacite', label: 'Capacité (ex: jusqu\'à 50 personnes)' },
      { key: 'location_cta', label: 'Texte du bouton' },
    ],
  },
  {
    label: 'Contact & Horaires',
    keys: [
      { key: 'contact_title', label: 'Titre section contact' },
      { key: 'contact_subtitle', label: 'Sous-titre' },
      { key: 'horaires_titre', label: 'Titre horaires' },
      { key: 'horaires_texte', label: 'Horaires (une ligne par entrée)', multiline: true },
      { key: 'adresse', label: 'Adresse' },
      { key: 'telephone', label: 'Téléphone (ex: 02.98.28.46.54)' },
      { key: 'email', label: 'Email de contact' },
    ],
  },
  {
    label: 'Footer',
    keys: [
      { key: 'footer_tagline', label: 'Tagline footer' },
    ],
  },
]

// ── Composant principal ───────────────────────────────────────────────
export default function AdminPage() {
  const [session, setSession] = useState<boolean | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [activeTab, setActiveTab] = useState<Tab>('textes')
  const [content, setContent] = useState<SiteContent>({ ...defaultContent })
  const [saving, setSaving] = useState<string | null>(null)
  const [saved, setSaved] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [uploading, setUploading] = useState<string | null>(null)

  // Auth check
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(!!data.session)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, s) => {
      setSession(!!s)
    })
    return () => subscription.unsubscribe()
  }, [])

  // Charger le contenu
  const loadContent = useCallback(async () => {
    const { data } = await supabase.from('site_content').select('id, value')
    if (data) {
      const loaded = { ...defaultContent }
      data.forEach((row: { id: string; value: string }) => { loaded[row.id] = row.value })
      setContent(loaded)
    }
  }, [])

  // Charger les messages
  const loadMessages = useCallback(async () => {
    const { data } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50)
    if (data) setMessages(data)
  }, [])

  useEffect(() => {
    if (session) {
      loadContent()
      loadMessages()
    }
  }, [session, loadContent, loadMessages])

  // Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setLoginError('Email ou mot de passe incorrect')
  }

  // Logout
  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  // Sauvegarder un champ texte
  const handleSave = async (key: string, value: string) => {
    setSaving(key)
    await updateContent(key, value)
    setSaving(null)
    setSaved(key)
    setTimeout(() => setSaved(null), 2000)
  }

  // Upload image
  const handleImageUpload = async (slotKey: string, file: File) => {
    setUploading(slotKey)
    try {
      const ext = file.name.split('.').pop()
      const path = `${slotKey}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from('site-images')
        .upload(path, file, { upsert: true })

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('site-images')
        .getPublicUrl(path)

      await updateContent(slotKey, publicUrl)
      setContent(prev => ({ ...prev, [slotKey]: publicUrl }))
    } catch (err) {
      console.error('Upload error:', err)
      alert('Erreur lors de l\'upload. Vérifiez que le bucket "site-images" existe dans Supabase Storage.')
    }
    setUploading(null)
  }

  // Marquer message comme lu
  const markRead = async (id: string) => {
    await supabase.from('contact_messages').update({ read: true }).eq('id', id)
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m))
  }

  // ── Login screen ────────────────────────────────────────────────────
  if (session === null) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-700 rounded-full animate-spin" />
    </div>
  )

  if (!session) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 w-full max-w-sm">
        <div className="flex justify-center mb-6">
          <Image src="/images/logo.jpg" alt="La Maison Blanche" width={64} height={64} className="rounded-full" />
        </div>
        <h1 className="text-center text-lg font-semibold text-gray-900 mb-1">Espace Admin</h1>
        <p className="text-center text-sm text-gray-500 mb-6">La Maison Blanche</p>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Email</label>
            <input
              type="email" required value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-wide block mb-1">Mot de passe</label>
            <input
              type="password" required value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
            />
          </div>
          {loginError && <p className="text-red-500 text-xs">{loginError}</p>}
          <button
            type="submit"
            className="w-full bg-amber-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-amber-700 transition-colors"
          >
            Se connecter
          </button>
        </form>
      </div>
    </div>
  )

  // ── Dashboard ───────────────────────────────────────────────────────
  const unreadCount = messages.filter(m => !m.read).length

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.jpg" alt="" width={32} height={32} className="rounded-full" />
            <div>
              <span className="font-semibold text-gray-900 text-sm">La Maison Blanche</span>
              <span className="text-gray-400 text-xs ml-2">— Admin</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              className="text-xs text-gray-500 hover:text-gray-700 border border-gray-200 rounded px-3 py-1.5 transition-colors"
            >
              Voir le site ↗
            </a>
            <button
              onClick={handleLogout}
              className="text-xs text-gray-500 hover:text-red-500 transition-colors"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 flex gap-0">
          {([
            { id: 'textes', label: 'Textes' },
            { id: 'images', label: 'Images' },
            { id: 'horaires', label: 'Horaires' },
            { id: 'messages', label: `Messages${unreadCount > 0 ? ` (${unreadCount})` : ''}` },
          ] as { id: Tab; label: string }[]).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-amber-500 text-amber-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Contenu */}
      <main className="max-w-5xl mx-auto px-4 py-8">

        {/* ── Onglet Textes ── */}
        {activeTab === 'textes' && (
          <div className="space-y-6">
            <p className="text-sm text-gray-500">
              Modifiez les textes du site. Les changements sont appliqués automatiquement sur le site (délai max 60 secondes).
            </p>
            {textSections.map(section => (
              <div key={section.label} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 border-b border-gray-200 px-5 py-3">
                  <h2 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">{section.label}</h2>
                </div>
                <div className="p-5 space-y-5">
                  {section.keys.map(({ key, label, multiline }) => (
                    <div key={key}>
                      <label className="text-xs text-gray-500 block mb-1.5">{label}</label>
                      <div className="flex gap-2">
                        {multiline ? (
                          <textarea
                            rows={3}
                            value={content[key] || ''}
                            onChange={e => setContent(prev => ({ ...prev, [key]: e.target.value }))}
                            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 resize-y"
                          />
                        ) : (
                          <input
                            type="text"
                            value={content[key] || ''}
                            onChange={e => setContent(prev => ({ ...prev, [key]: e.target.value }))}
                            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400"
                          />
                        )}
                        <button
                          onClick={() => handleSave(key, content[key] || '')}
                          disabled={saving === key}
                          className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            saved === key
                              ? 'bg-green-100 text-green-700'
                              : 'bg-amber-500 text-white hover:bg-amber-600'
                          }`}
                        >
                          {saving === key ? '…' : saved === key ? '✓' : 'Sauver'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Onglet Images ── */}
        {activeTab === 'images' && (
          <div className="space-y-4">
            <p className="text-sm text-gray-500">
              Remplacez les images du site. Formats acceptés : JPG, WebP, PNG. L&apos;image est mise en ligne instantanément.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {imageSlots.map(slot => {
                const currentSrc = content[slot.key] || slot.defaultSrc
                const isUploading = uploading === slot.key

                return (
                  <div key={slot.key} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    {/* Aperçu image */}
                    <div className="relative aspect-[16/9] bg-gray-100 overflow-hidden">
                      {currentSrc && (
                        <Image
                          src={currentSrc}
                          alt={slot.label}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          unoptimized={currentSrc.startsWith('http')}
                        />
                      )}
                      {isUploading && (
                        <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                          <div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
                        </div>
                      )}
                    </div>

                    {/* Infos + upload */}
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{slot.label}</p>
                          <p className="text-gray-400 text-xs mt-0.5">{slot.description}</p>
                        </div>
                      </div>
                      <p className="text-gray-400 text-xs mb-3 font-mono">{slot.format}</p>
                      <label className={`flex items-center justify-center gap-2 cursor-pointer border-2 border-dashed rounded-lg py-2.5 text-sm font-medium transition-colors ${
                        isUploading
                          ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                          : 'border-amber-300 text-amber-600 hover:border-amber-500 hover:bg-amber-50'
                      }`}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                        </svg>
                        {isUploading ? 'Upload en cours…' : 'Changer l\'image'}
                        <input
                          type="file"
                          accept="image/jpeg,image/webp,image/png"
                          className="sr-only"
                          disabled={isUploading}
                          onChange={e => {
                            const file = e.target.files?.[0]
                            if (file) handleImageUpload(slot.key, file)
                          }}
                        />
                      </label>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ── Onglet Horaires ── */}
        {activeTab === 'horaires' && (
          <div className="space-y-4">
            <p className="text-sm text-gray-500">
              Modifiez les horaires et informations de contact affichés sur le site.
            </p>
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
              {[
                { key: 'horaires_texte', label: 'Horaires d\'ouverture', multiline: true, placeholder: 'Ex : Ouvert tous les jours\nService du midi : 12h – 14h30' },
                { key: 'telephone', label: 'Numéro de téléphone', placeholder: '02.98.28.46.54' },
                { key: 'adresse', label: 'Adresse complète', placeholder: 'Brest, Finistère (29)' },
                { key: 'email', label: 'Email de contact', placeholder: 'contact@lamaisonblanche-brest.fr' },
              ].map(({ key, label, multiline, placeholder }) => (
                <div key={key}>
                  <label className="text-xs text-gray-500 uppercase tracking-wide block mb-2">{label}</label>
                  <div className="flex gap-2">
                    {multiline ? (
                      <textarea
                        rows={4}
                        value={content[key] || ''}
                        placeholder={placeholder}
                        onChange={e => setContent(prev => ({ ...prev, [key]: e.target.value }))}
                        className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 resize-y"
                      />
                    ) : (
                      <input
                        type="text"
                        value={content[key] || ''}
                        placeholder={placeholder}
                        onChange={e => setContent(prev => ({ ...prev, [key]: e.target.value }))}
                        className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400"
                      />
                    )}
                    <button
                      onClick={() => handleSave(key, content[key] || '')}
                      className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        saved === key ? 'bg-green-100 text-green-700' : 'bg-amber-500 text-white hover:bg-amber-600'
                      }`}
                    >
                      {saved === key ? '✓' : 'Sauver'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Onglet Messages ── */}
        {activeTab === 'messages' && (
          <div className="space-y-3">
            <p className="text-sm text-gray-500">
              Messages reçus via le formulaire de contact ({unreadCount} non lu{unreadCount > 1 ? 's' : ''}).
            </p>
            {messages.length === 0 && (
              <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400 text-sm">
                Aucun message pour l&apos;instant
              </div>
            )}
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`bg-white rounded-xl border p-5 ${msg.read ? 'border-gray-200' : 'border-amber-300'}`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className={`font-medium text-sm ${msg.read ? 'text-gray-700' : 'text-gray-900'}`}>
                      {msg.name}
                      {!msg.read && (
                        <span className="ml-2 bg-amber-500 text-white text-xs px-1.5 py-0.5 rounded">Nouveau</span>
                      )}
                    </p>
                    <p className="text-gray-400 text-xs mt-0.5">
                      {msg.email} · {msg.subject && `${msg.subject} · `}
                      {new Date(msg.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  {!msg.read && (
                    <button
                      onClick={() => markRead(msg.id)}
                      className="shrink-0 text-xs text-gray-400 hover:text-gray-600 border border-gray-200 rounded px-2.5 py-1"
                    >
                      Marquer lu
                    </button>
                  )}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                <a
                  href={`mailto:${msg.email}?subject=Re: ${msg.subject || 'Votre message'}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs text-amber-600 hover:text-amber-700"
                >
                  Répondre par email →
                </a>
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  )
}
