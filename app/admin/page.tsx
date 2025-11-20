// app/admin/page.tsx

import { Metadata } from 'next'
import Link from 'next/link'
import { format } from 'date-fns'

export const metadata: Metadata = {
  title: 'Admin Dashboard - CafeOS',
  description: 'Manage your café orders, menu, and analytics',
}

interface DashboardStats {
  todayOrders: number
  todayRevenue: number
  activeOrders: number
  totalCustomers: number
  avgOrderValue: number
  wasteThisWeek: number
}

interface Order {
  id: string
  total: string
  status: 'pending' | 'preparing' | 'completed' | 'cancelled'
  order_type: string
  table_number: string | null
  created_at: string
  customers: { phone: string | null } | null
}

// Demo data - no Supabase dependency
const DEMO_STATS: DashboardStats = {
  todayOrders: 12,
  todayRevenue: 156.80,
  activeOrders: 3,
  totalCustomers: 47,
  avgOrderValue: 13.07,
  wasteThisWeek: 28.50
}

const DEMO_ORDERS: Order[] = [
  {
    id: 'demo-order-1',
    total: '24.50',
    status: 'completed',
    order_type: 'dine-in',
    table_number: '4',
    created_at: new Date().toISOString(),
    customers: { phone: '+34 612 345 678' }
  },
  {
    id: 'demo-order-2',
    total: '18.30',
    status: 'preparing',
    order_type: 'pickup',
    table_number: null,
    created_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    customers: { phone: '+34 600 123 456' }
  },
  {
    id: 'demo-order-3',
    total: '32.75',
    status: 'pending',
    order_type: 'dine-in',
    table_number: '7',
    created_at: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    customers: { phone: null }
  },
  {
    id: 'demo-order-4',
    total: '15.20',
    status: 'completed',
    order_type: 'pickup',
    table_number: null,
    created_at: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    customers: { phone: '+34 655 789 012' }
  },
  {
    id: 'demo-order-5',
    total: '42.10',
    status: 'completed',
    order_type: 'dine-in',
    table_number: '2',
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    customers: { phone: '+34 677 345 678' }
  }
]

// Simple functions that return demo data immediately
async function getDashboardStats(): Promise<DashboardStats> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100))
  return DEMO_STATS
}

async function getRecentOrders(): Promise<Order[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 150))
  return DEMO_ORDERS
}

export default async function AdminDashboard() {
  try {
    // Fetch data in parallel
    const [stats, recentOrders] = await Promise.all([
      getDashboardStats(),
      getRecentOrders()
    ])

    // Format currency
    const formatCurrency = (amount: number) => 
      new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(amount)

    // Status badge colors
    const statusColors = {
      pending: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      preparing: 'bg-blue-100 text-blue-800'
    }

    return (
      <div className="min-h-screen bg-amber-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-amber-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-amber-800">Dashboard</h1>
                <p className="text-amber-600 mt-1">
                  Welcome back! Here's what's happening at your café today.
                  <span className="ml-2 text-amber-500 text-sm bg-amber-100 px-2 py-1 rounded">
                    Demo Mode
                  </span>
                </p>
              </div>
              <div className="flex gap-3">
                <Link
                  href="/admin/menu"
                  className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors shadow-md"
                >
                  Edit Menu
                </Link>
                <Link
                  href="/admin/waste"
                  className="border border-amber-600 text-amber-700 px-4 py-2 rounded-lg hover:bg-amber-600 hover:text-white transition-colors"
                >
                  Log Waste
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Today's Orders */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-amber-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-amber-600">Today's Orders</p>
                  <p className="text-3xl font-bold text-amber-800 mt-1">{stats.todayOrders}</p>
                </div>
                <div className="bg-amber-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M8 11v6a2 2 0 002 2h4a2 2 0 002-2v-6" />
                  </svg>
                </div>
              </div>
              <div className="mt-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stats.todayOrders > 0 ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                  +{stats.todayOrders} vs yesterday
                </span>
              </div>
            </div>

            {/* Today's Revenue */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-amber-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-amber-600">Today's Revenue</p>
                  <p className="text-3xl font-bold text-amber-800 mt-1">{formatCurrency(stats.todayRevenue)}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
              </div>
              <div className="mt-4">
                <span className="text-xs text-amber-500">
                  Avg: {formatCurrency(stats.avgOrderValue)} per order
                </span>
              </div>
            </div>

            {/* Active Orders */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-amber-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-amber-600">Active Orders</p>
                  <p className="text-3xl font-bold text-amber-800 mt-1">{stats.activeOrders}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <div className="mt-4">
                <Link 
                  href="/admin/orders"
                  className="text-xs text-amber-700 hover:underline font-medium"
                >
                  View all orders →
                </Link>
              </div>
            </div>

            {/* Total Customers */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-amber-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-amber-600">Total Customers</p>
                  <p className="text-3xl font-bold text-amber-800 mt-1">{stats.totalCustomers}</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
              </div>
              <div className="mt-4">
                <span className="text-xs text-amber-500">
                  In loyalty program
                </span>
              </div>
            </div>
          </div>

          {/* Demo Mode Notice */}
          <div className="mt-6 p-4 bg-amber-100 border border-amber-300 rounded-lg">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-amber-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <p className="text-sm text-amber-800">
                You're viewing demo data. When you connect Supabase, you'll see real-time data here.
              </p>
            </div>
          </div>

          {/* Waste Alert */}
          {stats.wasteThisWeek > 50 && (
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-yellow-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-yellow-800">
                  High waste detected this week: {formatCurrency(stats.wasteThisWeek)}. 
                  <Link href="/admin/waste" className="ml-2 underline font-medium">
                    Check waste dashboard
                  </Link>
                </p>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
            <Link 
              href="/admin/menu"
              className="bg-white p-6 rounded-xl shadow-sm border border-amber-200 hover:shadow-md transition-shadow hover:border-amber-300"
            >
              <div className="flex items-center gap-4">
                <div className="bg-amber-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-amber-800">Manage Menu</h3>
                  <p className="text-amber-600 text-sm">Add, edit, or remove items</p>
                </div>
              </div>
            </Link>

            <Link 
              href="/admin/orders"
              className="bg-white p-6 rounded-xl shadow-sm border border-amber-200 hover:shadow-md transition-shadow hover:border-amber-300"
            >
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-amber-800">View Orders</h3>
                  <p className="text-amber-600 text-sm">Track all order statuses</p>
                </div>
              </div>
            </Link>

            <Link 
              href="/admin/waste"
              className="bg-white p-6 rounded-xl shadow-sm border border-amber-200 hover:shadow-md transition-shadow hover:border-amber-300"
            >
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-amber-800">Track Waste</h3>
                  <p className="text-amber-600 text-sm">Log and optimize waste</p>
                </div>
              </div>
            </Link>

            <Link 
              href="/admin/qr-codes"
              className="bg-white p-6 rounded-xl shadow-sm border border-amber-200 hover:shadow-md transition-shadow hover:border-amber-300"
            >
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4a2 2 0 002-2V6a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-amber-800">QR Codes</h3>
                  <p className="text-amber-600 text-sm">Generate QR codes for tables</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Recent Orders */}
          <div className="mt-8 bg-white rounded-xl shadow-sm border border-amber-200">
            <div className="px-6 py-4 border-b border-amber-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-amber-800">Recent Orders</h2>
                <Link 
                  href="/admin/orders"
                  className="text-sm text-amber-700 hover:underline font-medium"
                >
                  View all orders →
                </Link>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-amber-200">
                <thead className="bg-amber-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">
                      Order ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-amber-200">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-amber-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-amber-900">
                        {order.id.slice(0, 8)}...
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-600">
                        {order.customers?.phone || 'Guest'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-600">
                        {order.order_type === 'pickup' ? '🥡 Pickup' : `🪑 Table ${order.table_number || '—'}`}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-900 font-medium">
                        {formatCurrency(parseFloat(order.total))}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[order.status] || 'bg-amber-100 text-amber-800'}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-500">
                        {format(new Date(order.created_at), 'HH:mm')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error('❌ Fatal error in AdminDashboard component:', error)
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg border border-amber-200 max-w-md text-center">
          <h1 className="text-2xl font-bold text-amber-800 mb-4">Dashboard Error</h1>
          <p className="text-amber-600 mb-6">
            Could not load dashboard. Please try refreshing the page.
          </p>
          <Link
            href="/"
            className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    )
  }
}