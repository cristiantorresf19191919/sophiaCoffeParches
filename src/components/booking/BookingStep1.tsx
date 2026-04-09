'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Clock, Users, CalendarDays, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDate, formatTime } from '@/lib/utils'
import { useBookingStore } from '@/stores/useBookingStore'
import type { NoirEvent } from '@/types/event'

interface BookingStep1Props {
  event: NoirEvent
}

export function BookingStep1({ event }: BookingStep1Props) {
  const { setStep } = useBookingStore()
  const spotsLeft = event.capacity - event.registrationCount
  const occupancyPercent = (event.registrationCount / event.capacity) * 100
  const isFull = spotsLeft <= 0

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="space-y-4"
    >
      {/* Event image preview */}
      {event.imageUrl && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="relative h-40 overflow-hidden rounded-xl"
        >
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4">
            <h3 className="font-serif text-lg font-bold text-white drop-shadow-lg">
              {event.title}
            </h3>
          </div>
        </motion.div>
      )}

      <div className="space-y-3 rounded-xl border border-border/30 bg-muted/20 p-4">
        {!event.imageUrl && (
          <h3 className="font-serif text-lg font-semibold">{event.title}</h3>
        )}
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">{event.description}</p>

        <div className="grid grid-cols-2 gap-2 text-sm">
          {[
            { icon: CalendarDays, text: formatDate(event.date.toDate()) },
            { icon: Clock, text: `${formatTime(event.startTime)} - ${formatTime(event.endTime)}` },
            { icon: MapPin, text: event.location },
            { icon: Users, text: isFull ? 'Sin cupos' : `${spotsLeft} cupo${spotsLeft !== 1 ? 's' : ''} disponible${spotsLeft !== 1 ? 's' : ''}` },
          ].map(({ icon: Icon, text }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.06 }}
              className="flex items-center gap-2 text-muted-foreground"
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-primary/70" />
              <span className="text-xs line-clamp-1">{text}</span>
            </motion.div>
          ))}
        </div>

        {/* Capacity bar */}
        <div className="pt-1">
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted/50">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(occupancyPercent, 100)}%` }}
              transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
              className={`h-full rounded-full ${isFull ? 'bg-destructive' : occupancyPercent >= 80 ? 'bg-amber-500' : 'bg-primary'}`}
            />
          </div>
          <p className="mt-1 text-right text-[10px] text-muted-foreground">
            {event.registrationCount}/{event.capacity} registrados
          </p>
        </div>
      </div>

      <Button
        className="group w-full rounded-xl"
        size="lg"
        disabled={isFull}
        onClick={() => setStep(2)}
      >
        {isFull ? 'Sin cupos' : (
          <span className="flex items-center gap-2">
            Continuar con la reserva
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        )}
      </Button>
    </motion.div>
  )
}
