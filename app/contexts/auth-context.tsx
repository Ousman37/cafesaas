// app/contexts/auth-context.tsx
'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { createClientComponentClient, User } from '@supabase/auth-helpers-nextjs'
import { useRouter } from 'next/navigation'

interface AuthContextType {
  user: User | null
  cafe: any | null
  loading: boolean
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [cafe, setCafe] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClientComponentClient()
  const router = useRouter()

  useEffect(() => {
    const getSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        setUser(session?.user ?? null)
        
        if (session?.user) {
          // Fetch cafe data if user has cafe_id
          const cafeId = session.user.user_metadata?.cafe_id
          if (cafeId) {
            const { data } = await supabase
              .from('cafes')
              .select('*')
              .eq('id', cafeId)
              .single()
            setCafe(data || null)
          } else {
            setCafe(null)
          }
        } else {
          setCafe(null)
        }
      } catch (error) {
        console.error('Auth error:', error)
        setUser(null)
        setCafe(null)
      } finally {
        setLoading(false)
      }
    }

    getSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event !== 'INITIAL_SESSION') {
          setUser(session?.user ?? null)
          
          if (session?.user) {
            const cafeId = session.user.user_metadata?.cafe_id
            if (cafeId) {
              const { data } = await supabase
                .from('cafes')
                .select('*')
                .eq('id', cafeId)
                .single()
              setCafe(data || null)
            } else {
              setCafe(null)
            }
          } else {
            setCafe(null)
          }
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [supabase])

  const signOut = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  return (
    <AuthContext.Provider value={{ user, cafe, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}