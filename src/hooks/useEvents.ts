'use client'

import { useEffect, useState } from 'react'
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { COLLECTIONS } from '@/lib/constants'
import { MOCK_EVENTS } from '@/lib/mock-data'
import type { NoirEvent } from '@/types/event'

export function useEvents() {
  const [events, setEvents] = useState<NoirEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // If Firebase is not configured, use mock data
    if (!db) {
      const timer = setTimeout(() => {
        setEvents(MOCK_EVENTS)
        setLoading(false)
      }, 800) // Simulate loading for smooth UX
      return () => clearTimeout(timer)
    }

    const eventsRef = collection(db, COLLECTIONS.EVENTS)
    const q = query(
      eventsRef,
      where('isActive', '==', true),
      orderBy('date', 'asc')
    )

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const eventsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as NoirEvent[]
        // Fall back to mock data if Firestore is empty
        setEvents(eventsData.length > 0 ? eventsData : MOCK_EVENTS)
        setLoading(false)
        setError(null)
      },
      (err) => {
        console.error('Error fetching events, using mock data:', err)
        setEvents(MOCK_EVENTS)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  return { events, loading, error }
}
