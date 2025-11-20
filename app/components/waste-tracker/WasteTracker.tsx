// cafesaas/app/components/waste-tracker/WasteTracker.tsx
'use client'

import { useState, useEffect } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'

interface MenuItem {
  id: string
  name: string
  price: number
}

interface WasteLog {
  id: string
  item_id: string
  wasted_quantity: number
  reason: string
  cost: number
  logged_at: string
  menu_items?: {
    name: string
  }
}

interface WasteTrackerProps {
  cafeId: string
}

export default function WasteTracker({ cafeId }: WasteTrackerProps) {
  const supabase = createClientComponentClient()

  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [wasteLogs, setWasteLogs] = useState<WasteLog[]>([])
  const [selectedItem, setSelectedItem] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [reason, setReason] = useState('unsold')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [stats, setStats] = useState({
    today: 0,
    thisWeek: 0,
    thisMonth: 0,
  })

  // Load data whenever cafeId changes
  useEffect(() => {
    if (!cafeId) return

    fetchMenuItems()
    fetchWasteLogs()
    fetchStats()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cafeId])

  async function fetchMenuItems() {
    try {
      // Base query: all available items
      let query = supabase
        .from('menu_items')
        .select('id, name, price')
        .eq('available', true)
        .order('name')

      // Optional filter by cafeId (if your schema has cafe_id)
      if (cafeId) {
        query = query.eq('cafe_id', cafeId)
      }

      const { data, error } = await query

      if (error) {
        // Use warn so Next dev overlay doesn’t scream
        console.warn('WasteTracker: error fetching menu items (ignored for now):', error)
        return
      }

      if (data) {
        setMenuItems(data)
        if (data.length > 0) setSelectedItem(data[0].id)
      }
    } catch (err) {
      console.error('WasteTracker: fetchMenuItems failed:', err)
    }
  }

  async function fetchWasteLogs() {
    try {
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)

      const { data, error } = await supabase
        .from('waste_logs')
        .select(
          `
          id,
          item_id,
          wasted_quantity,
          reason,
          cost,
          logged_at,
          menu_items (name)
        `
        )
        .eq('cafe_id', cafeId)
        .gte('logged_at', weekAgo.toISOString())
        .order('logged_at', { ascending: false })

      if (error) {
        console.warn('WasteTracker: error fetching waste logs (ignored):', error)
        return
      }

      setWasteLogs((data as WasteLog[]) || [])
    } catch (err) {
      console.error('WasteTracker: fetchWasteLogs failed:', err)
    }
  }

  async function fetchStats() {
    try {
      const now = new Date()

      const todayStart = new Date(now)
      todayStart.setHours(0, 0, 0, 0)

      const weekAgo = new Date(now)
      weekAgo.setDate(now.getDate() - 7)
      weekAgo.setHours(0, 0, 0, 0)

      const monthAgo = new Date(now)
      monthAgo.setDate(now.getDate() - 30)
      monthAgo.setHours(0, 0, 0, 0)

      const periods = [
        { key: 'today', from: todayStart },
        { key: 'thisWeek', from: weekAgo },
        { key: 'thisMonth', from: monthAgo },
      ] as const

      const newStats = {
        today: 0,
        thisWeek: 0,
        thisMonth: 0,
      }

      for (const period of periods) {
        const { data, error } = await supabase
          .from('waste_logs')
          .select('cost')
          .eq('cafe_id', cafeId)
          .gte('logged_at', period.from.toISOString())

        if (error) {
          console.warn(`WasteTracker: ignoring stats error for ${period.key}:`, error)
          continue
        }

        const total =
          (data ?? []).reduce(
            (sum: number, log: { cost: number | null }) => sum + (log.cost || 0),
            0
          ) || 0

        newStats[period.key] = total
      }

      setStats(newStats)
    } catch (err) {
      console.error('WasteTracker: fetchStats failed:', err)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      const response = await fetch('/admin/waste/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cafeId,
          itemId: selectedItem,
          wastedQuantity: Number(quantity),
          reason,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to log waste')
      }

      setSuccess(true)
      setQuantity('1')
      setReason('unsold')
      await Promise.all([fetchWasteLogs(), fetchStats()])
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      console.error('WasteTracker: handleSubmit failed:', err)
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(amount)

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })

  if (!cafeId) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <p className="text-gray-600">
          Please complete your café setup before using the waste tracker.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow border">
          <h3 className="text-sm font-medium text-gray-600">Today&apos;s Waste</h3>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(stats.today)}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <h3 className="text-sm font-medium text-gray-600">This Week</h3>
          <p className="text-2xl font-bold text-orange-600">
            {formatCurrency(stats.thisWeek)}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <h3 className="text-sm font-medium text-gray-600">This Month</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {formatCurrency(stats.thisMonth)}
          </p>
        </div>
      </div>

      {/* Log Waste Form */}
      <div className="bg-white p-6 rounded-lg shadow border">
        <h2 className="text-xl font-bold text-primary mb-4">Log Waste</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
            Waste logged successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="item"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Item
            </label>
            <select
              id="item"
              value={selectedItem}
              onChange={(e) => setSelectedItem(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              required
            >
              {menuItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({formatCurrency(item.price)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="quantity"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Wasted Quantity
            </label>
            <input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              required
            />
          </div>

          <div>
            <label
              htmlFor="reason"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Reason
            </label>
            <select
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              required
            >
              <option value="unsold">Unsold at end of day</option>
              <option value="spoiled">Spoiled/Damaged</option>
              <option value="mistake">Preparation mistake</option>
              <option value="customer">Customer returned</option>
              <option value="other">Other</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-2 px-4 rounded-md font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
          >
            {loading ? 'Logging...' : 'Log Waste'}
          </button>
        </form>
      </div>

      {/* Recent Waste Logs */}
      <div className="bg-white rounded-lg shadow border">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-bold text-primary">Recent Logs (Last 7 Days)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Item
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Qty
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Cost
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Reason
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y">
              {wasteLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No waste logged yet.
                  </td>
                </tr>
              ) : (
                wasteLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(log.logged_at)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {log.menu_items?.name || 'Unknown'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {log.wasted_quantity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {formatCurrency(log.cost)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {log.reason}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
