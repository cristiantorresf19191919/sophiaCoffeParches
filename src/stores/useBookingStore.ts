'use client'

import { create } from 'zustand'
import type { BookingStep } from '@/types/registration'

interface BookingStore {
  isOpen: boolean
  step: BookingStep
  fullName: string
  phoneNumber: string
  email: string
  notes: string
  isSubmitting: boolean
  error: string | null
  openDialog: () => void
  closeDialog: () => void
  setStep: (step: BookingStep) => void
  setField: (field: 'fullName' | 'phoneNumber' | 'email' | 'notes', value: string) => void
  setSubmitting: (submitting: boolean) => void
  setError: (error: string | null) => void
  reset: () => void
}

export const useBookingStore = create<BookingStore>((set) => ({
  isOpen: false,
  step: 1,
  fullName: '',
  phoneNumber: '',
  email: '',
  notes: '',
  isSubmitting: false,
  error: null,
  openDialog: () => set({ isOpen: true, step: 1, error: null }),
  closeDialog: () => set({ isOpen: false }),
  setStep: (step) => set({ step, error: null }),
  setField: (field, value) => set({ [field]: value }),
  setSubmitting: (submitting) => set({ isSubmitting: submitting }),
  setError: (error) => set({ error }),
  reset: () => set({
    isOpen: false,
    step: 1,
    fullName: '',
    phoneNumber: '',
    email: '',
    notes: '',
    isSubmitting: false,
    error: null,
  }),
}))
