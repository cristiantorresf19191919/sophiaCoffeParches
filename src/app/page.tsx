'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Sparkles, CalendarDays, ArrowRight, X } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { EventCalendar } from '@/components/calendar/EventCalendar'
import { CalendarSkeleton } from '@/components/calendar/CalendarSkeleton'
import { EventList } from '@/components/events/EventList'
import { EventListSkeleton } from '@/components/events/EventCardSkeleton'
import { UpcomingEvents } from '@/components/events/UpcomingEvents'
import { BookingDialog } from '@/components/booking/BookingDialog'
import { useEvents } from '@/hooks/useEvents'
import { useCalendarDates } from '@/hooks/useCalendarDates'
import { useEventStore } from '@/stores/useEventStore'
import { useBookingStore } from '@/stores/useBookingStore'
import type { NoirEvent } from '@/types/event'

export default function HomePage() {
  const { events, loading } = useEvents()
  const { selectedDate, setSelectedEvent, setSelectedDate } = useEventStore()
  const { openDialog } = useBookingStore()
  const { getDateInfo } = useCalendarDates(events)
  const router = useRouter()

  const eventsForDate = useMemo(() => {
    if (!selectedDate) return []
    const dateInfo = getDateInfo(selectedDate)
    return dateInfo?.events ?? []
  }, [selectedDate, getDateInfo])

  const handleBook = (event: NoirEvent) => {
    setSelectedEvent(event)
    openDialog()
  }

  const handleViewDetails = (event: NoirEvent) => {
    router.push(`/events/${event.id}`)
  }

  const handleEventClick = (event: NoirEvent) => {
    setSelectedDate(event.date.toDate())
    setSelectedEvent(event)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="noise-overlay relative overflow-hidden border-b border-border/30">
          {/* Background decorations */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-primary/5 blur-[120px]" />
            <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-primary/5 blur-[100px]" />
            <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.02] blur-[80px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              {/* Pill badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary"
              >
                <Sparkles className="h-3 w-3" />
                Experiencias curadas para ti
              </motion.div>

              <h1 className="font-serif text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Experiencias{' '}
                <span className="gold-shimmer">Exclusivas</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Descubre eventos únicos cuidadosamente seleccionados. Explora nuestro
                calendario, elige tu experiencia perfecta y asegura tu lugar con un solo clic.
              </p>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mx-auto mt-10 flex max-w-md items-center justify-center gap-8 sm:gap-12"
              >
                {[
                  { value: events.length || '—', label: 'Eventos' },
                  { value: events.reduce((s, e) => s + e.registrationCount, 0) || '—', label: 'Reservas' },
                  { value: events.filter(e => e.registrationCount < e.capacity).length || '—', label: 'Disponibles' },
                ].map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <p className="font-serif text-2xl font-bold text-primary sm:text-3xl">{value}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </section>

        {/* Calendar + Events */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[400px_1fr] lg:gap-12">
            {/* Calendar */}
            <div className="lg:sticky lg:top-8 lg:self-start">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                {loading ? (
                  <CalendarSkeleton />
                ) : (
                  <EventCalendar events={events} />
                )}
              </motion.div>
            </div>

            {/* Event List */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                {selectedDate ? (
                  <>
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                          <CalendarDays className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h2 className="font-serif text-xl font-semibold capitalize text-foreground">
                            {selectedDate.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })}
                          </h2>
                          <p className="text-xs text-muted-foreground">
                            {eventsForDate.length} evento{eventsForDate.length !== 1 ? 's' : ''} disponible{eventsForDate.length !== 1 ? 's' : ''}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedDate(null)}
                        className="flex items-center gap-1.5 rounded-lg border border-border/30 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
                      >
                        <X className="h-3 w-3" />
                        Limpiar
                      </button>
                    </div>

                    {loading ? (
                      <EventListSkeleton />
                    ) : (
                      <EventList
                        events={eventsForDate}
                        onBook={handleBook}
                        onViewDetails={handleViewDetails}
                      />
                    )}
                  </>
                ) : (
                  <>
                    <div className="mb-6 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                        <Sparkles className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h2 className="font-serif text-xl font-semibold text-foreground">
                          Próximos Eventos
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          Selecciona una fecha o explora lo que viene
                        </p>
                      </div>
                    </div>

                    {loading ? (
                      <EventListSkeleton count={3} />
                    ) : (
                      <UpcomingEvents
                        events={events}
                        onBook={handleBook}
                        onViewDetails={handleViewDetails}
                        onEventClick={handleEventClick}
                      />
                    )}
                  </>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BookingDialog />
    </div>
  )
}
