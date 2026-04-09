'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { CalendarDays, MapPin, Clock, Users, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatTime } from '@/lib/utils'
import { CAPACITY_THRESHOLDS } from '@/lib/constants'
import type { NoirEvent } from '@/types/event'

interface UpcomingEventsProps {
  events: NoirEvent[]
  onBook: (event: NoirEvent) => void
  onViewDetails: (event: NoirEvent) => void
  onEventClick: (event: NoirEvent) => void
}

interface DateGroup {
  dateKey: string
  label: string
  weekday: string
  events: NoirEvent[]
}

export function UpcomingEvents({ events, onBook, onViewDetails, onEventClick }: UpcomingEventsProps) {
  const groupedEvents = useMemo(() => {
    const now = new Date()
    now.setHours(0, 0, 0, 0)

    const upcoming = events
      .filter((e) => e.date.toDate() >= now)
      .sort((a, b) => a.date.toDate().getTime() - b.date.toDate().getTime())
      .slice(0, 8)

    const groups: DateGroup[] = []
    const groupMap = new Map<string, DateGroup>()

    for (const event of upcoming) {
      const d = event.date.toDate()
      const dateKey = d.toISOString().split('T')[0]
      if (!groupMap.has(dateKey)) {
        const group: DateGroup = {
          dateKey,
          label: d.toLocaleDateString('es-CO', { day: 'numeric', month: 'long' }),
          weekday: d.toLocaleDateString('es-CO', { weekday: 'long' }),
          events: [],
        }
        groupMap.set(dateKey, group)
        groups.push(group)
      }
      groupMap.get(dateKey)!.events.push(event)
    }

    return groups
  }, [events])

  if (groupedEvents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/30 bg-card/30 py-20 text-center">
        <CalendarDays className="mb-4 h-12 w-12 text-muted-foreground/30" />
        <p className="font-serif text-lg text-muted-foreground">
          No hay eventos programados
        </p>
        <p className="mt-1 text-sm text-muted-foreground/60">
          Los nuevos eventos aparecerán aquí
        </p>
      </div>
    )
  }

  let globalIndex = 0

  return (
    <div className="space-y-8">
      {groupedEvents.map((group) => (
        <div key={group.dateKey}>
          {/* Date group header */}
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <CalendarDays className="h-3.5 w-3.5 text-primary" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-sm font-semibold capitalize text-foreground">
                {group.weekday}
              </span>
              <span className="text-xs text-muted-foreground">
                {group.label}
              </span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-border/40 to-transparent" />
          </div>

          {/* Events in this date group */}
          <div className="space-y-3">
            {group.events.map((event) => {
              const idx = globalIndex++
              return (
                <EventRow
                  key={event.id}
                  event={event}
                  index={idx}
                  onBook={onBook}
                  onViewDetails={onViewDetails}
                  onEventClick={onEventClick}
                />
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

function EventRow({
  event,
  index,
  onBook,
  onViewDetails,
  onEventClick,
}: {
  event: NoirEvent
  index: number
  onBook: (event: NoirEvent) => void
  onViewDetails: (event: NoirEvent) => void
  onEventClick: (event: NoirEvent) => void
}) {
  const spotsLeft = event.capacity - event.registrationCount
  const isFull = spotsLeft <= 0
  const occupancyPercent = (event.registrationCount / event.capacity) * 100
  const isAlmostFull = occupancyPercent >= CAPACITY_THRESHOLDS.ALMOST_FULL_PERCENTAGE && !isFull

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-border/20 bg-card/80 transition-all duration-300 hover:border-primary/20 hover:bg-card hover:shadow-xl hover:shadow-primary/5"
      onClick={() => onEventClick(event)}
    >
      <div className="flex flex-col sm:flex-row">
        {/* Image */}
        {event.imageUrl && (
          <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-auto sm:w-56">
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-card/90" />

            {/* Status badges */}
            {isFull && (
              <Badge variant="destructive" className="absolute left-3 top-3 text-[10px]">
                Agotado
              </Badge>
            )}
            {isAlmostFull && (
              <Badge className="absolute left-3 top-3 border-amber-500/30 bg-amber-600/90 text-[10px] text-white backdrop-blur-sm">
                Pocas plazas
              </Badge>
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
              {event.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {event.description}
            </p>
          </div>

          {/* Metadata */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary/60" />
              {formatTime(event.startTime)}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary/60" />
              <span className="line-clamp-1">{event.location}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-primary/60" />
              {isFull ? 'Lleno' : `${spotsLeft} cupos`}
            </span>

            {/* Capacity bar */}
            <div className="ml-auto hidden items-center gap-2 sm:flex">
              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(occupancyPercent, 100)}%` }}
                  transition={{ delay: index * 0.06 + 0.3, duration: 0.6, ease: 'easeOut' }}
                  className={`h-full rounded-full ${isFull ? 'bg-destructive' : isAlmostFull ? 'bg-amber-500' : 'bg-primary'}`}
                />
              </div>
              <span className="min-w-[2rem] text-right text-[10px] font-medium tabular-nums">
                {Math.round(occupancyPercent)}%
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-4 flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              className="rounded-xl text-xs"
              onClick={(e) => { e.stopPropagation(); onViewDetails(event) }}
            >
              Ver detalles
            </Button>
            <Button
              size="sm"
              className="rounded-xl text-xs"
              disabled={isFull}
              onClick={(e) => { e.stopPropagation(); onBook(event) }}
            >
              {isFull ? 'Agotado' : 'Reservar ahora'}
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
