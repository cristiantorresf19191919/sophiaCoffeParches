'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { EventDetail } from '@/components/events/EventDetail'
import { BookingDialog } from '@/components/booking/BookingDialog'
import { useEventDetail } from '@/hooks/useEventDetail'
import { useEventStore } from '@/stores/useEventStore'
import { useBookingStore } from '@/stores/useBookingStore'
import { Skeleton } from '@/components/ui/skeleton'

export default function EventPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = use(params)
  const { event, loading, error } = useEventDetail(eventId)
  const { setSelectedEvent } = useEventStore()
  const { openDialog } = useBookingStore()
  const router = useRouter()

  const handleBook = () => {
    if (event) {
      setSelectedEvent(event)
      openDialog()
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {loading ? (
          <div className="space-y-6">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-80 w-full rounded-xl" />
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : error || !event ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="font-serif text-xl text-muted-foreground">
              {error || 'Evento no encontrado'}
            </p>
          </div>
        ) : (
          <EventDetail
            event={event}
            onBack={() => router.push('/')}
            onBook={handleBook}
          />
        )}
      </main>

      <Footer />
      <BookingDialog />
    </div>
  )
}
