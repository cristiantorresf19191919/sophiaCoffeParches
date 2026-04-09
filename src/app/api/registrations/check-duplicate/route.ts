import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase-admin'
import { COLLECTIONS } from '@/lib/constants'

export async function POST(request: NextRequest) {
  try {
    const adminDb = getAdminDb()
    if (!adminDb) {
      return NextResponse.json({ isDuplicate: false })
    }

    const { eventId, phoneNumber } = await request.json()

    if (!eventId || !phoneNumber) {
      return NextResponse.json(
        { error: 'eventId and phoneNumber are required' },
        { status: 400 }
      )
    }

    const compositeKey = `${eventId}_${phoneNumber.replace(/\D/g, '')}`

    const snapshot = await adminDb
      .collection(COLLECTIONS.EVENTS)
      .doc(eventId)
      .collection(COLLECTIONS.REGISTRATIONS)
      .where('compositeKey', '==', compositeKey)
      .limit(1)
      .get()

    return NextResponse.json({ isDuplicate: !snapshot.empty })
  } catch {
    return NextResponse.json({ isDuplicate: false })
  }
}
