'use client'

import { useState, useEffect } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AdminRegister() {
  const router = useRouter()
  const supabase = createClientComponentClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [showVerification, setShowVerification] = useState(false)

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session) router.push('/admin/orders')
    }
    checkSession()
  }, [router, supabase])

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long')
      setLoading(false)
      return
    }

    try {
      const { error, data } = await supabase.auth.signUp({
        email,
        password,
        options: { 
          emailRedirectTo: `${location.origin}/admin/setup`,
        },
      })

      if (error) {
        setError(error.message)
      } else {
        if (data.user && !data.user.email_confirmed_at) {
          setShowVerification(true)
        } else {
          router.push('/admin/setup')
        }
      }
    } catch {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  // Resend verification email
  const resendVerification = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email,
        options: {
          emailRedirectTo: `${location.origin}/admin/setup`,
        },
      })
      
      if (error) {
        setError(error.message)
      } else {
        alert('✅ Verification email resent! Check your inbox (and spam folder).')
      }
    } catch {
      setError('Failed to resend verification email')
    } finally {
      setLoading(false)
    }
  }

  if (showVerification) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-white px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-amber-100">
          <div className="text-amber-600 text-6xl mb-4">📧</div>
          <h1 className="text-3xl font-bold text-amber-800 mb-4">Verify Your Email</h1>
          <p className="text-gray-600 mb-6 text-lg">
            We've sent a verification link to <strong className="text-amber-700">{email}</strong>.
            Please check your email and click the link to continue.
          </p>
          
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-6 text-left">
            <h3 className="font-semibold text-amber-900 mb-3 text-lg">Next Steps:</h3>
            <ol className="list-decimal list-inside text-amber-800 space-y-2">
              <li className="text-base">Check your email inbox</li>
              <li className="text-base">Click the verification link</li>
              <li className="text-base">You'll be redirected to setup your café</li>
            </ol>
          </div>

          <button
            onClick={resendVerification}
            disabled={loading}
            className="w-full bg-amber-600 text-white py-3 px-4 rounded-xl hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold text-lg mb-4"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Resending...
              </span>
            ) : (
              'Resend Verification Email'
            )}
          </button>

          <div className="text-sm text-gray-600 space-y-3">
            <p className="text-amber-600">
              Check your spam folder if you don't see it.
            </p>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-yellow-800 text-sm font-medium">
                ⚠️ Not receiving emails? For development: Disable "Confirm email" in Supabase Dashboard → Authentication → Providers → Email
              </p>
            </div>
            
            <Link href="/admin/login" className="inline-block text-amber-600 hover:text-amber-700 font-semibold text-base mt-4">
              Already verified? Login →
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-white px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-amber-100">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">☕</div>
          <h1 className="text-3xl font-bold text-amber-800 mb-2">Create Your Account</h1>
          <p className="text-gray-600">Start your journey with CafeOS</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <span className="text-2xl mr-2">❌</span>
              <span className="text-red-800 font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="your@email.com" 
              required 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-900 bg-white" 
              style={{ color: '#333' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="At least 6 characters" 
              required 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-900 bg-white" 
              style={{ color: '#333' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
            <input 
              type="password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              placeholder="Confirm your password" 
              required 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-900 bg-white" 
              style={{ color: '#333' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-3 px-4 rounded-lg font-semibold text-lg transition-colors ${
              loading
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                : 'bg-amber-600 text-white hover:bg-amber-700'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating Account...
              </span>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/admin/login" className="text-amber-600 hover:text-amber-700 font-semibold underline">
            Login here
          </Link>
        </div>

        {/* Additional Info */}
        <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
          <p className="text-amber-700 text-sm text-center">
            By creating an account, you agree to our terms of service and privacy policy.
          </p>
        </div>
      </div>
    </div>
  )
}




// app/admin/register/page.tsx (FIXED COLORS)
// 'use client'

// import { useState, useEffect } from 'react'
// import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
// import { useRouter } from 'next/navigation'
// import Link from 'next/link'

// export default function AdminRegister() {
//   const router = useRouter()
//   const supabase = createClientComponentClient()
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [confirmPassword, setConfirmPassword] = useState('')
//   const [error, setError] = useState<string | null>(null)
//   const [loading, setLoading] = useState(false)
//   const [showVerification, setShowVerification] = useState(false)

//   useEffect(() => {
//     const checkSession = async () => {
//       const { data: { session } } = await supabase.auth.getSession()
//       if (session) router.push('/admin/orders')
//     }
//     checkSession()
//   }, [router, supabase])

//   const handleRegister = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     setError(null)

//     if (password !== confirmPassword) {
//       setError('Passwords do not match')
//       setLoading(false)
//       return
//     }

//     if (password.length < 6) {
//       setError('Password must be at least 6 characters long')
//       setLoading(false)
//       return
//     }

//     try {
//       const { error, data } = await supabase.auth.signUp({
//         email,
//         password,
//         options: { 
//           emailRedirectTo: `${location.origin}/admin/setup`,
//         },
//       })

//       if (error) {
//         setError(error.message)
//       } else {
//         if (data.user && !data.user.email_confirmed_at) {
//           setShowVerification(true)
//         } else {
//           router.push('/admin/setup')
//         }
//       }
//     } catch {
//       setError('An unexpected error occurred')
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Resend verification email
//   const resendVerification = async () => {
//     setLoading(true)
//     setError(null)
    
//     try {
//       const { error } = await supabase.auth.resend({
//         type: 'signup',
//         email: email,
//         options: {
//           emailRedirectTo: `${location.origin}/admin/setup`,
//         },
//       })
      
//       if (error) {
//         setError(error.message)
//       } else {
//         alert('✅ Verification email resent! Check your inbox (and spam folder).')
//       }
//     } catch {
//       setError('Failed to resend verification email')
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (showVerification) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-white px-4">
//         <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-amber-100">
//           <div className="text-amber-600 text-6xl mb-4">📧</div>
//           <h1 className="text-3xl font-bold text-amber-800 mb-4">Verify Your Email</h1>
//           <p className="text-gray-600 mb-6 text-lg">
//             We've sent a verification link to <strong className="text-amber-700">{email}</strong>.
//             Please check your email and click the link to continue.
//           </p>
          
//           <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-6 text-left">
//             <h3 className="font-semibold text-amber-900 mb-3 text-lg">Next Steps:</h3>
//             <ol className="list-decimal list-inside text-amber-800 space-y-2">
//               <li className="text-base">Check your email inbox</li>
//               <li className="text-base">Click the verification link</li>
//               <li className="text-base">You'll be redirected to setup your café</li>
//             </ol>
//           </div>

//           <button
//             onClick={resendVerification}
//             disabled={loading}
//             className="w-full bg-amber-600 text-white py-3 px-4 rounded-xl hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold text-lg mb-4"
//           >
//             {loading ? (
//               <span className="flex items-center justify-center">
//                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 Resending...
//               </span>
//             ) : (
//               'Resend Verification Email'
//             )}
//           </button>

//           <div className="text-sm text-gray-600 space-y-3">
//             <p className="text-amber-600">
//               Check your spam folder if you don't see it.
//             </p>
            
//             <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
//               <p className="text-yellow-800 text-sm font-medium">
//                 ⚠️ Not receiving emails? For development: Disable "Confirm email" in Supabase Dashboard → Authentication → Providers → Email
//               </p>
//             </div>
            
//             <Link href="/admin/login" className="inline-block text-amber-600 hover:text-amber-700 font-semibold text-base mt-4">
//               Already verified? Login →
//             </Link>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-white px-4">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-amber-100">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <div className="text-6xl mb-4">☕</div>
//           <h1 className="text-3xl font-bold text-amber-800 mb-2">Create Your Account</h1>
//           <p className="text-gray-600">Start your journey with CafeOS</p>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
//             <div className="flex items-center">
//               <span className="text-2xl mr-2">❌</span>
//               <span className="text-red-800 font-medium">{error}</span>
//             </div>
//           </div>
//         )}

//         {/* Form */}
//         <form onSubmit={handleRegister} className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
//             <input 
//               type="email" 
//               value={email} 
//               onChange={(e) => setEmail(e.target.value)} 
//               placeholder="your@email.com" 
//               required 
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-900 bg-white" 
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
//             <input 
//               type="password" 
//               value={password} 
//               onChange={(e) => setPassword(e.target.value)} 
//               placeholder="At least 6 characters" 
//               required 
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-900 bg-white" 
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
//             <input 
//               type="password" 
//               value={confirmPassword} 
//               onChange={(e) => setConfirmPassword(e.target.value)} 
//               placeholder="Confirm your password" 
//               required 
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-900 bg-white" 
//             />
//           </div>

//           <button 
//             type="submit" 
//             disabled={loading}
//             className={`w-full py-3 px-4 rounded-lg font-semibold text-lg transition-colors ${
//               loading
//                 ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
//                 : 'bg-amber-600 text-white hover:bg-amber-700'
//             }`}
//           >
//             {loading ? (
//               <span className="flex items-center justify-center">
//                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 Creating Account...
//               </span>
//             ) : (
//               'Create Account'
//             )}
//           </button>
//         </form>

//         {/* Footer */}
//         <div className="mt-8 text-center text-sm text-gray-600">
//           Already have an account?{' '}
//           <Link href="/admin/login" className="text-amber-600 hover:text-amber-700 font-semibold underline">
//             Login here
//           </Link>
//         </div>

//         {/* Additional Info */}
//         <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
//           <p className="text-amber-700 text-sm text-center">
//             By creating an account, you agree to our terms of service and privacy policy.
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }