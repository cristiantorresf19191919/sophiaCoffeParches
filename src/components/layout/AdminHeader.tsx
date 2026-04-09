'use client'

import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAdminStore } from '@/stores/useAdminStore'
import { useAuth } from '@/hooks/useAuth'

export function AdminHeader() {
  const { toggleSidebar } = useAdminStore()
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border/50 bg-background/80 px-4 backdrop-blur-xl sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={toggleSidebar}
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex-1" />

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-foreground">
            {user?.displayName || 'Admin'}
          </p>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {(user?.displayName || user?.email || 'A')[0].toUpperCase()}
        </div>
      </div>
    </header>
  )
}
