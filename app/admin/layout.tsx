// app/admin/layout.tsx
'use client'

import { ProfileHeader } from '@/components/admin/profile-header'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '../contexts/auth-context'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const { user, cafe, loading } = useAuth()

  const navItems = [
    { href: '/admin/orders', label: 'Orders', icon: '📋' },
    { href: '/admin/menu', label: 'Menu', icon: '🍽️' },
    { href: '/admin/qr-codes', label: 'QR Codes', icon: '📱' },
    { href: '/admin/waste', label: 'Waste', icon: '🗑️' },
  ]

  const isLoginPage = pathname === '/admin/login'
  const isRegisterPage = pathname === '/admin/register'
  const isSetupPage = pathname === '/admin/setup'
  const isAuthPage = isLoginPage || isRegisterPage

  // ✅ Auth pages: simple shell, no admin chrome, no redirects here
  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-gray-50">
        <main className="p-6">{children}</main>
      </div>
    )
  }

  // ❗ IMPORTANT:
  // We DO NOT redirect from the layout.
  // Setup page and Orders page handle their own auth/redirect logic.

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Logged in & not on setup: show profile header.
          ProfileHeader itself shows "Setup Required" if there is no café yet. */}
      {user && !isSetupPage && (
        <>
          <ProfileHeader />

          {/* Only show nav once the café exists */}
          {cafe && (
            <nav className="bg-white border-b border-gray-200 px-6 py-3">
              <div className="flex space-x-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </>
      )}

      {/* We ALWAYS render children here.
          Each page (setup, orders, etc.) decides what to show / where to redirect. */}
      <main className="p-6">
        {loading && !user ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto" />
              <p className="mt-3 text-gray-600 text-sm">Loading...</p>
            </div>
          </div>
        ) : (
          children
        )}
      </main>
    </div>
  )
}
