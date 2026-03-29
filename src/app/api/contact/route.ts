import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Champs manquants' }, { status: 400 })
    }

    // Sauvegarde dans Supabase
    await supabase.from('contact_messages').insert({
      name,
      email,
      subject: subject || '',
      message,
    })

    // Envoi email via Resend (configurer RESEND_API_KEY dans .env.local)
    // Instructions : https://resend.com/docs/send-with-nextjs
    //
    // import { Resend } from 'resend'
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'contact@lamaisonblanche-brest.fr',
    //   to: 'votre-email@example.com',
    //   subject: `[La Maison Blanche] Nouveau message — ${subject}`,
    //   html: `<p><strong>${name}</strong> (${email})</p><p>${message}</p>`,
    // })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
