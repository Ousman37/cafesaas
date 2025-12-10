// app/admin/setup/page.tsx
'use client'

import { useState } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useRouter } from 'next/navigation'

export default function SetupPage() {
  const router = useRouter()
  const supabase = createClientComponentClient()
  
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    email: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // 1. Get current user
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        setError('Please log in first')
        return
      }

      // 2. Create café directly
      const { data: cafe, error: cafeError } = await supabase
        .from('cafes')
        .insert([
          {
            name: formData.name,
            address: formData.address,
            phone: formData.phone,
            email: formData.email,
            owner_id: user.id,
            slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
            created_at: new Date().toISOString()
          }
        ])
        .select()
        .single()

      if (cafeError) {
        setError(cafeError.message)
        return
      }

      // 3. Update user metadata (optional)
      await supabase.auth.updateUser({
        data: {
          cafe_id: cafe.id,
          cafe_name: cafe.name
        }
      })

      // 4. Redirect to orders page
      router.push('/admin/orders')
      router.refresh()

    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <div className="text-4xl mb-4">🏪</div>
          <h1 className="text-2xl font-bold text-gray-900">Create Your Café</h1>
          <p className="text-gray-600 mt-2">Set up your café in just a few steps</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Café Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="My Awesome Café"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address *
            </label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="123 Main Street, City"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="+1 234 567 8900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="hello@mycafe.com"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors font-medium"
          >
            {loading ? 'Creating Your Café...' : 'Create Café & Get Started'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => router.push('/admin/orders')}
            className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}
// app/admin/setup/page.tsx
// 'use client'

// import { useState, useEffect } from 'react'
// import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
// import { useRouter } from 'next/navigation'

// /* ----  helpers  ---- */
// const slugify = (text: string) =>
//   text
//     .toLowerCase()
//     .trim()
//     .replace(/[^a-z0-9 -]/g, '')
//     .replace(/\s+/g, '-')
//     .replace(/-+/g, '-')
//     .slice(0, 100)

// /* ----  page  ---- */
// export default function AdminSetupPage() {
//   const router = useRouter()
//   const supabase = createClientComponentClient()

//   /* ----  state  ---- */
//   const [cafeName, setCafeName] = useState('')
//   const [cafeAddress, setCafeAddress] = useState('')
//   const [cafePhone, setCafePhone] = useState('')
//   const [cafeEmail, setCafeEmail] = useState('')
//   const [hasExisting, setHasExisting] = useState<boolean | null>(null)
//   const [existingCafe, setExistingCafe] = useState<any>(null)
//   const [loading, setLoading] = useState(true)
//   const [submitLoading, setSubmitLoading] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [success, setSuccess] = useState<string | null>(null)

//   /* ----  auth gate  ---- */
//   useEffect(() => {
//     const checkAuth = async () => {
//       const { data } = await supabase.auth.getSession()
//       if (!data.session) router.replace('/admin/login')
//     }
//     checkAuth()
//   }, [router, supabase])

//   /* ----  load existing cafe  ---- */
//   useEffect(() => {
//   const loadCafe = async () => {
//     console.log('🔍 loadCafe started')
//     setLoading(true)
//     try {
//       const { data: session } = await supabase.auth.getSession()
//       console.log('🔑 Session:', session)

//       if (!session?.user) {
//         console.log('❌ No user → will redirect')
//         return
//       }

//       const { data, error } = await supabase
//         .from('cafes')
//         .select('id, name, address, phone, email, slug, created_at')
//         .eq('owner_id', session.user.id)
//         .maybeSingle()

//       console.log('📦 Cafe query result:', { data, error })

//       if (error) {
//         console.warn('⚠️ Cafe query error (treated as no cafe):', error)
//       } else if (data) {
//         console.log('✅ Cafe found:', data)
//         setHasExisting(true)
//         setExistingCafe(data)
//         setCafeName(data.name || '')
//         setCafeAddress(data.address || '')
//         setCafePhone(data.phone || '')
//         setCafeEmail(data.email || '')
//       } else {
//         console.log('ℹ️ No cafe (new user)')
//       }
//     } catch (err) {
//       console.error('💥 Unexpected error:', err)
//     } finally {
//       console.log('🏁 loadCafe finished')
//       setLoading(false)
//     }
//   }
//   loadCafe()
// }, [supabase])

//   /* ----  submit  ---- */
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setError(null)
//     setSuccess(null)

//     if (!cafeName.trim() || !cafeAddress.trim()) {
//       setError('Café name and address are required')
//       return
//     }

//     setSubmitLoading(true)

//     try {
//       const { data: session } = await supabase.auth.getSession()
//       if (!session?.user) throw new Error('Not authenticated')

//       const slug = slugify(cafeName)

//       // decide insert vs update
//       const isUpdate = hasExisting && existingCafe?.id
//       const payload = {
//         name: cafeName.trim(),
//         address: cafeAddress.trim(),
//         phone: cafePhone.trim() || null,
//         email: cafeEmail.trim() || null,
//         slug,
//         is_active: true,
//         updated_at: new Date().toISOString(),
//       }

//       let cafeRow
//       if (isUpdate) {
//         const { data, error } = await supabase
//           .from('cafes')
//           .update(payload)
//           .eq('id', existingCafe.id)
//           .select()
//           .single()
//         if (error) throw error
//         cafeRow = data
//       } else {
//         const { data, error } = await supabase
//           .from('cafes')
//           .insert({ ...payload, owner_id: session.user.id, created_at: new Date().toISOString() })
//           .select()
//           .single()
//         if (error) throw error
//         cafeRow = data
//       }

//       // update user metadata
//       await supabase.auth.updateUser({
//         data: { cafe_id: cafeRow.id, cafe_name: cafeRow.name, cafe_slug: cafeRow.slug },
//       })

//       const action = isUpdate ? 'updated' : 'created'
//       setSuccess(`🎉 Café "${cafeRow.name}" ${action} successfully!`)
//       setTimeout(() => router.push('/admin/orders'), 2000)

//     } catch (err: any) {
//       setError(err.message || 'Setup failed')
//     } finally {
//       setSubmitLoading(false)
//     }
//   }

//   /* ----  loading / no-auth  ---- */
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4" />
//           <p className="text-gray-600">Loading café information...</p>
//         </div>
//       </div>
//     )
//   }

//   /* ----  existing café card  ---- */
//   if (hasExisting && existingCafe) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white px-4 py-8">
//         <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100 text-center">
//           <div className="text-6xl mb-4">✅</div>
//           <h1 className="text-3xl font-bold text-gray-900 mb-4">Welcome Back!</h1>

//           <div className="text-left bg-gray-50 p-6 rounded-lg mb-6">
//             <h3 className="font-semibold text-gray-900 text-lg mb-2">{existingCafe.name}</h3>
//             <p className="text-gray-600 mb-2">{existingCafe.address}</p>
//             {existingCafe.phone && <p className="text-gray-600">📞 {existingCafe.phone}</p>}
//             {existingCafe.email && <p className="text-gray-600">✉️ {existingCafe.email}</p>}
//             <div className="mt-3 text-sm text-gray-500">
//               <p><strong>URL:</strong> {existingCafe.slug}</p>
//               <p><strong>Since:</strong> {new Date(existingCafe.created_at).toLocaleDateString()}</p>
//             </div>
//           </div>

//           <p className="text-gray-600 mb-6">Redirecting to your dashboard...</p>
//           <button
//             onClick={() => router.push('/admin/orders')}
//             className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
//           >
//             Go to Dashboard →
//           </button>
//         </div>
//       </div>
//     )
//   }

//   /* ----  create / update form  ---- */
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white px-4 py-8">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//         <div className="text-center mb-8">
//           <div className="text-4xl mb-2">☕</div>
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">Set Up Your Café</h1>
//           <p className="text-gray-600">Create your café profile to start taking orders</p>
//         </div>

//         {success && (
//           <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
//             <div className="flex items-center">
//               <span className="text-2xl mr-2">🎉</span>
//               <span className="text-green-800 font-medium">{success}</span>
//             </div>
//             <p className="text-green-600 text-sm mt-2">Redirecting to your dashboard...</p>
//           </div>
//         )}

//         {error && (
//           <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
//             <div className="flex items-center">
//               <span className="text-2xl mr-2">❌</span>
//               <span className="text-red-800 font-medium">{error}</span>
//             </div>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Café Name *
//             </label>
//             <input
//               type="text"
//               value={cafeName}
//               onChange={(e) => setCafeName(e.target.value)}
//               placeholder="e.g., Café Mosaico"
//               required
//               minLength={2}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Address *
//             </label>
//             <textarea
//               value={cafeAddress}
//               onChange={(e) => setCafeAddress(e.target.value)}
//               placeholder="e.g., Nakkves vei 3, 0670 Oslo"
//               required
//               rows={3}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Phone Number
//             </label>
//             <input
//               type="tel"
//               value={cafePhone}
//               onChange={(e) => setCafePhone(e.target.value)}
//               placeholder="e.g., +47 922 22 222"
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Contact Email
//             </label>
//             <input
//               type="email"
//               value={cafeEmail}
//               onChange={(e) => setCafeEmail(e.target.value)}
//               placeholder="e.g., hello@cafemosaico.com"
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={submitLoading}
//             className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
//               submitLoading
//                 ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
//                 : 'bg-green-600 text-white hover:bg-green-700 hover:shadow-lg'
//             }`}
//           >
//             {submitLoading ? (
//               <span className="flex items-center justify-center">
//                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 {hasExistingCafe ? 'Updating Café...' : 'Creating Café...'}
//               </span>
//             ) : (
//               hasExistingCafe ? 'Update Café' : 'Create Café'
//             )}
//           </button>
//         </form>

//         <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
//           <p className="text-green-700 text-sm text-center">
//             {hasExistingCafe 
//               ? 'Your café is ready! Update your information as needed.'
//               : 'Welcome! Set up your café to start accepting orders and managing your business.'
//             }
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }