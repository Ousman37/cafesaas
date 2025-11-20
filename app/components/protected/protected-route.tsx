// app/components/protected/protected-route.tsx
'use client'

import { useAuth } from '../../contexts/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function ProtectedRoute({ 
  children, 
  requireCafe = false 
}: { 
  children: React.ReactNode 
  requireCafe?: boolean 
}) {
  const { user, cafe, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // No user - redirect to login
        router.replace('/admin/login')
      } else if (requireCafe && !cafe) {
        // User exists but no cafe - redirect to setup
        router.replace('/admin/setup')
      }
    }
  }, [user, cafe, loading, requireCafe, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect in useEffect
  }

  if (requireCafe && !cafe) {
    return null // Will redirect in useEffect
  }

  return <>{children}</>
}