import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase-admin'
import { COLLECTIONS } from '@/lib/constants'

export async function POST(request: NextRequest) {
  try {
    const adminDb = getAdminDb()
    if (!adminDb) {
      return NextResponse.json(
        { error: 'Firebase Admin not configured' },
        { status: 500 }
      )
    }

    // Find events happening tomorrow
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)

    const dayAfter = new Date(tomorrow)
    dayAfter.setDate(dayAfter.getDate() + 1)

    const eventsSnapshot = await adminDb
      .collection(COLLECTIONS.EVENTS)
      .where('isActive', '==', true)
      .where('date', '>=', tomorrow)
      .where('date', '<', dayAfter)
      .get()

    let remindersSent = 0
    const errors: string[] = []

    for (const eventDoc of eventsSnapshot.docs) {
      const eventData = eventDoc.data()

      const registrationsSnapshot = await adminDb
        .collection(COLLECTIONS.EVENTS)
        .doc(eventDoc.id)
        .collection(COLLECTIONS.REGISTRATIONS)
        .where('notificationsSent.emailReminder', '==', false)
        .get()

      for (const regDoc of registrationsSnapshot.docs) {
        const reg = regDoc.data()

        // Send email reminder via Resend
        if (reg.email && process.env.RESEND_API_KEY) {
          try {
            const { Resend } = await import('resend')
            const resend = new Resend(process.env.RESEND_API_KEY)

            await resend.emails.send({
              from: 'Noir Events <onboarding@resend.dev>',
              to: reg.email,
              subject: `Recordatorio: ${eventData.title} es mañana`,
              html: `
                <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #1a1a2e; color: #e0d5c1; padding: 40px; border-radius: 12px;">
                  <h1 style="color: #c4a35a;">Recordatorio de Evento</h1>
                  <p>Hola <strong>${reg.fullName}</strong>, te recordamos que mañana tienes un evento.</p>
                  <div style="background: #16213e; padding: 20px; border-radius: 8px; border-left: 3px solid #c4a35a;">
                    <h2 style="color: #c4a35a; margin: 0 0 12px 0;">${eventData.title}</h2>
                    <p>🕐 ${eventData.startTime} - ${eventData.endTime}</p>
                    <p>📍 ${eventData.location}</p>
                  </div>
                  <p style="margin-top: 24px; font-size: 14px; color: #888;">¡No faltes! — Noir Events</p>
                </div>
              `,
            })

            await regDoc.ref.update({
              'notificationsSent.emailReminder': true,
            })
            remindersSent++
          } catch (err) {
            errors.push(`Email reminder failed for ${reg.fullName}: ${err}`)
          }
        }

        // Send WhatsApp reminder via Twilio
        if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
          try {
            const twilio = await import('twilio')
            const client = twilio.default(
              process.env.TWILIO_ACCOUNT_SID,
              process.env.TWILIO_AUTH_TOKEN
            )

            const cleanPhone = reg.phoneNumber.replace(/\D/g, '')
            const toPhone = cleanPhone.startsWith('57') ? cleanPhone : `57${cleanPhone}`

            await client.messages.create({
              body: `🔔 *Noir Events — Recordatorio*\n\nHola ${reg.fullName}, te recordamos que mañana tienes:\n\n📌 *${eventData.title}*\n🕐 ${eventData.startTime} - ${eventData.endTime}\n📍 ${eventData.location}\n\n¡Te esperamos!`,
              from: process.env.TWILIO_WHATSAPP_FROM || 'whatsapp:+14155238886',
              to: `whatsapp:+${toPhone}`,
            })

            await regDoc.ref.update({
              'notificationsSent.whatsappReminder': true,
            })
          } catch (err) {
            errors.push(`WhatsApp reminder failed for ${reg.fullName}: ${err}`)
          }
        }
      }
    }

    return NextResponse.json({
      success: true,
      remindersSent,
      errors,
    })
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to send reminders' },
      { status: 500 }
    )
  }
}
