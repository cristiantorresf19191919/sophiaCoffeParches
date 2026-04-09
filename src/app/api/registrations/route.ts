import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase-admin'
import { registrationSchema } from '@/lib/validators'
import { COLLECTIONS } from '@/lib/constants'
import { FieldValue } from 'firebase-admin/firestore'

export async function POST(request: NextRequest) {
  try {
    const adminDb = getAdminDb()
    if (!adminDb) {
      return NextResponse.json(
        { error: 'Firebase Admin not configured' },
        { status: 500 }
      )
    }

    const body = await request.json()
    const parsed = registrationSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      )
    }

    const { eventId, fullName, phoneNumber, email, notes } = parsed.data
    const compositeKey = `${eventId}_${phoneNumber.replace(/\D/g, '')}`

    // Run transaction: check capacity + create registration + increment count
    const registrationId = await adminDb.runTransaction(async (transaction) => {
      const eventRef = adminDb.collection(COLLECTIONS.EVENTS).doc(eventId)
      const eventDoc = await transaction.get(eventRef)

      if (!eventDoc.exists) {
        throw new Error('Evento no encontrado')
      }

      const eventData = eventDoc.data()!
      const currentCount = eventData.registrationCount || 0
      const capacity = eventData.capacity || 0

      if (currentCount >= capacity) {
        throw new Error('El evento está lleno. No hay cupos disponibles.')
      }

      if (!eventData.isActive) {
        throw new Error('Este evento no está activo')
      }

      // Check for duplicate
      const duplicateQuery = await adminDb
        .collection(COLLECTIONS.EVENTS)
        .doc(eventId)
        .collection(COLLECTIONS.REGISTRATIONS)
        .where('compositeKey', '==', compositeKey)
        .limit(1)
        .get()

      if (!duplicateQuery.empty) {
        throw new Error('Ya estás registrado en este evento con este número de teléfono')
      }

      // Create registration
      const registrationRef = adminDb
        .collection(COLLECTIONS.EVENTS)
        .doc(eventId)
        .collection(COLLECTIONS.REGISTRATIONS)
        .doc()

      transaction.set(registrationRef, {
        fullName,
        phoneNumber,
        email: email || '',
        notes: notes || '',
        compositeKey,
        registeredAt: FieldValue.serverTimestamp(),
        notificationsSent: {
          emailConfirmation: false,
          whatsappConfirmation: false,
          emailReminder: false,
          whatsappReminder: false,
        },
      })

      // Increment registration count
      transaction.update(eventRef, {
        registrationCount: FieldValue.increment(1),
        updatedAt: FieldValue.serverTimestamp(),
      })

      return registrationRef.id
    })

    return NextResponse.json(
      { success: true, registrationId },
      { status: 201 }
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error al registrarse'
    const status = message.includes('lleno') || message.includes('Ya estás')
      ? 409
      : 500
    return NextResponse.json({ error: message }, { status })
  }
}
