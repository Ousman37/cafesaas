// app/admin/orders/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { OrderList } from '@/components/admin/order-list'
import { OrderFilters } from '@/components/admin/order-filters'
import { StatsCards } from '@/components/admin/stats-cards'
import { useSearchParams, useRouter } from 'next/navigation'

type Cafe = {
  id: string
  name: string
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [stats, setStats] = useState({
    totalOrders: 0,
    revenue: 0,
    pendingOrders: 0,
    avgOrderValue: 0,
    cafeName: 'Your Café',
  })

  const [user, setUser] = useState<any>(null)
  const [cafe, setCafe] = useState<Cafe | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const searchParams = useSearchParams()
  const router = useRouter()
  const supabase = createClientComponentClient()

  const status = searchParams.get('status') || ''
  const date = searchParams.get('date') || ''
  const table = searchParams.get('table') || ''

  // 1) Check auth + find cafe
  useEffect(() => {
    const init = async () => {
      try {
        setAuthLoading(true)
        setError(null)

        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession()

        if (sessionError) {
          console.error('Session error:', sessionError)
          setError('Authentication error: ' + sessionError.message)
          return
        }

        if (!session) {
          router.push('/admin/login')
          return
        }

        setUser(session.user)

        // Try to get cafe from user metadata
        let cafeId = session.user.user_metadata?.cafe_id as
          | string
          | undefined

        if (cafeId) {
          const { data: cafeDetails, error: cafeError } = await supabase
            .from('cafes')
            .select('id, name')
            .eq('id', cafeId)
            .maybeSingle()

          if (!cafeError && cafeDetails) {
            setCafe(cafeDetails)
            setStats((prev) => ({ ...prev, cafeName: cafeDetails.name }))
            return
          }
        }

        // If not in metadata or failed, check cafes by owner_id
        const { data: cafeByOwner, error: ownerError } = await supabase
          .from('cafes')
          .select('id, name')
          .eq('owner_id', session.user.id)
          .maybeSingle()

        if (!ownerError && cafeByOwner) {
          setCafe(cafeByOwner)
          setStats((prev) => ({ ...prev, cafeName: cafeByOwner.name }))

          // Update user metadata for future calls
          await supabase.auth.updateUser({
            data: {
              cafe_id: cafeByOwner.id,
              cafe_name: cafeByOwner.name,
            },
          })

          return
        }

        // Still no cafe found → leave cafe as null
        setCafe(null)
      } catch (err: any) {
        console.error('Auth/cafe init error:', err)
        setError(err.message || 'Failed to load dashboard.')
      } finally {
        setAuthLoading(false)
      }
    }

    init()
  }, [supabase, router])

  // 2) Fetch orders + stats whenever we have a cafe
  useEffect(() => {
    if (authLoading) return
    if (!cafe) return

    fetchOrders(cafe.id)
    fetchStats(cafe.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, cafe?.id, status, date, table])

  const fetchOrders = async (cafeId: string) => {
    try {
      setLoading(true)
      setError(null)

      // ---- ORDERS QUERY (no relationship) ----
      let ordersQuery = supabase
        .from('orders')
        .select('*')
        .eq('cafe_id', cafeId)
        .order('created_at', { ascending: false })

      if (status && status !== 'all') {
        ordersQuery = ordersQuery.eq('status', status)
      }

      if (date) {
        const now = new Date()

        const startOfDay = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          0,
          0,
          0,
          0
        ).toISOString()
        const endOfDay = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          23,
          59,
          59,
          999
        ).toISOString()

        switch (date) {
          case 'today':
            ordersQuery = ordersQuery
              .gte('created_at', startOfDay)
              .lte('created_at', endOfDay)
            break
          case 'week': {
            const weekAgo = new Date(
              now.getTime() - 7 * 24 * 60 * 60 * 1000
            ).toISOString()
            ordersQuery = ordersQuery.gte('created_at', weekAgo)
            break
          }
          case 'month': {
            const monthAgo = new Date(
              now.getTime() - 30 * 24 * 60 * 60 * 1000
            ).toISOString()
            ordersQuery = ordersQuery.gte('created_at', monthAgo)
            break
          }
        }
      }

      if (table) {
        ordersQuery = ordersQuery.eq('table_number', table)
      }

      const { data: ordersData, error: ordersError } = await ordersQuery

      if (ordersError) throw ordersError

      if (!ordersData || ordersData.length === 0) {
        setOrders([])
        return
      }

      const orderIds = ordersData.map((o: any) => o.id)

      // If no order IDs, just return empty items
      if (!orderIds.length) {
        setOrders(ordersData.map((o: any) => ({ ...o, order_items: [] })))
        return
      }

      // ---- ORDER ITEMS QUERY (manual join) ----
      const { data: itemsData, error: itemsError } = await supabase
        .from('order_items')
        .select('*')
        .in('order_id', orderIds)

      if (itemsError) {
        // Log but don't kill the page
        console.error('Error fetching order items:', itemsError)
      }

      const itemsByOrderId: Record<string, any[]> = {}

      itemsData?.forEach((item: any) => {
        const key = item.order_id
        if (!itemsByOrderId[key]) itemsByOrderId[key] = []
        itemsByOrderId[key].push(item)
      })

      const merged = ordersData.map((o: any) => ({
        ...o,
        order_items: itemsByOrderId[o.id] || [],
      }))

      setOrders(merged)
    } catch (err: any) {
      console.error('Error fetching orders:', err)
      setError(err.message || 'Failed to load orders.')
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async (cafeId: string) => {
    try {
      const todayStr = new Date().toISOString().split('T')[0]

      // First, try with total_amount
      let { data: todaysOrders, error } = await supabase
        .from('orders')
        .select('total_amount, status')
        .eq('cafe_id', cafeId)
        .gte('created_at', `${todayStr}T00:00:00`)
        .lte('created_at', `${todayStr}T23:59:59`)

      // If column total_amount doesn't exist (or some select error), fall back
      if (error) {
        console.warn(
          'Stats query with total_amount failed, falling back without revenue. Full error:',
          error
        )

        const fallback = await supabase
          .from('orders')
          .select('status')
          .eq('cafe_id', cafeId)
          .gte('created_at', `${todayStr}T00:00:00`)
          .lte('created_at', `${todayStr}T23:59:59`)

        todaysOrders = fallback.data || []
        error = fallback.error
      }

      if (error) {
        throw error
      }

      const totalOrders = todaysOrders?.length || 0

      // Compute revenue only if total_amount exists on the rows
      let revenue = 0
      if (
        todaysOrders &&
        todaysOrders.length > 0 &&
        'total_amount' in (todaysOrders[0] as any)
      ) {
        revenue =
          todaysOrders?.reduce(
            (sum: number, o: any) => sum + (o.total_amount || 0),
            0
          ) || 0
      }

      const pendingOrders =
        todaysOrders?.filter((o: any) => o.status === 'pending').length || 0
      const avgOrderValue = totalOrders && revenue ? revenue / totalOrders : 0

      setStats((prev) => ({
        ...prev,
        totalOrders,
        revenue,
        pendingOrders,
        avgOrderValue,
      }))
    } catch (err: any) {
      console.error(
        'Error fetching stats:',
        err?.message || err || 'Unknown error'
      )
      // Do not setError here – stats failure shouldn’t break the page
    }
  }

  // 3) Loading states
  if ((authLoading || loading) && !error && !cafe) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto" />
          <p className="mt-4 text-gray-600">Loading orders...</p>
        </div>
      </div>
    )
  }

  // 4) No cafe found after auth → show setup card
  if (!authLoading && user && !cafe) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100 text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">
            Café Setup Required
          </h1>
          <p className="text-gray-600 mb-6">
            You need to complete your café setup before viewing orders.
          </p>
          <button
            onClick={() => router.push('/admin/setup')}
            className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            Go to Setup
          </button>
        </div>
      </div>
    )
  }

  // 5) Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-red-600 text-2xl mb-4">❌</div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">
            Error Loading Orders
          </h1>
          <p className="text-gray-600">{error}</p>
          {cafe && (
            <button
              onClick={() => fetchOrders(cafe.id)}
              className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    )
  }

  // By this point we must have a cafe
  if (!cafe) {
    return null
  }

  const isFirstVisit = !status && !date && !table

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header with welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Orders Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Manage orders for your café in real-time
        </p>
      </div>

      {/* Welcome banner + stats */}
      <StatsCards stats={stats} isFirstVisit={isFirstVisit} />

      <OrderFilters searchParams={{ status, date, table }} />

      <div className="mt-6">
        <OrderList
          initialOrders={orders}
          cafeId={cafe.id}
          onOrderUpdate={() => fetchOrders(cafe.id)}
        />
      </div>
    </div>
  )
}

