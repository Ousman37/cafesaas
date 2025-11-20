// app/components/layout/Navbar.tsx
'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../contexts/auth-context'
import { LanguageSwitcher } from '../language/Language-switcher'
import Logo from '../logo/Logo'
import { LoginModal } from '../auth/login-modal'
import { RegisterModal } from '../auth/register-modal'
import { Menu, X, Coffee, UserPlus } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const { user, cafe, loading, signOut } = useAuth()
  const router = useRouter()
  const [isMounted, setIsMounted] = useState(false)

  // Fix hydration issues
  useEffect(() => {
    setIsMounted(true)
  }, [])

  const isLoggedIn = !!user

  // Base marketing nav (for guests only)
  const baseNavLinks = useMemo(
    () => [
      { href: '/menu/demo', label: 'Demo', icon: <Coffee className="h-4 w-4" /> },
      { href: '/#features', label: 'Features' },
      { href: '/#pricing', label: 'Pricing' },
    ],
    []
  )

  // If logged in → ONLY Dashboard
  const navLinks = useMemo(() => {
    if (isLoggedIn) {
      return [
        { href: '/admin/orders', label: 'Dashboard', icon: <Coffee className="h-4 w-4" /> },
      ]
    }
    return baseNavLinks
  }, [isLoggedIn, baseNavLinks])

  const handleSignOut = async () => {
    await signOut()
    setIsOpen(false)
    router.push('/')
  }

  const handleNavClick = (href: string) => {
    setIsOpen(false)

    // Smooth scroll for anchors like "/#features"
    if (href.startsWith('/#')) {
      const id = href.substring(2)
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  // Friendly display name for “profile”
  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    cafe?.name ||
    (user?.email ? user.email.split('@')[0] : null)

  // Desktop Auth Content
  const DesktopAuth = () => {
    if (!isMounted || loading) {
      return <div className="h-10 w-20 bg-gray-200 rounded animate-pulse" />
    }

    if (isLoggedIn) {
      return (
        <div className="flex items-center space-x-4">
          {displayName && (
            <span className="text-amber-200 text-sm font-medium hidden lg:inline">
              {displayName}
            </span>
          )}
          <button
            onClick={handleSignOut}
            className="text-amber-100 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-amber-700"
          >
            Sign Out
          </button>
        </div>
      )
    }

    // Guest (not logged in)
    return (
      <div className="flex items-center space-x-3">
        <button
          onClick={() => setShowLoginModal(true)}
          className="text-amber-100 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-amber-700"
        >
          Login
        </button>
        <button
          onClick={() => setShowRegisterModal(true)}
          className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
        >
          <UserPlus className="h-4 w-4" />
          <span>Get Started</span>
        </button>
      </div>
    )
  }

  return (
    <nav className="bg-amber-800 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Logo size="md" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-amber-100 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-amber-700 flex items-center space-x-1"
              >
                {link.icon && <span>{link.icon}</span>}
                <span>{link.label}</span>
              </Link>
            ))}

            <div className="flex items-center space-x-3">
              {/* Language switcher – compact icon variant, only when logged out */}
              {!isLoggedIn && (
                <LanguageSwitcher variant="icon" />
              )}

              <DesktopAuth />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-amber-100 hover:text-white hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-white"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-amber-700">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-amber-100 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors hover:bg-amber-600 flex items-center space-x-2"
              >
                {link.icon && <span>{link.icon}</span>}
                <span>{link.label}</span>
              </Link>
            ))}

            <div className="border-t border-amber-600 pt-4">
              <div className="px-3 py-2 flex items-center justify-between">
                {/* Compact language switcher only when logged out */}
                {!isLoggedIn && (
                  <LanguageSwitcher variant="icon" />
                )}
              </div>

              {/* Mobile Auth */}
              <div className="space-y-3 pt-4">
                {!isMounted || loading ? (
                  <div className="px-3 py-2 text-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto" />
                    <p className="text-amber-200 text-sm mt-2">Loading...</p>
                  </div>
                ) : isLoggedIn ? (
                  <div className="space-y-3">
                    <div className="px-3 py-2 bg-amber-600 rounded-lg">
                      <p className="text-amber-200 text-sm">Signed in as</p>
                      <p className="text-white font-semibold">
                        {displayName || 'Cafe Owner'}
                      </p>
                    </div>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-amber-100 hover:text-white bg-amber-800 hover:bg-amber-600 px-3 py-3 rounded-md text-base font-medium transition-colors text-center"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        setIsOpen(false)
                        setShowLoginModal(true)
                      }}
                      className="w-full text-amber-100 hover:text-white bg-amber-800 hover:bg-amber-600 px-3 py-3 rounded-md text-base font-medium transition-colors text-center"
                    >
                      Login
                    </button>

                    <button
                      onClick={() => {
                        setIsOpen(false)
                        setShowRegisterModal(true)
                      }}
                      className="w-full bg-amber-600 hover:bg-amber-500 text-white px-3 py-3 rounded-md text-base font-medium transition-colors text-center"
                    >
                      Get Started Free
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Auth Modals */}
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
      <RegisterModal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
      />
    </nav>
  )
}
