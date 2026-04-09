'use client'

import { use } from 'react'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { EventForm } from '@/components/admin/EventForm'
import { AttendeeList } from '@/components/admin/AttendeeList'
import { useEventDetail } from '@/hooks/useEventDetail'

export default function EditEventPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = use(params)
  const { event, loading, error } = useEventDetail(eventId)

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  if (error || !event) {
    return (
      <div className="py-12 text-center text-muted-foreground">
        {error || 'Evento no encontrado'}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl font-bold">Editar Evento</h1>
        <p className="text-sm text-muted-foreground">{event.title}</p>
      </div>

      <EventForm event={event} />

      <Separator />

      <AttendeeList eventId={eventId} />
    </div>
  )
}
