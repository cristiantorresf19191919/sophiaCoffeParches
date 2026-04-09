'use client'

import { create } from 'zustand'
import type { NoirEvent } from '@/types/event'

interface EventStore {
  selectedDate: Date | null
  selectedEvent: NoirEvent | null
  isCalendarLoading: boolean
  setSelectedDate: (date: Date | null) => void
  setSelectedEvent: (event: NoirEvent | null) => void
  setCalendarLoading: (loading: boolean) => void
  reset: () => void
}

export const useEventStore = create<EventStore>((set) => ({
  selectedDate: null,
  selectedEvent: null,
  isCalendarLoading: true,
  setSelectedDate: (date) => set({ selectedDate: date, selectedEvent: null }),
  setSelectedEvent: (event) => set({ selectedEvent: event }),
  setCalendarLoading: (loading) => set({ isCalendarLoading: loading }),
  reset: () => set({ selectedDate: null, selectedEvent: null }),
}))
