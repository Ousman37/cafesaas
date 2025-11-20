// components/admin/profile-header.tsx
'use client'

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export function ProfileHeader() {
  const [cafe, setCafe] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const supabase = createClientComponentClient()
  const router = useRouter()

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get current session and user
        const {
          data: { session },
        } = await supabase.auth.getSession()

        if (!session) {
          router.push('/admin/login')
          return
        }

        const currentUser = session.user
        setUser(currentUser)

        // Try to read cafe_id from user metadata
        let cafeId: string | null = currentUser?.user_metadata?.cafe_id ?? null

        // If cafe_id is not in metadata, fetch cafes for this owner
        if (!cafeId) {
          const { data: cafes, error: cafeError } = await supabase
            .from('cafes')
            .select('id, name, slug, address, phone, email, created_at')
            .eq('owner_id', currentUser.id)
            .order('created_at', { ascending: true })

          if (cafeError) {
            console.warn('Cafe lookup error (treated as no cafe):', cafeError)
          }

          const cafeRow = cafes && cafes.length > 0 ? cafes[0] : null

          if (cafeRow) {
            cafeId = cafeRow.id
            setCafe(cafeRow)

            // Update user metadata so we have cafe_id / name / slug next time
            try {
              await supabase.auth.updateUser({
                data: {
                  cafe_id: cafeRow.id,
                  cafe_name: cafeRow.name,
                  cafe_slug: cafeRow.slug,
                },
              })
            } catch (metaErr) {
              console.warn('Could not update user metadata with cafe info:', metaErr)
            }
          }
        }

        // If we already had cafeId in metadata but no cafe loaded yet, fetch details
        if (cafeId && !cafe) {
          const { data: cafeDetails, error: cafeDetailsError } = await supabase
            .from('cafes')
            .select('id, name, slug, address, phone, email')
            .eq('id', cafeId)
            .maybeSingle()

          if (cafeDetailsError) {
            console.warn('Error fetching cafe details by id:', cafeDetailsError)
          }

          if (cafeDetails) {
            setCafe(cafeDetails)
          }
        }
      } catch (error) {
        console.error('Error fetching profile data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [supabase, router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  // Build a friendly display name (no raw email in UI)
  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    cafe?.name ||
    (user?.email ? user.email.split('@')[0] : 'Account')

  if (loading) {
    return (
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-32 mb-2" />
            <div className="h-3 bg-gray-200 rounded w-24" />
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-gray-300 rounded-full" />
            <div className="h-3 bg-gray-200 rounded w-16" />
          </div>
        </div>
      </div>
    )
  }

  // No café yet → show setup banner
  if (!cafe) {
    return (
      <div className="bg-amber-50 border-b border-amber-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-amber-800">Setup Required</h2>
            <p className="text-sm text-amber-600">Please complete your café setup</p>
          </div>
          <button
            onClick={() => router.push('/admin/setup')}
            className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors"
          >
            Complete Setup
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Café info */}
        <div>
          <h2 className="text-xl font-bold text-gray-900">{cafe.name}</h2>
          <p className="text-sm text-gray-600 mt-1">{cafe.address}</p>
          {cafe.phone && (
            <p className="text-xs text-gray-500 mt-1">📞 {cafe.phone}</p>
          )}
        </div>

        {/* Status + user info + logout */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-green-700 font-medium">Online</span>
          </div>

          <div className="w-px h-6 bg-gray-300" />

          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{displayName}</p>
              <p className="text-xs text-gray-500">Café owner</p>
            </div>
            <button
              onClick={handleLogout}
              className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}



// components/admin/profile-header.tsx
// 'use client'

// import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
// import { useEffect, useState } from 'react'
// import { useRouter } from 'next/navigation'

// export function ProfileHeader() {
//   const [cafe, setCafe] = useState<any>(null)
//   const [loading, setLoading] = useState(true)
//   const [user, setUser] = useState<any>(null)
//   const supabase = createClientComponentClient()
//   const router = useRouter()

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // Get current session and user
//         const { data: { session } } = await supabase.auth.getSession()
        
//         if (!session) {
//           router.push('/admin/login')
//           return
//         }

//         setUser(session.user)

//         // Try multiple ways to get cafe_id
//         let cafeId = session.user?.user_metadata?.cafe_id
        
//         // If cafe_id is not in metadata, try to get it from the cafes table
//         if (!cafeId) {
//           const { data: cafeData } = await supabase
//             .from('cafes')
//             .select('id, name, slug, address')
//             .eq('owner_id', session.user.id)
//             .single()
            
//           if (cafeData) {
//             cafeId = cafeData.id
//             // Update user metadata with cafe_id for future use
//             await supabase.auth.updateUser({
//               data: { cafe_id: cafeData.id }
//             })
//           }
//         }

//         // Fetch cafe details if we have cafe_id
//         if (cafeId) {
//           const { data: cafeDetails } = await supabase
//             .from('cafes')
//             .select('name, slug, address, phone, email')
//             .eq('id', cafeId)
//             .single()
          
//           setCafe(cafeDetails)
//         }
//       } catch (error) {
//         console.error('Error fetching profile data:', error)
//       } finally {
//         setLoading(false)
//       }
//     }
    
//     fetchData()
//   }, [supabase, router])

//   const handleLogout = async () => {
//     await supabase.auth.signOut()
//     router.push('/')
//   }

//   if (loading) {
//     return (
//       <div className="bg-white border-b border-gray-200 px-6 py-4">
//         <div className="flex items-center justify-between">
//           <div className="animate-pulse">
//             <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
//             <div className="h-3 bg-gray-200 rounded w-24"></div>
//           </div>
//           <div className="flex items-center space-x-2">
//             <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
//             <div className="h-3 bg-gray-200 rounded w-16"></div>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   if (!cafe) {
//     return (
//       <div className="bg-amber-50 border-b border-amber-200 px-6 py-4">
//         <div className="flex items-center justify-between">
//           <div>
//             <h2 className="text-lg font-semibold text-amber-800">Setup Required</h2>
//             <p className="text-sm text-amber-600">Please complete your café setup</p>
//           </div>
//           <button
//             onClick={() => router.push('/admin/setup')}
//             className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors"
//           >
//             Complete Setup
//           </button>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
//       <div className="flex items-center justify-between">
//         <div>
//           <h2 className="text-xl font-bold text-gray-900">{cafe.name}</h2>
//           <p className="text-sm text-gray-600 mt-1">{cafe.address}</p>
//           {cafe.phone && (
//             <p className="text-xs text-gray-500 mt-1">📞 {cafe.phone}</p>
//           )}
//         </div>
        
//         <div className="flex items-center space-x-4">
//           <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full">
//             <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
//             <span className="text-sm text-green-700 font-medium">Online</span>
//           </div>
          
//           <div className="w-px h-6 bg-gray-300"></div>
          
//           <button
//             onClick={handleLogout}
//             className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }