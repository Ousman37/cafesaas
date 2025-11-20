// app/[cafeId]/not-found.tsx
import Link from 'next/link'

export default function CafeNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Café Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md">
          This café either doesn't exist or the QR code is outdated.
        </p>
        
        <div className="space-y-4">
          <Link
            href="/demo"
            className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
          >
            Try Our Demo Café →
          </Link>
          
          <div className="text-sm text-gray-500">
            <Link href="/" className="text-indigo-600 hover:text-indigo-700">
              Back to Homepage
            </Link>
          </div>
        </div>

        <div className="mt-12 p-4 bg-gray-100 rounded-md max-w-md mx-auto">
          <p className="text-sm text-gray-700">
            <strong>Are you a café owner?</strong>
          </p>
          <Link
            href="/admin/register"
            className="mt-2 inline-block text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Get started here →
          </Link>
        </div>
      </div>
    </div>
  )
}