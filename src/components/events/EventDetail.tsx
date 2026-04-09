'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Clock, Users, CalendarDays, ArrowLeft } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { formatDate, formatTime } from '@/lib/utils'
import { CAPACITY_THRESHOLDS } from '@/lib/constants'
import type { NoirEvent } from '@/types/event'

interface EventDetailProps {
  event: NoirEvent
  onBack: () => void
  onBook: () => void
}

export function EventDetail({ event, onBack, onBook }: EventDetailProps) {
  const spotsLeft = event.capacity - event.registrationCount
  const isFull = spotsLeft <= 0
  const occupancyPercent = (event.registrationCount / event.capacity) * 100
  const isAlmostFull = occupancyPercent >= CAPACITY_THRESHOLDS.ALMOST_FULL_PERCENTAGE && !isFull

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <Button variant="ghost" size="sm" onClick={onBack} className="gap-1.5">
        <ArrowLeft className="h-4 w-4" />
        Volver
      </Button>

      {event.imageUrl && (
        <div className="relative h-64 overflow-hidden rounded-xl sm:h-80 lg:h-96">
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
        </div>
      )}

      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h1 className="font-serif text-3xl font-bold text-foreground">
            {event.title}
          </h1>
          {isFull && <Badge variant="destructive">Agotado</Badge>}
          {isAlmostFull && (
            <Badge className="bg-amber-600 text-white">Pocas plazas</Badge>
          )}
        </div>

        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="flex items-center gap-2 text-muted-foreground">
            <CalendarDays className="h-4 w-4 text-primary/70" />
            <span>{formatDate(event.date.toDate())}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4 text-primary/70" />
            <span>{formatTime(event.startTime)} - {formatTime(event.endTime)}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary/70" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4 text-primary/70" />
            <span>
              {event.registrationCount}/{event.capacity} registrados
            </span>
          </div>
        </div>

        {/* Capacity bar */}
        <div className="space-y-1">
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full transition-all ${
                isFull
                  ? 'bg-destructive'
                  : isAlmostFull
                    ? 'bg-amber-500'
                    : 'bg-primary'
              }`}
              style={{ width: `${Math.min(occupancyPercent, 100)}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {isFull
              ? 'Evento completo'
              : `${spotsLeft} cupo${spotsLeft !== 1 ? 's' : ''} restante${spotsLeft !== 1 ? 's' : ''}`}
          </p>
        </div>

        <Separator />

        <div className="prose prose-invert max-w-none">
          <p className="whitespace-pre-wrap text-muted-foreground">
            {event.description}
          </p>
        </div>

        <Button
          size="lg"
          className="w-full sm:w-auto"
          disabled={isFull}
          onClick={onBook}
        >
          {isFull ? 'Sin cupos disponibles' : 'Reservar mi lugar'}
        </Button>
      </div>
    </motion.div>
  )
}
