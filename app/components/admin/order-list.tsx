// cafesaas/app/components/admin/order-list.tsx
'use client'

import { useState, useEffect } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { OrderCard } from './order-card'
import { OrderStatus } from '@/lib/types'

interface OrderItem {
  id: string
  item_name: string
  quantity: number
  price: number
}

interface Order {
  id: string
  created_at: string
  customer_phone: string
  table_number: number
  total_amount: number
  status: OrderStatus
  payment_status: string
  order_items: OrderItem[]
}

interface OrderListProps {
  initialOrders: Order[]
  cafeId: string
}

export function OrderList({ initialOrders, cafeId }: OrderListProps) {
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [loading, setLoading] = useState(false)
  const supabase = createClientComponentClient()

  // Real-time subscription to new orders
  useEffect(() => {
    const channel = supabase
      .channel('orders-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'orders',
          filter: `cafe_id=eq.${cafeId}`,
        },
        (payload) => {
          setOrders((prev) => [payload.new as Order, ...prev])
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'orders',
          filter: `cafe_id=eq.${cafeId}`,
        },
        (payload) => {
          setOrders((prev) =>
            prev.map((order) =>
              order.id === payload.new.id ? (payload.new as Order) : order
            )
          )
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [cafeId, supabase])

  const handleStatusUpdate = async (orderId: string, newStatus: OrderStatus) => {
    setLoading(true)
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId)

      if (error) throw error

      // Optimistic update
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      )
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Failed to update order status. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <div className="text-gray-400 text-lg">No orders found</div>
        <p className="text-gray-500 mt-2">Orders will appear here when customers place them</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          onStatusUpdate={handleStatusUpdate}
          disabled={loading}
        />
      ))}
    </div>
  )
}