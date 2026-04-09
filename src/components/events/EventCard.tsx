'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Clock, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { formatTime } from '@/lib/utils'
import type { NoirEvent } from '@/types/event'
import { CAPACITY_THRESHOLDS } from '@/lib/constants'

interface EventCardProps {
  event: NoirEvent
  index?: number
  onBook?: (event: NoirEvent) => void
  onViewDetails?: (event: NoirEvent) => void
}

export function EventCard({ event, index = 0, onBook, onViewDetails }: EventCardProps) {
  const spotsLeft = event.capacity - event.registrationCount
  const isFull = spotsLeft <= 0
  const occupancyPercent = (event.registrationCount / event.capacity) * 100
  const isAlmostFull = occupancyPercent >= CAPACITY_THRESHOLDS.ALMOST_FULL_PERCENTAGE && !isFull

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card className="group overflow-hidden rounded-2xl border-border/20 bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5">
        {event.imageUrl && (
          <div className="relative h-52 overflow-hidden">
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

            {/* Date badge top-left */}
            <div className="absolute left-3 top-3 rounded-lg bg-background/80 px-2.5 py-1 backdrop-blur-sm">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                {event.date?.toDate?.().toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })}
              </p>
            </div>

            {/* Status badge top-right */}
            {isFull && (
              <Badge variant="destructive" className="absolute right-3 top-3 backdrop-blur-sm">
                Agotado
              </Badge>
            )}
            {isAlmostFull && (
              <Badge className="absolute right-3 top-3 border-amber-500/30 bg-amber-600/90 text-white backdrop-blur-sm">
                Pocas plazas
              </Badge>
            )}

            {/* Bottom info overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="font-serif text-xl font-bold text-white drop-shadow-lg">
                {event.title}
              </h3>
            </div>
          </div>
        )}
        <CardContent className="space-y-3 p-5">
          {!event.imageUrl && (
            <h3 className="font-serif text-lg font-semibold text-foreground">
              {event.title}
            </h3>
          )}
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
            {event.description}
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary/60" />
              <span className="text-xs">{formatTime(event.startTime)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary/60" />
              <span className="text-xs line-clamp-1">{event.location}</span>
            </div>
          </div>

          {/* Capacity section */}
          <div className="space-y-2 rounded-xl bg-muted/30 p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-primary/60" />
                <span className="text-xs text-muted-foreground">
                  {isFull
                    ? 'Sin cupos'
                    : `${spotsLeft} de ${event.capacity} disponibles`}
                </span>
              </div>
              <span className={`text-xs font-semibold tabular-nums ${isFull ? 'text-destructive' : isAlmostFull ? 'text-amber-500' : 'text-primary'}`}>
                {Math.round(occupancyPercent)}%
              </span>
            </div>

            {/* Capacity bar */}
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted/60">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(occupancyPercent, 100)}%` }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.8, ease: 'easeOut' }}
                className={`h-full rounded-full ${
                  isFull
                    ? 'bg-destructive'
                    : isAlmostFull
                      ? 'bg-amber-500'
                      : 'bg-primary'
                }`}
              />
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            {onViewDetails && (
              <Button
                variant="outline"
                size="sm"
                className="flex-1 rounded-xl text-xs"
                onClick={() => onViewDetails(event)}
              >
                Ver detalles
              </Button>
            )}
            {onBook && (
              <Button
                size="sm"
                className="flex-1 rounded-xl text-xs"
                disabled={isFull}
                onClick={() => onBook(event)}
              >
                {isFull ? 'Agotado' : 'Reservar'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
