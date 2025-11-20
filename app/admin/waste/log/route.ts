// cafesaas/app/admin/waste/log/route.ts
// app/admin/waste/log/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { cafeId, itemId, wastedQuantity, reason } = await request.json()

    // Validation
    if (!cafeId || !itemId || !wastedQuantity || !reason) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Verify item belongs to café
    const { data: item, error: itemError } = await supabaseAdmin
      .from('menu_items')
      .select('id, price')
      .eq('id', itemId)
      .eq('cafe_id', cafeId)
      .single()

    if (itemError || !item) {
      return NextResponse.json(
        { error: 'Menu item not found' },
        { status: 404 }
      )
    }

    // Calculate cost
    const cost = parseFloat(item.price) * parseInt(wastedQuantity)

    // Insert waste log
    const { data: wasteLog, error: insertError } = await supabaseAdmin
      .from('waste_logs')
      .insert({
        cafe_id: cafeId,
        item_id: itemId,
        wasted_quantity: parseInt(wastedQuantity),
        reason,
        cost,
        logged_at: new Date().toISOString().split('T')[0],
      })
      .select()
      .single()

    if (insertError) {
      console.error('Insert error:', insertError)
      return NextResponse.json(
        { error: 'Failed to log waste' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: true, data: wasteLog },
      { status: 201 }
    )
  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}