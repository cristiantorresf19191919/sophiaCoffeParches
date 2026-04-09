'use client'

import { useState } from 'react'
import { collection, addDoc, Timestamp, serverTimestamp, getDocs, deleteDoc, doc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { COLLECTIONS } from '@/lib/constants'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'

const MOCK_EVENTS = [
  {
    title: 'Cata de Vinos Premium',
    description: 'Una experiencia exclusiva de degustación de vinos de las mejores bodegas del mundo. Incluye maridaje con quesos artesanales, charcutería premium y una masterclass con nuestro sommelier certificado. Descubre notas, aromas y la historia detrás de cada copa.',
    imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
    location: 'Bodega Noir — Zona G, Bogotá',
    startTime: '19:00',
    endTime: '22:00',
    capacity: 30,
    registrationCount: 22,
    daysFromNow: 3,
  },
  {
    title: 'Noche de Jazz & Cocktails',
    description: 'Sumérgete en una velada de jazz en vivo con los mejores músicos de la ciudad. Disfruta de cócteles artesanales de autor preparados por bartenders expertos mientras te envuelve la magia del jazz contemporáneo.',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
    location: 'Rooftop Noir — Carrera 7, Bogotá',
    startTime: '20:00',
    endTime: '01:00',
    capacity: 50,
    registrationCount: 12,
    daysFromNow: 5,
  },
  {
    title: 'Exposición de Arte Contemporáneo',
    description: 'Inauguración exclusiva de la exposición "Luces del Alma" con obras de artistas emergentes colombianos. Recorrido guiado, vino de cortesía y oportunidad de conversar con los artistas. Una noche donde el arte cobra vida.',
    imageUrl: 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800&q=80',
    location: 'Galería Noir — Chapinero, Bogotá',
    startTime: '18:00',
    endTime: '21:00',
    capacity: 40,
    registrationCount: 40,
    daysFromNow: 5,
  },
  {
    title: 'Cena Gourmet a Puerta Cerrada',
    description: 'Una experiencia gastronómica de 7 tiempos creada por el Chef invitado Alejandro Ruiz. Cada plato cuenta una historia, cada ingrediente es seleccionado con pasión. Maridaje incluido con vinos exclusivos. Solo 20 comensales.',
    imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    location: 'Restaurante Secreto — Usaquén, Bogotá',
    startTime: '19:30',
    endTime: '23:00',
    capacity: 20,
    registrationCount: 17,
    daysFromNow: 8,
  },
  {
    title: 'Workshop de Fotografía Nocturna',
    description: 'Aprende las técnicas profesionales de fotografía nocturna urbana. Incluye recorrido por los puntos más fotogénicos de la ciudad, práctica guiada y sesión de edición. Trae tu cámara y lleva fotos espectaculares.',
    imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80',
    location: 'Punto de encuentro — Parque de la 93, Bogotá',
    startTime: '18:30',
    endTime: '22:00',
    capacity: 15,
    registrationCount: 6,
    daysFromNow: 10,
  },
  {
    title: 'Terraza Sunset — DJ Set en Vivo',
    description: 'La mejor vista de Bogotá se fusiona con beats electrónicos selectos. DJ internacional invitado, barra premium open bar durante las primeras 2 horas, y un atardecer que no olvidarás. Dress code: Smart Casual.',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
    location: 'Sky Lounge Noir — Torre Norte, Bogotá',
    startTime: '16:00',
    endTime: '23:00',
    capacity: 100,
    registrationCount: 78,
    daysFromNow: 12,
  },
  {
    title: 'Masterclass de Mixología',
    description: 'Conviértete en tu propio bartender. Aprende a preparar 5 cócteles clásicos con técnicas profesionales. Incluye kit de ingredientes premium, recetario exclusivo y certificado de participación. ¡Ideal para sorprender en tu próxima reunión!',
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80',
    location: 'Bar School Noir — Zona T, Bogotá',
    startTime: '17:00',
    endTime: '20:00',
    capacity: 25,
    registrationCount: 3,
    daysFromNow: 15,
  },
  {
    title: 'Noche de Poesía & Spoken Word',
    description: 'Un espacio íntimo donde las palabras cobran poder. Poetas invitados, micrófono abierto y un ambiente que invita a la reflexión. Incluye café de especialidad y postre artesanal. Porque la poesía también se siente.',
    imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80',
    location: 'Café Literario Noir — La Candelaria, Bogotá',
    startTime: '19:00',
    endTime: '22:00',
    capacity: 35,
    registrationCount: 10,
    daysFromNow: 18,
  },
]

export default function SeedPage() {
  const [seeding, setSeeding] = useState(false)
  const [clearing, setClearing] = useState(false)
  const [result, setResult] = useState<string | null>(null)

  const seedEvents = async () => {
    if (!db) {
      toast.error('Firebase no está configurado')
      return
    }

    setSeeding(true)
    setResult(null)

    try {
      const eventsRef = collection(db, COLLECTIONS.EVENTS)
      let created = 0

      for (const event of MOCK_EVENTS) {
        const eventDate = new Date()
        eventDate.setDate(eventDate.getDate() + event.daysFromNow)
        eventDate.setHours(0, 0, 0, 0)

        await addDoc(eventsRef, {
          title: event.title,
          description: event.description,
          imageUrl: event.imageUrl,
          location: event.location,
          date: Timestamp.fromDate(eventDate),
          startTime: event.startTime,
          endTime: event.endTime,
          capacity: event.capacity,
          registrationCount: event.registrationCount,
          isActive: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        })
        created++
      }

      setResult(`${created} eventos creados exitosamente`)
      toast.success(`${created} eventos de demostración creados`)
    } catch (err) {
      console.error('Seed error:', err)
      toast.error('Error al crear eventos')
      setResult(`Error: ${err instanceof Error ? err.message : 'Unknown'}`)
    } finally {
      setSeeding(false)
    }
  }

  const clearEvents = async () => {
    if (!db) return
    if (!confirm('¿Eliminar TODOS los eventos? Esta acción no se puede deshacer.')) return

    setClearing(true)
    try {
      const eventsRef = collection(db, COLLECTIONS.EVENTS)
      const snapshot = await getDocs(eventsRef)
      let deleted = 0

      for (const docSnap of snapshot.docs) {
        await deleteDoc(doc(db, COLLECTIONS.EVENTS, docSnap.id))
        deleted++
      }

      setResult(`${deleted} eventos eliminados`)
      toast.success(`${deleted} eventos eliminados`)
    } catch (err) {
      toast.error('Error al eliminar eventos')
    } finally {
      setClearing(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold">Datos de Demostración</h1>
        <p className="text-sm text-muted-foreground">
          Crea eventos de ejemplo para presentaciones y demos
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="border-border/50 bg-card">
          <CardHeader>
            <CardTitle className="font-serif text-lg">Crear Eventos Demo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Crea {MOCK_EVENTS.length} eventos con imágenes reales, diferentes niveles de ocupación
              y fechas distribuidas en las próximas semanas.
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              {MOCK_EVENTS.map((e) => (
                <li key={e.title} className="flex justify-between">
                  <span>{e.title}</span>
                  <span className="text-primary">{e.registrationCount}/{e.capacity}</span>
                </li>
              ))}
            </ul>
            <Button onClick={seedEvents} disabled={seeding} className="w-full">
              {seeding ? 'Creando eventos...' : 'Crear 8 Eventos Demo'}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card">
          <CardHeader>
            <CardTitle className="font-serif text-lg">Limpiar Datos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Elimina todos los eventos de la colección. Útil para reiniciar la demo
              con datos frescos.
            </p>
            <Button
              variant="destructive"
              onClick={clearEvents}
              disabled={clearing}
              className="w-full"
            >
              {clearing ? 'Eliminando...' : 'Eliminar Todos los Eventos'}
            </Button>
          </CardContent>
        </Card>
      </div>

      {result && (
        <Card className="border-primary/30 bg-card">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-primary">{result}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
