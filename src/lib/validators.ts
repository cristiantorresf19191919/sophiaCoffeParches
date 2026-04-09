import { z } from 'zod'

export const registrationSchema = z.object({
  fullName: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre es demasiado largo'),
  phoneNumber: z
    .string()
    .min(10, 'El teléfono debe tener al menos 10 dígitos')
    .regex(/^(\+?57)?[0-9]{10}$/, 'Formato de teléfono inválido'),
  email: z
    .string()
    .email('Email inválido')
    .optional()
    .or(z.literal('')),
  notes: z
    .string()
    .max(500, 'Las notas no pueden exceder 500 caracteres')
    .optional()
    .or(z.literal('')),
  eventId: z.string().min(1, 'Evento requerido'),
})

export const eventFormSchema = z.object({
  title: z
    .string()
    .min(3, 'El título debe tener al menos 3 caracteres')
    .max(100, 'El título es demasiado largo'),
  description: z
    .string()
    .min(10, 'La descripción debe tener al menos 10 caracteres')
    .max(2000, 'La descripción es demasiado larga'),
  imageUrl: z
    .string()
    .url('URL de imagen inválida')
    .optional()
    .or(z.literal('')),
  location: z
    .string()
    .min(3, 'La ubicación debe tener al menos 3 caracteres'),
  date: z.date({ error: 'La fecha es requerida' }),
  startTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Hora inválida'),
  endTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Hora inválida'),
  capacity: z
    .number()
    .min(1, 'La capacidad mínima es 1')
    .max(10000, 'La capacidad máxima es 10,000'),
  isActive: z.boolean(),
})

export const notificationSchema = z.object({
  registrationId: z.string().min(1),
  eventId: z.string().min(1),
  eventTitle: z.string().min(1),
  eventDate: z.string().min(1),
  eventTime: z.string().min(1),
  eventLocation: z.string().min(1),
  fullName: z.string().min(1),
  phoneNumber: z.string().min(10),
  email: z.string().email().optional().or(z.literal('')),
})

export type RegistrationInput = z.infer<typeof registrationSchema>
export type EventFormInput = z.infer<typeof eventFormSchema>
export type NotificationInput = z.infer<typeof notificationSchema>
