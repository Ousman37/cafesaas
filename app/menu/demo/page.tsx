import { Metadata } from 'next'
import Menu from '@/components/menu/Menu'

export const metadata: Metadata = {
  title: 'Demo Menu - CafeOS',
  description: 'Try our QR ordering system',
}

// Hard-coded demo data - works without database
const DEMO_CAFÉ_ID = 'demo-cafe-123'
const DEMO_CAFÉ_NAME = 'Demo Café Lavapiés'

const DEMO_MENU_ITEMS = [
  {
    id: 'demo-1',
    name: 'Café con Leche',
    description: 'Smooth espresso with steamed milk',
    price: 2.80,
    category: 'coffee',
  },
  {
    id: 'demo-2',
    name: 'Vegan Brownie',
    description: 'Chef\'s signature recipe - rich & fudgy',
    price: 4.50,
    category: 'pastry',
  },
  {
    id: 'demo-3',
    name: 'Avocado Toast',
    description: 'Sourdough, avocado, chili flakes, lime',
    price: 6.50,
    category: 'sandwich',
  },
  {
    id: 'demo-4',
    name: 'Flat White',
    description: 'Double shot with microfoam',
    price: 3.50,
    category: 'coffee',
  },
  {
    id: 'demo-5',
    name: 'Quinoa Salad',
    description: 'Vegan, gluten-free, tahini dressing',
    price: 7.50,
    category: 'salad',
  },
]

export default function DemoMenuPage() {
  return (
    <main className="min-h-screen bg-amber-50">
      <header className="bg-amber-800 text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-white">{DEMO_CAFÉ_NAME}</h1>
          <span className="text-sm bg-amber-400 text-amber-900 px-2 py-1 rounded font-medium">
            DEMO MODE
          </span>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 pb-20">
        <Menu 
          cafeId={DEMO_CAFÉ_ID}
          initialMenuItems={DEMO_MENU_ITEMS}
          cafeName={DEMO_CAFÉ_NAME}
        />
      </div>
    </main>
  )
}