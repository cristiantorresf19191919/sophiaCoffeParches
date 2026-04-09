'use client'

import { useEffect, useState } from 'react'
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { COLLECTIONS } from '@/lib/constants'
import type { Registration } from '@/types/registration'

// Mock registrations for demo mode
function generateMockRegistrations(eventId: string): Registration[] {
  const names = [
    'Valentina Rodríguez', 'Santiago Martínez', 'Isabella García',
    'Mateo López', 'Sofía Hernández', 'Daniel Torres',
    'Camila Sánchez', 'Sebastián Ramírez', 'Mariana Castro',
    'Alejandro Ruiz', 'Luciana Moreno', 'Andrés Vargas',
  ]

  const now = Date.now()
  return names.slice(0, 5 + Math.floor(Math.random() * 7)).map((name, i) => ({
    id: `mock-reg-${i}`,
    fullName: name,
    phoneNumber: `30${String(Math.floor(Math.random() * 100000000)).padStart(8, '0')}`,
    email: i % 3 === 0 ? `${name.split(' ')[0].toLowerCase()}@email.com` : undefined,
    notes: i % 4 === 0 ? 'Mesa cerca a la barra, por favor' : undefined,
    compositeKey: `${eventId}_30${i}`,
    registeredAt: Timestamp.fromMillis(now - i * 3600000 * (1 + Math.random() * 12)),
    notificationsSent: {
      emailConfirmation: i % 3 === 0,
      whatsappConfirmation: true,
      emailReminder: false,
      whatsappReminder: false,
    },
  }))
}

export function useRegistrations(eventId: string | null) {
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!eventId) {
      setLoading(false)
      return
    }

    // Demo mode: return mock registrations
    if (!db) {
      const timer = setTimeout(() => {
        setRegistrations(generateMockRegistrations(eventId))
        setLoading(false)
      }, 600)
      return () => clearTimeout(timer)
    }

    const registrationsRef = collection(
      db,
      COLLECTIONS.EVENTS,
      eventId,
      COLLECTIONS.REGISTRATIONS
    )
    const q = query(registrationsRef, orderBy('registeredAt', 'desc'))

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Registration[]
        setRegistrations(data)
        setLoading(false)
        setError(null)
      },
      (err) => {
        console.error('Error fetching registrations:', err)
        setError('Error al cargar registros')
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [eventId])

  return { registrations, loading, error }
}
