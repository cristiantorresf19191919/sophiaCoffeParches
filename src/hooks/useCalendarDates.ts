'use client'

import { useMemo } from 'react'
import type { NoirEvent, CalendarDateInfo } from '@/types/event'

export function useCalendarDates(events: NoirEvent[]) {
  const dateMap = useMemo(() => {
    const map = new Map<string, CalendarDateInfo>()

    events.forEach((event) => {
      const eventDate = event.date.toDate()
      const dateKey = eventDate.toISOString().split('T')[0]

      const existing = map.get(dateKey)
      const isFull = event.registrationCount >= event.capacity

      if (existing) {
        existing.events.push(event)
        existing.eventCount++
        // Date is "available" if at least one event has capacity
        if (!isFull && existing.status === 'full') {
          existing.status = 'available'
        }
      } else {
        map.set(dateKey, {
          date: eventDate,
          status: isFull ? 'full' : 'available',
          eventCount: 1,
          events: [event],
        })
      }
    })

    return map
  }, [events])

  const availableDates = useMemo(
    () =>
      Array.from(dateMap.values())
        .filter((d) => d.status === 'available')
        .map((d) => d.date),
    [dateMap]
  )

  const fullDates = useMemo(
    () =>
      Array.from(dateMap.values())
        .filter((d) => d.status === 'full')
        .map((d) => d.date),
    [dateMap]
  )

  const getDateInfo = (date: Date): CalendarDateInfo | undefined => {
    const dateKey = date.toISOString().split('T')[0]
    return dateMap.get(dateKey)
  }

  return { dateMap, availableDates, fullDates, getDateInfo }
}
