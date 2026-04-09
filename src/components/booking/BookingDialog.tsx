'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { BookingProgress } from './BookingProgress'
import { BookingStep1 } from './BookingStep1'
import { BookingStep2 } from './BookingStep2'
import { BookingSuccess } from './BookingSuccess'
import { useBookingStore } from '@/stores/useBookingStore'
import { useEventStore } from '@/stores/useEventStore'

export function BookingDialog() {
  const { isOpen, step, closeDialog, reset } = useBookingStore()
  const { selectedEvent } = useEventStore()

  const handleClose = () => {
    closeDialog()
    setTimeout(reset, 300)
  }

  if (!selectedEvent) return null

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="relative max-w-md overflow-hidden border-border/50 bg-card sm:max-w-lg">
        {/* Decorative gradient top bar */}
        <div className="absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

        <DialogHeader>
          <DialogTitle className="font-serif text-xl">
            {step === 3 ? '' : 'Reservar Evento'}
          </DialogTitle>
        </DialogHeader>

        {step !== 3 && <BookingProgress currentStep={step} />}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <BookingStep1 key="step1" event={selectedEvent} />
          )}
          {step === 2 && (
            <BookingStep2 key="step2" event={selectedEvent} />
          )}
          {step === 3 && (
            <BookingSuccess key="step3" />
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
