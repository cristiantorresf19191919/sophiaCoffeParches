import { Timestamp } from 'firebase/firestore'

export interface Registration {
  id: string
  fullName: string
  phoneNumber: string
  email?: string
  notes?: string
  compositeKey: string // "{eventId}_{phoneNumber}"
  registeredAt: Timestamp
  notificationsSent: NotificationStatus
}

export interface NotificationStatus {
  emailConfirmation: boolean
  whatsappConfirmation: boolean
  emailReminder: boolean
  whatsappReminder: boolean
}

export type BookingStep = 1 | 2 | 3

export interface BookingState {
  step: BookingStep
  fullName: string
  phoneNumber: string
  email: string
  notes: string
  isSubmitting: boolean
  error: string | null
}
