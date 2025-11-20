// cafesaas/app/components/Menu.tsx

'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { loadStripe } from '@stripe/stripe-js'
import { QRCodeSVG } from 'qrcode.react'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface MenuProps {
  cafeId: string
  initialMenuItems: any[]
  cafeName: string
}

interface MenuItem {
  id: string
  name: string
  description?: string
  price: number
  category: string
}

interface OrderItem extends MenuItem {
  quantity: number
}

export default function Menu({ cafeId, initialMenuItems, cafeName }: MenuProps) {
  const [items] = useState<MenuItem[]>(initialMenuItems)
  const [orderItems, setOrderItems] = useState<OrderItem[]>([])
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [orderType, setOrderType] = useState<'inhouse' | 'pickup'>('inhouse')
  const [tableNumber, setTableNumber] = useState('')
  const [loading, setLoading] = useState(false)

  const total = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  function addToOrder(item: MenuItem) {
    setOrderItems(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        return prev.map(i => 
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  function removeFromOrder(itemId: string) {
    setOrderItems(prev => prev.filter(i => i.id !== itemId))
  }

  function updateQuantity(itemId: string, delta: number) {
    setOrderItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const newQuantity = item.quantity + delta
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item
      }
      return item
    }).filter(i => i.quantity > 0))
  }

  async function handlePayment() {
    if (!customerPhone || orderItems.length === 0) {
      alert('Please add items and enter your phone number')
      return
    }

    setLoading(true)

    try {
      // 1. Create/get customer
      const { data: customer } = await supabase
        .from('customers')
        .upsert({ 
          cafe_id: cafeId, 
          phone: customerPhone,
          name: customerName || undefined
        }, { onConflict: 'cafe_id,phone' })
        .select()
        .single()

      // 2. Create order
      const { data: order, error } = await supabase
        .from('orders')
        .insert({
          cafe_id: cafeId,
          customer_id: customer?.id,
          items: orderItems.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
          total,
          order_type: orderType,
          table_number: tableNumber || null,
          status: 'pending'
        })
        .select()
        .single()

      if (error) throw error

      // 3. Create Stripe PaymentIntent
      const response = await fetch('/api/order/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.id,
          amount: Math.round(total * 100),
          cafeId,
          customerPhone
        })
      })

      const { clientSecret, error: stripeError } = await response.json()
      if (stripeError) throw new Error(stripeError)

      // 4. Confirm payment (simplified - in real app you'd collect card details)
      const stripe = await stripePromise
      const result = await stripe!.confirmCardPayment(clientSecret, {
        payment_method: {
          card: {
            token: 'tok_visa' // Use Stripe test token for demo
          },
          billing_details: { phone: customerPhone }
        }
      })

      if (result.error) {
        throw new Error(result.error.message)
      }

      // 5. Update order status
      await supabase
        .from('orders')
        .update({ status: 'completed', payment_intent_id: result.paymentIntent.id })
        .eq('id', order.id)

      // 6. Show success
      alert(`Order placed! Amount: €${total.toFixed(2)}`)
      
      // Reset form
      setOrderItems([])
      setCustomerPhone('')
      setCustomerName('')
      setTableNumber('')

    } catch (error) {
      console.error('Order error:', error)
      alert('Error processing order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Customer Info */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-bold mb-3">Your Info</h2>
        <input
          type="tel"
          placeholder="Phone (+34...)"
          value={customerPhone}
          onChange={e => setCustomerPhone(e.target.value)}
          className="w-full p-2 border rounded mb-2"
          required
        />
        <input
          type="text"
          placeholder="Name (optional)"
          value={customerName}
          onChange={e => setCustomerName(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Order Type */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-bold mb-3">Order Type</h2>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="inhouse"
              checked={orderType === 'inhouse'}
              onChange={() => setOrderType('inhouse')}
              className="mr-2"
            />
            In-House
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="pickup"
              checked={orderType === 'pickup'}
              onChange={() => setOrderType('pickup')}
              className="mr-2"
            />
            Pickup
          </label>
        </div>
        {orderType === 'inhouse' && (
          <input
            type="text"
            placeholder="Table Number"
            value={tableNumber}
            onChange={e => setTableNumber(e.target.value)}
            className="w-full p-2 border rounded mt-2"
          />
        )}
      </div>

      {/* Menu Items by Category */}
      {['coffee', 'pastry', 'sandwich', 'salad', 'soup'].map(category => {
        const categoryItems = items.filter(item => item.category === category)
        if (categoryItems.length === 0) return null

        return (
          <div key={category} className="bg-white rounded-lg shadow overflow-hidden">
            <h2 className="bg-primary text-white p-3 font-bold capitalize">
              {category}
            </h2>
            <div className="divide-y">
              {categoryItems.map(item => (
                <div key={item.id} className="p-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    {item.description && (
                      <p className="text-sm text-gray-600">{item.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold">€{item.price}</span>
                    <button
                      onClick={() => addToOrder(item)}
                      className="bg-primary text-white px-3 py-1 rounded"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      {/* Order Summary */}
      {orderItems.length > 0 && (
        <div className="bg-white p-4 rounded-lg shadow border-2 border-primary">
          <h2 className="font-bold mb-3">Your Order</h2>
          <div className="space-y-2 mb-3">
            {orderItems.map(item => (
              <div key={item.id} className="flex justify-between items-center">
                <span>{item.name}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-6 h-6 rounded-full bg-gray-200"
                  >
                    -
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-6 h-6 rounded-full bg-gray-200"
                  >
                    +
                  </button>
                  <span className="w-16 text-right">€{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t pt-3">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>€{total.toFixed(2)}</span>
            </div>
          </div>
          
          <button
            onClick={handlePayment}
            disabled={loading || !customerPhone}
            className="w-full bg-green-600 text-white p-3 rounded-lg mt-4 disabled:bg-gray-400"
          >
            {loading ? 'Processing Payment...' : `Pay €${total.toFixed(2)}`}
          </button>
        </div>
      )}

      {/* QR Code for Sharing */}
      <div className="bg-white p-4 rounded-lg shadow text-center">
        <h2 className="font-bold mb-2">Share Menu</h2>
        <QRCodeSVG 
          value={`${process.env.NEXT_PUBLIC_SITE_URL}/menu/${cafeName.toLowerCase().replace(/\s+/g, '-')}`}
          size={200}
        />
        <p className="text-sm text-gray-600 mt-2">Scan to order</p>
      </div>
    </div>
  )
}