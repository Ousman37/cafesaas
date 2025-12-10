// app/admin/orders/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useRouter } from 'next/navigation'
import { OrderList } from '@/components/admin/order-list'
import { OrderFilters } from '@/components/admin/order-filters'
import { StatsCards } from '@/components/admin/stats-cards'

export default function AdminOrdersPage() {
  const router = useRouter()
  const supabase = createClientComponentClient()
  
  const [cafe, setCafe] = useState<any>(null)
  const [orders, setOrders] = useState<any[]>([])
  const [stats, setStats] = useState({
    totalOrders: 0,
    revenue: 0,
    pendingOrders: 0,
    avgOrderValue: 0,
    cafeName: ''
  })
  const [loading, setLoading] = useState(true)

  // SIMPLE INIT - Just get the user's café
  useEffect(() => {
    const loadData = async () => {
      try {
        // 1. Get current user
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          router.push('/admin/login')
          return
        }

        // 2. Find user's café (simple query)
        const { data: cafes, error } = await supabase
          .from('cafes')
          .select('*')
          .eq('owner_id', user.id)
          .single()

        if (error || !cafes) {
          // No café found - show setup
          setCafe(null)
          setLoading(false)
          return
        }

        // 3. We have a café - load data
        setCafe(cafes)
        setStats(prev => ({ ...prev, cafeName: cafes.name }))
        
        // Load orders
        const { data: ordersData } = await supabase
          .from('orders')
          .select(`
            *,
            order_items (*)
          `)
          .eq('cafe_id', cafes.id)
          .order('created_at', { ascending: false })

        setOrders(ordersData || [])
        
        // Calculate simple stats
        const todayOrders = ordersData?.filter(order => {
          const orderDate = new Date(order.created_at).toDateString()
          const today = new Date().toDateString()
          return orderDate === today
        }) || []

        setStats({
          totalOrders: todayOrders.length,
          revenue: todayOrders.reduce((sum, order) => sum + (order.total_amount || 0), 0),
          pendingOrders: todayOrders.filter(order => order.status === 'pending').length,
          avgOrderValue: todayOrders.length ? 
            todayOrders.reduce((sum, order) => sum + (order.total_amount || 0), 0) / todayOrders.length : 0,
          cafeName: cafes.name
        })

      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your café...</p>
        </div>
      </div>
    )
  }

  // If no café exists, show simple setup prompt
  if (!cafe) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100 text-center">
          <div className="text-4xl mb-4">🏪</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Create Your Café</h1>
          <p className="text-gray-600 mb-6">
            Welcome! Let's set up your café to start accepting orders.
          </p>
          <button
            onClick={() => router.push('/admin/setup')}
            className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            Create My Café
          </button>
          <button
            onClick={() => window.location.reload()}
            className="w-full mt-3 bg-gray-200 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            Refresh Page
          </button>
        </div>
      </div>
    )
  }

  // Main dashboard - user has a café
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Café Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{cafe.name}</h1>
              <p className="text-gray-600">{cafe.address}</p>
              {cafe.phone && <p className="text-sm text-gray-500">📞 {cafe.phone}</p>}
            </div>
            <div className="text-right">
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                ● Active
              </span>
              <p className="text-xs text-gray-500 mt-1">Ready for orders</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your café operations</p>
        </div>

        <StatsCards stats={stats} isFirstVisit={orders.length === 0} />
        
        <OrderFilters searchParams={{}} />
        
        <div className="mt-6">
          <OrderList initialOrders={orders} cafeId={cafe.id} />
        </div>
      </div>
    </div>
  )
}