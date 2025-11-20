// cafesaas/app/api/order/create/route.ts

import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { stripe } from '@/lib/stripe'

export async function POST(req: Request) {
  const { orderId, amount, cafeId, customerPhone } = await req.json()

  // Get cafe's Stripe account (for direct transfer)
  const { data: cafe } = await supabaseAdmin
    .from('cafes')
    .select('stripe_account_id')
    .eq('id', cafeId)
    .single()

  // Create PaymentIntent
  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: 'eur',
    application_fee_amount: Math.round(amount * 0.05), // 5% platform fee
    transfer_data: {
      destination: cafe.stripe_account_id!
    },
    metadata: { orderId, cafeId, customerPhone }
  })

  return NextResponse.json({ clientSecret: paymentIntent.client_secret })
}