// app/admin/qr-codes/page.tsx

import { Metadata } from 'next'
import QRGenerator from '../../components/qr-code-gen/QRGenerator'

export const metadata: Metadata = {
  title: 'QR Codes - CafeOS Admin',
  description: 'Generate QR codes for your café',
}

export default function QRCodesPage() {
  // In production, fetch from your database
  const cafeSlug = 'demo-cafe-lavapies'
  const tableCount = 8

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-primary">QR Codes</h1>
          <p className="text-gray-600 mt-1">Generate and download QR codes for tables and pickup</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* General QR Code */}
        <section className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold text-primary mb-4">📱 General QR Code</h2>
          <p className="text-gray-600 mb-6">For pickup counter, window, or shared spaces</p>
          <div className="flex justify-center">
            <QRGenerator cafeSlug={cafeSlug} size={300} />
          </div>
        </section>

        {/* Table QR Codes */}
        <section className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold text-primary mb-4">🪑 Table QR Codes</h2>
          <p className="text-gray-600 mb-6">Individual QR codes for each table</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: tableCount }, (_, i) => (
              <div key={i} className="text-center">
                <QRGenerator 
                  cafeSlug={cafeSlug} 
                  tableNumber={i + 1} 
                  size={200} 
                />
              </div>
            ))}
          </div>
        </section>

        {/* Printing Guide */}
        <section className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-bold text-blue-900 mb-3">💡 Printing & Placement Tips</h3>
          <ul className="text-blue-800 text-sm space-y-2">
            <li>• Print on cardstock or laminate for durability</li>
            <li>• Minimum size: 10×10 cm for reliable scanning</li>
            <li>• Place at eye level when seated</li>
            <li>• Add call-to-action: "📱 Scan to Order"</li>
            <li>• Test scan with your phone before printing bulk</li>
          </ul>
        </section>
      </div>
    </div>
  )
}