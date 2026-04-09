import { Timestamp } from 'firebase/firestore'

export interface NoirEvent {
  id: string
  title: string
  description: string
  imageUrl: string
  location: string
  date: Timestamp
  startTime: string // "HH:mm"
  endTime: string   // "HH:mm"
  capacity: number
  registrationCount: number
  isActive: boolean
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface EventFormData {
  title: string
  description: string
  imageUrl: string
  location: string
  date: Date | null
  startTime: string
  endTime: string
  capacity: number
  isActive: boolean
}

export interface CalendarDateInfo {
  date: Date
  status: 'available' | 'full' | 'inactive'
  eventCount: number
  events: NoirEvent[]
}
