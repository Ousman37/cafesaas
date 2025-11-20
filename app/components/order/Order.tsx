// cafesaas/app/components/Order.tsx

'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface OrderProps {
  cafeId: string
  items: any[]
  total: number
  customerPhone: string
  onSuccess: () => void
}

export default function Order({ cafeId, items, total, customerPhone, onSuccess }: OrderProps) {
  const [loading, setLoading] = useState(false)

  async function handlePayment() {
    setLoading(true)
    
    // 1. Create/get customer
    const { data: customer } = await supabase
      .from('customers')
      .upsert({ cafe_id: cafeId, phone: customerPhone }, 
              { onConflict: 'cafe_id,phone' })
      .select()
      .single()

    // 2. Create order in DB
    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        cafe_id: cafeId,
        customer_id: customer?.id,
        items,
        total,
        status: 'pending'
      })
      .select()
      .single()

    if (error) {
      alert('Error creating order')
      setLoading(false)
      return
    }

    // 3. Create Stripe PaymentIntent
    const response = await fetch('/api/order/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: order.id,
        amount: total * 100, // cents
        cafeId,
        customerPhone
      })
    })

    const { clientSecret } = await response.json()
    
    // 4. Confirm payment
    const stripe = await stripePromise
    const result = await stripe!.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement)!,
        billing_details: { phone: customerPhone }
      }
    })

    if (result.error) {
      alert(result.error.message)
    } else {
      // 5. Update order status
      await supabase
        .from('orders')
        .update({ status: 'completed', payment_intent_id: result.paymentIntent.id })
        .eq('id', order.id)
      
      alert('Order placed!')
      onSuccess()
    }
    
    setLoading(false)
  }

  return (
    <button
      onClick={handlePayment}
      disabled={loading || !customerPhone}
      className="w-full bg-green-600 text-white p-3 rounded-lg mt-4 disabled:bg-gray-400"
    >
      {loading ? 'Processing...' : `Pay €${total.toFixed(2)}`}
    </button>
  )
}