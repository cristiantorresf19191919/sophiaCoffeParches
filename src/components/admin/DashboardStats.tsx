'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import {
  CalendarDays,
  Users,
  TrendingUp,
  Activity,
  CalendarCheck,
  BarChart3,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { COLLECTIONS } from '@/lib/constants'
import type { NoirEvent } from '@/types/event'
import type { DashboardStats as DashboardStatsType } from '@/types/admin'

export function DashboardStats() {
  const [stats, setStats] = useState<DashboardStatsType | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Demo mode: generate stats from mock data
    if (!db) {
      const timer = setTimeout(() => {
        setStats({
          totalEvents: 8,
          activeEvents: 8,
          totalRegistrations: 194,
          todayRegistrations: 12,
          upcomingEvents: 8,
          averageOccupancy: 61,
        })
        setLoading(false)
      }, 500)
      return () => clearTimeout(timer)
    }

    const unsubscribe = onSnapshot(
      collection(db, COLLECTIONS.EVENTS),
      (snapshot) => {
        const events = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as NoirEvent[]

        const now = new Date()
        now.setHours(0, 0, 0, 0)

        const activeEvents = events.filter((e) => e.isActive)
        const upcomingEvents = events.filter((e) => {
          const eventDate = e.date?.toDate?.()
          return eventDate && eventDate >= now && e.isActive
        })

        const totalRegistrations = events.reduce(
          (sum, e) => sum + (e.registrationCount || 0),
          0
        )

        const eventsWithCapacity = events.filter((e) => e.capacity > 0)
        const averageOccupancy =
          eventsWithCapacity.length > 0
            ? eventsWithCapacity.reduce(
                (sum, e) => sum + (e.registrationCount / e.capacity) * 100,
                0
              ) / eventsWithCapacity.length
            : 0

        setStats({
          totalEvents: events.length,
          activeEvents: activeEvents.length,
          totalRegistrations,
          todayRegistrations: 0, // Would need sub-collection query
          upcomingEvents: upcomingEvents.length,
          averageOccupancy: Math.round(averageOccupancy),
        })
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  const statCards = stats
    ? [
        { label: 'Total Eventos', value: stats.totalEvents, icon: CalendarDays, color: 'text-blue-400' },
        { label: 'Eventos Activos', value: stats.activeEvents, icon: Activity, color: 'text-green-400' },
        { label: 'Próximos', value: stats.upcomingEvents, icon: CalendarCheck, color: 'text-purple-400' },
        { label: 'Registros Totales', value: stats.totalRegistrations, icon: Users, color: 'text-primary' },
        { label: 'Ocupación Promedio', value: `${stats.averageOccupancy}%`, icon: TrendingUp, color: 'text-amber-400' },
      ]
    : []

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {statCards.map(({ label, value, icon: Icon, color }, i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <Card className="border-border/50 bg-card">
            <CardContent className="flex items-center gap-3 p-4">
              <div className={`rounded-lg bg-muted p-2 ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
