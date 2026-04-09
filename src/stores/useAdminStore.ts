'use client'

import { create } from 'zustand'

interface AdminStore {
  sidebarOpen: boolean
  searchTerm: string
  statusFilter: 'all' | 'active' | 'inactive'
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  setSearchTerm: (term: string) => void
  setStatusFilter: (filter: 'all' | 'active' | 'inactive') => void
}

export const useAdminStore = create<AdminStore>((set) => ({
  sidebarOpen: false,
  searchTerm: '',
  statusFilter: 'all',
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  setStatusFilter: (filter) => set({ statusFilter: filter }),
}))
