// app/admin/setup/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'

// Simple slugify helper
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()

export default function AdminSetupPage() {
  const [cafeName, setCafeName] = useState('')
  const [cafeAddress, setCafeAddress] = useState('')
  const [cafePhone, setCafePhone] = useState('')
  const [cafeEmail, setCafeEmail] = useState('')
  const [submitLoading, setSubmitLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const router = useRouter()
  const supabase = createClientComponentClient()
  const { user, cafe, loading: authLoading } = useAuth()

  // 🔐 Redirect logic: use auth context instead of manual session fetch
  useEffect(() => {
    if (authLoading) return

    // Not logged in → go to login
    if (!user) {
      router.replace('/admin/login')
      return
    }

    // Already has a café → go straight to orders
    if (cafe) {
      router.replace('/admin/orders')
    }
  }, [authLoading, user, cafe, router])

  // Global loading while checking auth / cafe
  if (authLoading || (!user && !error)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4" />
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      </div>
    )
  }

  // If user somehow not present but authLoading is false
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100 text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Authentication Required
          </h1>
          <p className="text-gray-600 mb-6">
            Please log in to set up your café.
          </p>
          <button
            onClick={() => router.push('/admin/login')}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault()

    setError(null)
    setSuccess(null)

    // ✅ Basic validation
    if (!cafeName.trim()) {
      setError('Café name is required')
      return
    }

    if (!cafeAddress.trim()) {
      setError('Address is required')
      return
    }

    setSubmitLoading(true)

    try {
      const slug = slugify(cafeName)
      console.log('🔄 Creating/updating café with slug:', slug)

      // 1) Check if slug already exists (for any café)
      const { data: existingSlug, error: slugError } = await supabase
        .from('cafes')
        .select('id')
        .eq('slug', slug)
        .maybeSingle()

      if (slugError) {
        console.error('Slug check error:', slugError)
        throw slugError
      }

      if (existingSlug) {
        setError(
          'A café with this name already exists. Please choose a different name.'
        )
        return
      }

      // 2) Check if this user already has a café (e.g. from trigger / earlier setup)
      const {
        data: existingOwnerCafe,
        error: ownerCafeError,
      } = await supabase
        .from('cafes')
        .select('id')
        .eq('owner_id', user.id)
        .maybeSingle()

      if (ownerCafeError) {
        console.error('Owner cafe lookup error:', ownerCafeError)
        throw ownerCafeError
      }

      let cafeRow

      if (existingOwnerCafe) {
        // 🔁 UPDATE existing café for this user
        const {
          data: updatedCafe,
          error: updateCafeError,
        } = await supabase
          .from('cafes')
          .update({
            name: cafeName.trim(),
            address: cafeAddress.trim(),
            phone: cafePhone.trim() || null,
            email: cafeEmail.trim() || null,
            slug,
            is_active: true,
            updated_at: new Date().toISOString(),
          })
          .eq('id', existingOwnerCafe.id)
          .select()
          .maybeSingle()

        if (updateCafeError) {
          console.error('Cafe update error:', updateCafeError)
          throw updateCafeError
        }

        cafeRow = updatedCafe
        console.log('✅ Café updated:', cafeRow)
      } else {
        // 🆕 INSERT new café for this user
        const {
          data: newCafe,
          error: cafeError,
        } = await supabase
          .from('cafes')
          .insert({
            name: cafeName.trim(),
            address: cafeAddress.trim(),
            phone: cafePhone.trim() || null,
            email: cafeEmail.trim() || null,
            owner_id: user.id,
            slug,
            is_active: true,
            created_at: new Date().toISOString(),
          })
          .select()
          .maybeSingle()

        if (cafeError) {
          console.error('Cafe creation error:', cafeError)
          throw cafeError
        }

        cafeRow = newCafe
        console.log('✅ Café created:', cafeRow)
      }

      if (!cafeRow) {
        throw new Error('Café was not saved. Please try again.')
      }

      // 3) Update user metadata with cafe_id / name / slug
      const { error: updateError } = await supabase.auth.updateUser({
        data: {
          cafe_id: cafeRow.id,
          cafe_name: cafeRow.name,
          cafe_slug: cafeRow.slug,
        },
      })

      if (updateError) {
        console.error('User metadata update error:', updateError)
        throw updateError
      }

      console.log('✅ User metadata updated')
      setSuccess(`🎉 Café "${cafeName}" saved successfully!`)

      // 4) Redirect to dashboard
      setTimeout(() => {
        router.push('/admin/orders')
      }, 1500)
    } catch (err: any) {
      console.error('Setup error:', err)
      setError(
        err?.message ||
          'Setup failed. Please check your connection and try again.'
      )
    } finally {
      setSubmitLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white px-4 py-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">☕</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Set Up Your Café
          </h1>
          <p className="text-gray-600">
            Create your café profile to start taking orders
          </p>
        </div>

        {/* Debug Info - you can remove later */}
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-xs">
          <p className="text-yellow-800">
            <strong>Debug:</strong> User: {user.email} | ID:{' '}
            {user.id?.substring(0, 8)}...
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <span className="text-2xl mr-2">🎉</span>
              <span className="text-green-800 font-medium">{success}</span>
            </div>
            <p className="text-green-600 text-sm mt-2">
              Redirecting to your dashboard...
            </p>
          </div>
        )}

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
        <form onSubmit={handleSetup} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Café Name *
            </label>
            <input
              type="text"
              value={cafeName}
              onChange={(e) => setCafeName(e.target.value)}
              placeholder="e.g., Café Mosaico"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              style={{ color: '#333' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address *
            </label>
            <textarea
              value={cafeAddress}
              onChange={(e) => setCafeAddress(e.target.value)}
              placeholder="e.g., Calle del Arte 15, 28014 Madrid, Spain"
              required
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              style={{ color: '#333' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={cafePhone}
              onChange={(e) => setCafePhone(e.target.value)}
              placeholder="e.g., +34 912 345 678"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              style={{ color: '#333' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contact Email
            </label>
            <input
              type="email"
              value={cafeEmail}
              onChange={(e) => setCafeEmail(e.target.value)}
              placeholder="e.g., hello@cafemosaico.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              style={{ color: '#333' }}
            />
          </div>

          <button
            type="submit"
            disabled={submitLoading}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
              submitLoading
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {submitLoading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Creating Café...
              </span>
            ) : (
              'Create Café Profile'
            )}
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-blue-700 text-sm text-center">
            You&apos;ll be able to add your menu, upload photos, and customize
            settings after setup.
          </p>
        </div>
      </div>
    </div>
  )
}
