// cafesaas/app/lib/types.ts


export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled'

export interface Order {
  id: string
  created_at: string
  customer_phone: string
  table_number: number
  total_amount: number
  status: OrderStatus
  payment_status: 'paid' | 'pending' | 'failed'
  cafe_id: string
  order_items: OrderItem[]
}

export interface OrderItem {
  id: string
  item_name: string
  quantity: number
  price: number
  order_id: string
}