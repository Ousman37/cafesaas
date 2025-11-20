// app/admin/menu/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useAuth } from '@/contexts/auth-context'

type MenuItem = {
  id: string
  name: string
  price: number
  available: boolean
}

export default function AdminMenu() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { user, cafe } = useAuth()
  const supabase = createClientComponentClient()

  useEffect(() => {
    if (user && cafe) {
      fetchMenu(cafe.id)
    } else {
      setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, cafe])

  async function fetchMenu(cafeId: string) {
    try {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('menu_items')
        .select('id, name, price, available')
        .eq('cafe_id', cafeId)
        .order('name', { ascending: true })

      if (error) throw error

      setItems((data as MenuItem[]) || [])
    } catch (err: any) {
      console.error('Error fetching menu items:', err)
      setError(err.message || 'Failed to load menu items.')
    } finally {
      setLoading(false)
    }
  }

  async function toggleAvailability(id: string, current: boolean) {
    try {
      const { error } = await supabase
        .from('menu_items')
        .update({ available: !current })
        .eq('id', id)

      if (error) throw error

      // Optimistic refresh
      if (cafe?.id) {
        fetchMenu(cafe.id)
      }
    } catch (err: any) {
      console.error('Error updating availability:', err)
      alert(err.message || 'Failed to update item.')
    }
  }

  if (!user) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-600">Please log in to manage your menu.</p>
      </div>
    )
  }

  if (!cafe) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-600">
          Please complete your café setup before managing menu items.
        </p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-600">Loading menu...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center">
        <p className="text-red-600 mb-4">Error: {error}</p>
        <button
          onClick={() => fetchMenu(cafe.id)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Menu Management</h1>
      <p className="text-gray-600 mb-6">
        Manage menu items for <span className="font-semibold">{cafe.name}</span>
      </p>

      {items.length === 0 ? (
        <p className="text-gray-500">No menu items yet. Add some from your admin tools.</p>
      ) : (
        <table className="w-full bg-white rounded-lg shadow overflow-hidden">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-3 text-left text-sm font-semibold text-gray-700">Item</th>
              <th className="p-3 text-left text-sm font-semibold text-gray-700">Price</th>
              <th className="p-3 text-left text-sm font-semibold text-gray-700">
                Available
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b last:border-b-0">
                <td className="p-3 text-sm text-gray-800">{item.name}</td>
                <td className="p-3 text-sm text-gray-800">€{item.price.toFixed(2)}</td>
                <td className="p-3">
                  <button
                    onClick={() => toggleAvailability(item.id, item.available)}
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      item.available
                        ? 'bg-green-500 hover:bg-green-600'
                        : 'bg-gray-400 hover:bg-gray-500'
                    } text-white transition-colors`}
                  >
                    {item.available ? 'Yes' : 'No'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}


// app/admin/menu/page.tsx

// 'use client'

// import { useState, useEffect } from 'react'
// import { supabase } from '@/lib/supabase'

// export default function AdminMenu() {
//   const [items, setItems] = useState([])
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     fetchMenu()
//   }, [])

//   async function fetchMenu() {
//     const { data } = await supabase
//       .from('menu_items')
//       .select('*')
//       .eq('cafe_id', process.env.DEMO_CAFE_ID)
//     setItems(data || [])
//     setLoading(false)
//   }

//   async function toggleAvailability(id: string, current: boolean) {
//     await supabase
//       .from('menu_items')
//       .update({ available: !current })
//       .eq('id', id)
//     fetchMenu()
//   }

//   if (loading) return <p>Loading...</p>

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4">Menu Management</h1>
//       <table className="w-full bg-white rounded-lg shadow">
//         <thead>
//           <tr className="border-b">
//             <th className="p-3 text-left">Item</th>
//             <th className="p-3 text-left">Price</th>
//             <th className="p-3 text-left">Available</th>
//           </tr>
//         </thead>
//         <tbody>
//           {items.map(item => (
//             <tr key={item.id} className="border-b">
//               <td className="p-3">{item.name}</td>
//               <td className="p-3">€{item.price}</td>
//               <td className="p-3">
//                 <button
//                   onClick={() => toggleAvailability(item.id, item.available)}
//                   className={`px-3 py-1 rounded ${
//                     item.available ? 'bg-green-500' : 'bg-gray-400'
//                   } text-white`}
//                 >
//                   {item.available ? 'Yes' : 'No'}
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )
// }