'use client'

import { useEffect, useState } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { COLLECTIONS } from '@/lib/constants'
import { MOCK_EVENTS } from '@/lib/mock-data'
import type { NoirEvent } from '@/types/event'

export function useEventDetail(eventId: string | null) {
  const [event, setEvent] = useState<NoirEvent | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!eventId) {
      setLoading(false)
      return
    }

    // If Firebase is not configured, use mock data
    if (!db) {
      const timer = setTimeout(() => {
        const found = MOCK_EVENTS.find((e) => e.id === eventId)
        setEvent(found || null)
        if (!found) setError('Evento no encontrado')
        setLoading(false)
      }, 500)
      return () => clearTimeout(timer)
    }

    const eventRef = doc(db, COLLECTIONS.EVENTS, eventId)

    const unsubscribe = onSnapshot(
      eventRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setEvent({ id: snapshot.id, ...snapshot.data() } as NoirEvent)
        } else {
          // Try mock data
          const found = MOCK_EVENTS.find((e) => e.id === eventId)
          setEvent(found || null)
          if (!found) setError('Evento no encontrado')
        }
        setLoading(false)
      },
      () => {
        const found = MOCK_EVENTS.find((e) => e.id === eventId)
        setEvent(found || null)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [eventId])

  return { event, loading, error }
}
