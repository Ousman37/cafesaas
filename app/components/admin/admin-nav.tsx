// cafesaas/components/admin/admin-nav.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/admin/orders', label: 'Orders', icon: '📋' },
  { href: '/admin/menu', label: 'Menu', icon: '🍽️' },
  { href: '/admin/qr-codes', label: 'QR Codes', icon: '📱' },
  { href: '/admin/waste', label: 'Waste', icon: '🗑️' },
]

export function AdminNav() {
  const pathname = usePathname()

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <Link href="/admin/orders" className="flex items-center space-x-2">
          <span className="text-2xl">☕</span>
          <span className="text-xl font-bold text-gray-900">CaféOS</span>
        </Link>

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
      </div>
    </nav>
  )
}