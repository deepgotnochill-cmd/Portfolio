import { NextResponse } from 'next/server'
import { profile } from '@/data/portfolio'

export async function POST(req: Request) {
  try {
    const { name, email, topic, message } = await req.json()
    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: 'Missing fields' }, { status: 400 })
    }

    const web3Key = process.env.WEB3FORMS_ACCESS_KEY
    if (web3Key) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `[Portfolio · ${topic || 'Inquiry'}] from ${name}`,
          from_name: name,
          email,
          message,
        }),
      })
      const data = await res.json()
      if (data.success) return NextResponse.json({ ok: true })
    }

    const resendKey = process.env.RESEND_API_KEY
    if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [profile.email],
          reply_to: email,
          subject: `[Portfolio · ${topic || 'Inquiry'}] from ${name}`,
          text: `From: ${name} (${email})\nTopic: ${topic}\n\n${message}`,
        }),
      })
      if (res.ok) return NextResponse.json({ ok: true })
    }

    return NextResponse.json({ ok: false, fallback: true })
  } catch {
    return NextResponse.json({ ok: false, fallback: true }, { status: 500 })
  }
}
