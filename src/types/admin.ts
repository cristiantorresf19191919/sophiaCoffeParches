export interface AdminUser {
  uid: string
  email: string | null
  displayName: string | null
}

export interface DashboardStats {
  totalEvents: number
  activeEvents: number
  totalRegistrations: number
  todayRegistrations: number
  upcomingEvents: number
  averageOccupancy: number
}
