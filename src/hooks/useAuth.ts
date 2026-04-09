'use client'

import { useEffect, useState } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { auth } from '@/lib/firebase'

// Demo user for presentation mode
const DEMO_USER = {
  uid: 'demo-admin',
  email: 'admin@noir-events.co',
  displayName: 'Admin Demo',
} as User

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Demo mode: auto-authenticate when Firebase isn't configured
    if (!auth) {
      const timer = setTimeout(() => {
        setUser(DEMO_USER)
        setLoading(false)
      }, 400) // Brief loading for realistic UX
      return () => clearTimeout(timer)
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  return { user, loading, isAuthenticated: !!user }
}
