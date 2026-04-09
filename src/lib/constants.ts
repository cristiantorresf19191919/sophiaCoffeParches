export const COLLECTIONS = {
  EVENTS: 'noir-events',
  REGISTRATIONS: 'registrations',
} as const

export const CAPACITY_THRESHOLDS = {
  ALMOST_FULL_PERCENTAGE: 80,
  FULL_PERCENTAGE: 100,
} as const

export const BOOKING_STEPS = {
  SELECT_EVENT: 1,
  PERSONAL_INFO: 2,
  CONFIRMATION: 3,
} as const

export const IMAGE_UPLOAD = {
  MAX_SIZE_MB: 10,
  MAX_SIZE_BYTES: 10 * 1024 * 1024,
  ACCEPTED_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  STORAGE_FOLDER: 'noir-events',
} as const

export const NOTIFICATION_TYPES = {
  EMAIL_CONFIRMATION: 'emailConfirmation',
  WHATSAPP_CONFIRMATION: 'whatsappConfirmation',
  EMAIL_REMINDER: 'emailReminder',
  WHATSAPP_REMINDER: 'whatsappReminder',
} as const
