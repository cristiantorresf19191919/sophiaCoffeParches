'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  Timestamp,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Calendar } from '@/components/ui/calendar'
import { EventImageUpload } from './EventImageUpload'
import { COLLECTIONS } from '@/lib/constants'
import type { NoirEvent, EventFormData } from '@/types/event'
import { toast } from 'sonner'
import { es } from 'react-day-picker/locale'

interface EventFormProps {
  event?: NoirEvent
}

export function EventForm({ event }: EventFormProps) {
  const router = useRouter()
  const isEditing = !!event

  const [formData, setFormData] = useState<EventFormData>({
    title: event?.title || '',
    description: event?.description || '',
    imageUrl: event?.imageUrl || '',
    location: event?.location || '',
    date: event?.date?.toDate() || null,
    startTime: event?.startTime || '18:00',
    endTime: event?.endTime || '22:00',
    capacity: event?.capacity || 50,
    isActive: event?.isActive ?? true,
  })
  const [saving, setSaving] = useState(false)

  const updateField = <K extends keyof EventFormData>(key: K, value: EventFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.date) {
      toast.error('Selecciona la fecha del evento')
      return
    }

    setSaving(true)

    try {
      // Demo mode: simulate save
      if (!db) {
        await new Promise((r) => setTimeout(r, 800))
        toast.success(isEditing ? 'Evento actualizado' : 'Evento creado')
        router.push('/admin/events')
        return
      }

      const data = {
        title: formData.title,
        description: formData.description,
        imageUrl: formData.imageUrl,
        location: formData.location,
        date: Timestamp.fromDate(formData.date),
        startTime: formData.startTime,
        endTime: formData.endTime,
        capacity: formData.capacity,
        isActive: formData.isActive,
        updatedAt: serverTimestamp(),
      }

      if (isEditing && event) {
        const eventRef = doc(db, COLLECTIONS.EVENTS, event.id)
        await updateDoc(eventRef, data)
        toast.success('Evento actualizado')
      } else {
        await addDoc(collection(db, COLLECTIONS.EVENTS), {
          ...data,
          registrationCount: 0,
          createdAt: serverTimestamp(),
        })
        toast.success('Evento creado')
      }

      router.push('/admin/events')
    } catch (err) {
      console.error('Error saving event:', err)
      toast.error('Error al guardar el evento')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Left column */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Título *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="Nombre del evento"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Describe el evento..."
              rows={5}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Ubicación *</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => updateField('location', e.target.value)}
              placeholder="Dirección del evento"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startTime">Hora inicio *</Label>
              <Input
                id="startTime"
                type="time"
                value={formData.startTime}
                onChange={(e) => updateField('startTime', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endTime">Hora fin *</Label>
              <Input
                id="endTime"
                type="time"
                value={formData.endTime}
                onChange={(e) => updateField('endTime', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="capacity">Capacidad *</Label>
            <Input
              id="capacity"
              type="number"
              min={1}
              value={formData.capacity}
              onChange={(e) => updateField('capacity', parseInt(e.target.value) || 1)}
              required
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              id="isActive"
              type="checkbox"
              checked={formData.isActive}
              onChange={(e) => updateField('isActive', e.target.checked)}
              className="h-4 w-4 rounded border-border accent-primary"
            />
            <Label htmlFor="isActive" className="cursor-pointer">
              Evento activo (visible al público)
            </Label>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Fecha del evento *</Label>
            <div className="rounded-lg border border-border/50 p-2">
              <Calendar
                mode="single"
                selected={formData.date ?? undefined}
                onSelect={(date) => updateField('date', date ?? null)}
                locale={es}
                className="w-full"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Imagen del evento</Label>
            <EventImageUpload
              value={formData.imageUrl}
              onChange={(url) => updateField('imageUrl', url)}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={saving}>
          {saving
            ? 'Guardando...'
            : isEditing
              ? 'Actualizar Evento'
              : 'Crear Evento'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push('/admin/events')}
        >
          Cancelar
        </Button>
      </div>
    </form>
  )
}
