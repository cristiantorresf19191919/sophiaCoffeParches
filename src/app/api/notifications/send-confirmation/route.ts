import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase-admin'
import { notificationSchema } from '@/lib/validators'
import { COLLECTIONS } from '@/lib/constants'
import type { NotificationResult } from '@/types/notification'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = notificationSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      )
    }

    const {
      registrationId,
      eventId,
      eventTitle,
      eventDate,
      eventTime,
      eventLocation,
      fullName,
      phoneNumber,
      email,
    } = parsed.data

    const result: NotificationResult = {
      emailSent: false,
      whatsappSent: false,
      errors: [],
    }

    // Send email via Resend
    if (email && process.env.RESEND_API_KEY) {
      try {
        const { Resend } = await import('resend')
        const resend = new Resend(process.env.RESEND_API_KEY)

        await resend.emails.send({
          from: 'Noir Events <onboarding@resend.dev>',
          to: email,
          subject: `Confirmación: ${eventTitle}`,
          html: `
            <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #1a1a2e; color: #e0d5c1; padding: 40px; border-radius: 12px;">
              <h1 style="color: #c4a35a; font-size: 24px; margin-bottom: 8px;">Reserva Confirmada</h1>
              <p style="margin-bottom: 24px;">Hola <strong>${fullName}</strong>, tu reserva ha sido confirmada.</p>
              <div style="background: #16213e; padding: 20px; border-radius: 8px; border-left: 3px solid #c4a35a;">
                <h2 style="color: #c4a35a; font-size: 18px; margin: 0 0 12px 0;">${eventTitle}</h2>
                <p style="margin: 4px 0;">📅 ${eventDate}</p>
                <p style="margin: 4px 0;">🕐 ${eventTime}</p>
                <p style="margin: 4px 0;">📍 ${eventLocation}</p>
              </div>
              <p style="margin-top: 24px; font-size: 14px; color: #888;">Te esperamos. — Noir Events</p>
            </div>
          `,
        })
        result.emailSent = true
      } catch (err) {
        result.errors.push(`Email error: ${err instanceof Error ? err.message : 'Unknown'}`)
      }
    }

    // Send WhatsApp via Twilio
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      try {
        const twilio = await import('twilio')
        const client = twilio.default(
          process.env.TWILIO_ACCOUNT_SID,
          process.env.TWILIO_AUTH_TOKEN
        )

        const cleanPhone = phoneNumber.replace(/\D/g, '')
        const toPhone = cleanPhone.startsWith('57') ? cleanPhone : `57${cleanPhone}`

        await client.messages.create({
          body: `✨ *Noir Events — Reserva Confirmada*\n\nHola ${fullName}, tu lugar está asegurado.\n\n📌 *${eventTitle}*\n📅 ${eventDate}\n🕐 ${eventTime}\n📍 ${eventLocation}\n\n¡Te esperamos!`,
          from: process.env.TWILIO_WHATSAPP_FROM || 'whatsapp:+14155238886',
          to: `whatsapp:+${toPhone}`,
        })
        result.whatsappSent = true
      } catch (err) {
        result.errors.push(`WhatsApp error: ${err instanceof Error ? err.message : 'Unknown'}`)
      }
    }

    // Update notification status in Firestore
    const adminDb = getAdminDb()
    if (adminDb && (result.emailSent || result.whatsappSent)) {
      try {
        const regRef = adminDb
          .collection(COLLECTIONS.EVENTS)
          .doc(eventId)
          .collection(COLLECTIONS.REGISTRATIONS)
          .doc(registrationId)

        const updates: Record<string, boolean> = {}
        if (result.emailSent) updates['notificationsSent.emailConfirmation'] = true
        if (result.whatsappSent) updates['notificationsSent.whatsappConfirmation'] = true

        await regRef.update(updates)
      } catch (err) {
        result.errors.push('Failed to update notification status')
      }
    }

    return NextResponse.json(result)
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to send notifications' },
      { status: 500 }
    )
  }
}
