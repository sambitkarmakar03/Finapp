'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { setAuthCookie, clearAuthCookie } from '@/lib/auth-cookie'

interface AuthState {
  user: { email: string; name?: string } | null
  token: string | null
  hasHydrated: boolean
  setHasHydrated: (v: boolean) => void
  login: (email: string, token: string, name?: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),
      login: (email, token, name) => {
        // hasHydrated: true so a login can never leave the layout waiting on rehydration
        set({ user: { email, name }, token, hasHydrated: true })
        setAuthCookie()
      },
      logout: () => {
        set({ user: null, token: null })
        clearAuthCookie()
      },
    }),
    {
      name: 'volatility-analyzer-auth', // must match the key api.ts reads from localStorage
      partialize: (s) => ({ user: s.user, token: s.token }), // hasHydrated is never persisted
      onRehydrateStorage: () => (state) => {
        // `state` is the freshly hydrated store, so no reference to useAuthStore is needed
        state?.setHasHydrated(true)
      },
    },
  ),
)