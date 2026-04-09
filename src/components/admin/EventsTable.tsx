'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  deleteDoc,
  updateDoc,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { Pencil, Trash2, Eye, EyeOff, Plus } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { COLLECTIONS } from '@/lib/constants'
import { formatDate, formatTime } from '@/lib/utils'
import { toast } from 'sonner'
import type { NoirEvent } from '@/types/event'

export function EventsTable() {
  const [events, setEvents] = useState<NoirEvent[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Demo mode: use mock data
    if (!db) {
      import('@/lib/mock-data').then(({ MOCK_EVENTS }) => {
        setEvents(MOCK_EVENTS)
        setLoading(false)
      })
      return
    }

    const q = query(
      collection(db, COLLECTIONS.EVENTS),
      orderBy('date', 'desc')
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setEvents(
        snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as NoirEvent)
      )
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const handleDelete = async (event: NoirEvent) => {
    if (!confirm(`¿Eliminar "${event.title}"? Esta acción no se puede deshacer.`)) return

    // Demo mode: remove from local state
    if (!db) {
      setEvents((prev) => prev.filter((e) => e.id !== event.id))
      toast.success('Evento eliminado')
      return
    }

    try {
      await deleteDoc(doc(db, COLLECTIONS.EVENTS, event.id))
      toast.success('Evento eliminado')
    } catch {
      toast.error('Error al eliminar evento')
    }
  }

  const toggleActive = async (event: NoirEvent) => {
    // Demo mode: toggle in local state
    if (!db) {
      setEvents((prev) =>
        prev.map((e) => (e.id === event.id ? { ...e, isActive: !e.isActive } : e))
      )
      toast.success(event.isActive ? 'Evento desactivado' : 'Evento activado')
      return
    }

    try {
      await updateDoc(doc(db, COLLECTIONS.EVENTS, event.id), {
        isActive: !event.isActive,
      })
      toast.success(event.isActive ? 'Evento desactivado' : 'Evento activado')
    } catch {
      toast.error('Error al actualizar evento')
    }
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-semibold">Eventos</h2>
        <Link
          href="/admin/events/new"
          className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/80"
        >
          <Plus className="h-4 w-4" />
          Nuevo Evento
        </Link>
      </div>

      <div className="rounded-lg border border-border/50 bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Evento</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Hora</TableHead>
              <TableHead>Registros</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {events.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                  No hay eventos creados
                </TableCell>
              </TableRow>
            ) : (
              events.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="font-medium">{event.title}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {event.date?.toDate
                      ? formatDate(event.date.toDate())
                      : '—'}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatTime(event.startTime)}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">
                      {event.registrationCount}/{event.capacity}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={event.isActive ? 'default' : 'secondary'}>
                      {event.isActive ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => toggleActive(event)}
                        title={event.isActive ? 'Desactivar' : 'Activar'}
                      >
                        {event.isActive ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      <Link
                        href={`/admin/events/${event.id}`}
                        title="Editar y ver asistentes"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-muted"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => handleDelete(event)}
                        title="Eliminar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
