import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-amber-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center border border-amber-200">
        <h1 className="text-4xl font-bold text-amber-800 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-amber-900 mb-4">Café Not Found</h2>
        <p className="text-amber-700 mb-6">
          This café either doesn't exist or the QR code is outdated.
        </p>
        
        <div className="space-y-3">
          <Link
            href="/menu/demo"
            className="block w-full bg-amber-600 text-white py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors shadow-md hover:shadow-lg"
          >
            Try Our Demo Café →
          </Link>
          
          <Link
            href="/"
            className="block w-full border border-amber-600 text-amber-700 py-3 rounded-lg font-medium hover:bg-amber-600 hover:text-white transition-colors"
          >
            Back to Homepage
          </Link>
        </div>

        <div className="mt-6 pt-6 border-t border-amber-200">
          <p className="text-sm text-amber-600">
            Are you a café owner? 
            <Link href="/admin" className="ml-1 text-amber-700 hover:underline font-medium">
              Get started here →
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}