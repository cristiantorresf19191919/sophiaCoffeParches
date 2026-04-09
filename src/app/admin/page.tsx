'use client'

import { DashboardStats } from '@/components/admin/DashboardStats'

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Resumen general de tus eventos y registros
        </p>
      </div>
      <DashboardStats />
    </div>
  )
}
