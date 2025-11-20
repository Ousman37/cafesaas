// cafesaas/app/admin/waste/page.tsx
// app/admin/waste/page.tsx

import { Metadata } from 'next'
import WasteTracker from '../../components/waste-tracker/WasteTracker'

export const metadata: Metadata = {
  title: 'Waste Tracker - CafeOS Admin',
  description: 'Track and optimize food waste',
}

const DEMO_CAFE_ID = process.env.DEMO_CAFE_ID || 'demo-cafe-123'

export default function WastePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-primary">Waste Tracker</h1>
          <p className="text-gray-600 mt-1">Log waste and track trends to reduce costs</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <WasteTracker cafeId={DEMO_CAFE_ID} />
      </div>
    </div>
  )
}