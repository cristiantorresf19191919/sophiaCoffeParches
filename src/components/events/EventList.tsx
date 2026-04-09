'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { EventCard } from './EventCard'
import type { NoirEvent } from '@/types/event'

interface EventListProps {
  events: NoirEvent[]
  onBook?: (event: NoirEvent) => void
  onViewDetails?: (event: NoirEvent) => void
}

export function EventList({ events, onBook, onViewDetails }: EventListProps) {
  if (events.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/50 bg-card/50 py-16 text-center"
      >
        <p className="font-serif text-lg text-muted-foreground">
          No hay eventos disponibles para esta fecha
        </p>
        <p className="mt-1 text-sm text-muted-foreground/60">
          Selecciona otra fecha en el calendario
        </p>
      </motion.div>
    )
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={events.map((e) => e.id).join('-')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="grid gap-4 sm:grid-cols-2"
      >
        {events.map((event, index) => (
          <EventCard
            key={event.id}
            event={event}
            index={index}
            onBook={onBook}
            onViewDetails={onViewDetails}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  )
}
