// cafesaas/app/menu/[cafeSlug]/page.tsx

// app/menu/[cafeSlug]/page.tsx

import { Metadata } from 'next'
import { supabaseAdmin } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import Menu from '../../components/Menu' 

interface Props {
  params: {
    cafeSlug: string
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { data: cafe } = await supabaseAdmin
    .from('cafes')
    .select('name')
    .eq('slug', params.cafeSlug)
    .single()

  return {
    title: cafe ? `${cafe.name} - Order Online` : 'Café Not Found',
    description: 'Scan QR code to order and pay instantly',
  }
}

export default async function CafeMenuPage({ params }: Props) {
  // Fetch café details
  const { data: cafe, error: cafeError } = await supabaseAdmin
    .from('cafes')
    .select('id, name, slug')
    .eq('slug', params.cafeSlug)
    .single()

  if (cafeError || !cafe) {
    notFound()
  }

  // Fetch menu items for this café
  const { data: menuItems, error: itemsError } = await supabaseAdmin
    .from('menu_items')
    .select('*')
    .eq('cafe_id', cafe.id)
    .eq('available', true)
    .order('category', { ascending: true })
    .order('name', { ascending: true })

  if (itemsError) {
    console.error('Error fetching menu:', itemsError)
    return <div className="text-center py-10 text-amber-700">Error loading menu</div>
  }

  return (
    <main className="min-h-screen bg-amber-50">
      {/* Header */}
      <header className="bg-amber-800 text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-white">{cafe.name}</h1>
          <span className="text-sm text-amber-100">Order Online</span>
        </div>
      </header>

      {/* Menu Component */}
      <div className="max-w-md mx-auto p-4 pb-20">
        <Menu 
          cafeId={cafe.id}
          initialMenuItems={menuItems || []}
          cafeName={cafe.name}
        />
      </div>

      {/* Powered by Badge */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-amber-200 p-2 text-center">
        <p className="text-xs text-amber-600">
          Powered by <span className="font-bold text-amber-800">CafeOS</span>
        </p>
      </footer>
    </main>
  )
}

// 404 page for invalid café slugs
export function notFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2 text-amber-800">Café Not Found</h1>
        <p className="text-amber-600 mb-4">This QR code may be outdated.</p>
        <a href="/" className="text-amber-700 underline hover:text-amber-800">
          Go to CafeOS Homepage
        </a>
      </div>
    </div>
  )
}