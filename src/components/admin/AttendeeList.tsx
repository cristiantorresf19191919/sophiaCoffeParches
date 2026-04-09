'use client'

import { Users, Phone, Mail, Clock } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { useRegistrations } from '@/hooks/useRegistrations'

interface AttendeeListProps {
  eventId: string
}

export function AttendeeList({ eventId }: AttendeeListProps) {
  const { registrations, loading } = useRegistrations(eventId)

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Users className="h-5 w-5 text-primary" />
        <h3 className="font-serif text-lg font-semibold">
          Asistentes ({registrations.length})
        </h3>
      </div>

      <div className="rounded-lg border border-border/50 bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Teléfono</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Registrado</TableHead>
              <TableHead>Notificaciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {registrations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                  Aún no hay registros
                </TableCell>
              </TableRow>
            ) : (
              registrations.map((reg, i) => (
                <TableRow key={reg.id}>
                  <TableCell className="text-muted-foreground">{i + 1}</TableCell>
                  <TableCell className="font-medium">{reg.fullName}</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Phone className="h-3 w-3" />
                      {reg.phoneNumber}
                    </span>
                  </TableCell>
                  <TableCell>
                    {reg.email ? (
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Mail className="h-3 w-3" />
                        {reg.email}
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground/50">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {reg.registeredAt?.toDate
                        ? reg.registeredAt.toDate().toLocaleDateString('es-CO', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : '—'}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {reg.notificationsSent?.emailConfirmation && (
                        <Badge variant="secondary" className="text-[10px]">Email</Badge>
                      )}
                      {reg.notificationsSent?.whatsappConfirmation && (
                        <Badge variant="secondary" className="text-[10px]">WA</Badge>
                      )}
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
