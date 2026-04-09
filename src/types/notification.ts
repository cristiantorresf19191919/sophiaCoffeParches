export interface NotificationPayload {
  registrationId: string
  eventId: string
  eventTitle: string
  eventDate: string
  eventTime: string
  eventLocation: string
  fullName: string
  phoneNumber: string
  email?: string
}

export interface NotificationResult {
  emailSent: boolean
  whatsappSent: boolean
  errors: string[]
}
