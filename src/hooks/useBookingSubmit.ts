'use client'

import { useCallback } from 'react'
import { useBookingStore } from '@/stores/useBookingStore'
import type { NoirEvent } from '@/types/event'

export function useBookingSubmit() {
  const { fullName, phoneNumber, email, notes, setSubmitting, setError, setStep, reset } =
    useBookingStore()

  const checkDuplicate = useCallback(
    async (eventId: string): Promise<boolean> => {
      try {
        const res = await fetch('/api/registrations/check-duplicate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ eventId, phoneNumber }),
        })
        const data = await res.json()
        return data.isDuplicate
      } catch {
        // In demo mode, never block
        return false
      }
    },
    [phoneNumber]
  )

  const submit = useCallback(
    async (event: NoirEvent) => {
      setSubmitting(true)
      setError(null)

      try {
        // Validate
        if (!fullName.trim() || fullName.trim().length < 2) {
          throw new Error('Ingresa tu nombre completo')
        }
        const cleanPhone = phoneNumber.replace(/\s+/g, '')
        if (!cleanPhone || cleanPhone.length < 10) {
          throw new Error('Ingresa un número de teléfono válido')
        }

        // Try API first, fall back to mock
        try {
          const res = await fetch('/api/registrations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              eventId: event.id,
              fullName,
              phoneNumber,
              email: email || undefined,
              notes: notes || undefined,
            }),
          })

          if (res.ok) {
            // Try sending notification (fire and forget)
            fetch('/api/notifications/send-confirmation', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                registrationId: 'demo',
                eventId: event.id,
                eventTitle: event.title,
                eventDate: event.date.toDate().toLocaleDateString('es-CO'),
                eventTime: `${event.startTime} - ${event.endTime}`,
                eventLocation: event.location,
                fullName,
                phoneNumber,
                email: email || undefined,
              }),
            }).catch(() => {})

            setStep(3)
            return true
          }

          const data = await res.json()
          if (res.status === 409) {
            throw new Error(data.error)
          }
          // If server error, fall through to demo mode
        } catch (fetchErr) {
          if (fetchErr instanceof Error && fetchErr.message.includes('Ya estás')) {
            throw fetchErr
          }
          // API not available — demo mode: simulate success
        }

        // Demo mode: simulate booking with realistic delay
        await new Promise((resolve) => setTimeout(resolve, 1500))
        setStep(3)
        return true
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Error al registrarse'
        setError(message)
        return false
      } finally {
        setSubmitting(false)
      }
    },
    [fullName, phoneNumber, email, notes, setSubmitting, setError, setStep]
  )

  return { submit, checkDuplicate, reset }
}
