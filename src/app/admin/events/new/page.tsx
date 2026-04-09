'use client'

import { EventForm } from '@/components/admin/EventForm'

export default function NewEventPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold">Crear Evento</h1>
        <p className="text-sm text-muted-foreground">
          Completa los detalles del nuevo evento
        </p>
      </div>
      <EventForm />
    </div>
  )
}
