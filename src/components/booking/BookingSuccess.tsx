'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Mail, MessageCircle, PartyPopper } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useBookingStore } from '@/stores/useBookingStore'
import { useEventStore } from '@/stores/useEventStore'

export function BookingSuccess() {
  const { fullName, reset } = useBookingStore()
  const { selectedEvent } = useEventStore()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="flex flex-col items-center gap-5 py-4 text-center"
    >
      {/* Animated checkmark with rings */}
      <div className="relative">
        {/* Outer pulse ring */}
        <motion.div
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{ delay: 0.3, duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0 rounded-full bg-primary/20"
        />
        {/* Middle ring */}
        <motion.div
          initial={{ scale: 0, opacity: 0.3 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
          className="absolute inset-0 rounded-full bg-primary/30"
        />
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 15 }}
          className="relative flex h-20 w-20 items-center justify-center rounded-full bg-primary/10"
        >
          <CheckCircle2 className="h-10 w-10 text-primary" />
        </motion.div>
      </div>

      {/* Confetti particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 0, x: 0 }}
          animate={{
            opacity: [0, 1, 0],
            y: [0, -60 - Math.random() * 40],
            x: [(i - 3) * 30, (i - 3) * 50 + (Math.random() - 0.5) * 40],
          }}
          transition={{ delay: 0.4 + i * 0.05, duration: 1.2, ease: 'easeOut' }}
          className="absolute top-1/3"
        >
          <PartyPopper className="h-4 w-4 text-primary/60" style={{ rotate: `${i * 60}deg` }} />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-2"
      >
        <h3 className="font-serif text-2xl font-bold text-foreground">
          ¡Reserva Confirmada!
        </h3>
        <p className="text-sm text-muted-foreground">
          {fullName ? `${fullName}, tu` : 'Tu'} lugar está asegurado para
        </p>
        {selectedEvent && (
          <p className="font-serif text-base font-semibold text-primary">
            {selectedEvent.title}
          </p>
        )}
      </motion.div>

      {/* Notification cards */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="w-full space-y-2"
      >
        <div className="flex items-center gap-3 rounded-xl border border-border/30 bg-muted/30 p-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10">
            <MessageCircle className="h-4 w-4 text-green-400" />
          </div>
          <div className="text-left">
            <p className="text-xs font-medium text-foreground">WhatsApp</p>
            <p className="text-[11px] text-muted-foreground">Confirmación enviada a tu número</p>
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: 'spring' }}
            className="ml-auto text-green-400"
          >
            <CheckCircle2 className="h-4 w-4" />
          </motion.div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-border/30 bg-muted/30 p-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
            <Mail className="h-4 w-4 text-blue-400" />
          </div>
          <div className="text-left">
            <p className="text-xs font-medium text-foreground">Email</p>
            <p className="text-[11px] text-muted-foreground">Detalles del evento en tu bandeja</p>
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.3, type: 'spring' }}
            className="ml-auto text-blue-400"
          >
            <CheckCircle2 className="h-4 w-4" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <Button onClick={reset} className="mt-1 rounded-xl px-8">
          Perfecto
        </Button>
      </motion.div>
    </motion.div>
  )
}
