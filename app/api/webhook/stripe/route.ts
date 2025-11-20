import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  const signature = req.headers.get('stripe-signature')!
  const body = await req.text()

  try {
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent
      const { orderId } = paymentIntent.metadata

      // Update order status
      await supabaseAdmin
        .from('orders')
        .update({ status: 'completed' })
        .eq('id', orderId)
    }

    return NextResponse.json({ received: true })
  } catch (err) {
    return NextResponse.error()
  }
}