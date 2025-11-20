// cafesaas/app/components/admin/order-card.tsx
'use client'

import { useState } from 'react'
import { format } from 'date-fns'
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

interface OrderCardProps {
  order: Order
  onStatusUpdate: (orderId: string, status: OrderStatus) => void
  disabled: boolean
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  preparing: 'bg-blue-100 text-blue-800',
  ready: 'bg-green-100 text-green-800',
  completed: 'bg-gray-100 text-gray-800',
  cancelled: 'bg-red-100 text-red-800',
}

const statusFlow: OrderStatus[] = ['pending', 'preparing', 'ready', 'completed']

export function OrderCard({ order, onStatusUpdate, disabled }: OrderCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const currentStatusIndex = statusFlow.indexOf(order.status)

  const getNextStatus = (): OrderStatus | null => {
    if (currentStatusIndex < statusFlow.length - 1) {
      return statusFlow[currentStatusIndex + 1]
    }
    return null
  }

  const formatTime = (timestamp: string) => {
    return format(new Date(timestamp), 'HH:mm')
  }

  const formatPhone = (phone: string) => {
    return phone.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Main Card Content */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Table Number */}
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-indigo-800 font-bold text-lg">
                  {order.table_number}
                </span>
              </div>
            </div>

            {/* Order Info */}
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-gray-900">
                  Table {order.table_number}
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[order.status]}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
                {order.payment_status === 'paid' && (
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                    Paid
                  </span>
                )}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                {formatTime(order.created_at)} • {order.order_items.length} items • 
                Customer: {formatPhone(order.customer_phone)}
              </div>
            </div>
          </div>

          {/* Total & Actions */}
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-lg font-bold text-gray-900">
                €{order.total_amount.toFixed(2)}
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Toggle order details"
              >
                <svg className={`w-5 h-5 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          {order.status !== 'completed' && order.status !== 'cancelled' && (
            <>
              <button
                onClick={() => onStatusUpdate(order.id, 'cancelled')}
                disabled={disabled}
                className="px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50"
              >
                Cancel Order
              </button>
              {getNextStatus() && (
                <button
                  onClick={() => onStatusUpdate(order.id, getNextStatus()!)}
                  disabled={disabled}
                  className="px-4 py-1 text-sm font-medium bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Mark as {getNextStatus()?.charAt(0).toUpperCase()}{getNextStatus()?.slice(1)}
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <h4 className="font-medium text-gray-900 mb-3">Order Items</h4>
          <div className="space-y-2">
            {order.order_items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-700">
                  {item.quantity}x {item.item_name}
                </span>
                <span className="text-gray-900">€{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-gray-200 flex justify-between font-medium">
            <span className="text-gray-900">Total</span>
            <span className="text-gray-900">€{order.total_amount.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  )
}