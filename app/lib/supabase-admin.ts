// cafesaas/app/lib/supabase-admin.ts

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import type { Database } from '@/lib/database.types'

export const getOrdersForCafe = async (cafeId: string, status?: string, dateRange?: string) => {
  const supabase = createClientComponentClient<Database>()
  
  let query = supabase
    .from('orders')
    .select(`
      *,
      order_items (
        id,
        item_name,
        quantity,
        price
      )
    `)
    .eq('cafe_id', cafeId)
    .order('created_at', { ascending: false })

  if (status && status !== 'all') {
    query = query.eq('status', status)
  }

  // ... date filtering logic

  return query
}