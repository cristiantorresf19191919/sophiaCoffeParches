'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays } from 'lucide-react'
import { Calendar } from '@/components/ui/calendar'
import { useEventStore } from '@/stores/useEventStore'
import { useCalendarDates } from '@/hooks/useCalendarDates'
import type { NoirEvent } from '@/types/event'
import { es } from 'react-day-picker/locale'
import type { Matcher } from 'react-day-picker'

interface EventCalendarProps {
  events: NoirEvent[]
}

export function EventCalendar({ events }: EventCalendarProps) {
  const { selectedDate, setSelectedDate } = useEventStore()
  const { availableDates, fullDates } = useCalendarDates(events)

  const eventDates = useMemo(() => {
    return [...availableDates, ...fullDates]
  }, [availableDates, fullDates])

  const disabledMatcher: Matcher = (date: Date) => {
    const dateKey = date.toISOString().split('T')[0]
    return !eventDates.some((d) => d.toISOString().split('T')[0] === dateKey)
  }

  const handleSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date)
    }
  }

  const totalEvents = events.length
  const totalSpots = events.reduce((s, e) => s + (e.capacity - e.registrationCount), 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="gold-glow overflow-hidden rounded-2xl border border-primary/10 bg-card"
    >
      {/* Header */}
      <div className="border-b border-border/30 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
            <CalendarDays className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h2 className="font-serif text-base font-semibold text-foreground">
              Calendario de Eventos
            </h2>
            <p className="text-[11px] text-muted-foreground">
              {totalEvents} evento{totalEvents !== 1 ? 's' : ''} &middot; {totalSpots} cupos disponibles
            </p>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className="p-4">
        <Calendar
          mode="single"
          selected={selectedDate ?? undefined}
          onSelect={handleSelect}
          locale={es}
          disabled={disabledMatcher}
          modifiers={{
            available: availableDates,
            full: fullDates,
          }}
          modifiersClassNames={{
            available: 'calendar-available bg-primary/15 text-primary font-semibold hover:bg-primary/25 rounded-lg',
            full: 'bg-destructive/10 text-destructive/70 line-through opacity-50',
          }}
          className="w-full"
        />
      </div>

      {/* Legend & Clear */}
      <div className="border-t border-border/20 px-5 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-primary shadow-[0_0_6px] shadow-primary/40" />
              <span>Disponible</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-destructive/50" />
              <span>Agotado</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-muted-foreground/20" />
              <span>Sin eventos</span>
            </div>
          </div>
          {selectedDate && (
            <button
              onClick={() => setSelectedDate(null)}
              className="text-[11px] text-primary/70 transition-colors hover:text-primary"
            >
              Limpiar
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
