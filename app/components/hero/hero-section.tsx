// components/hero/hero-section.tsx
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-amber-900 to-amber-700 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-white">
          The Smart Café Platform
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-amber-100">
          QR ordering, digital loyalty, and waste tracking—all in one.
          Built for café owners by café owners.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/menu/demo"
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            Try Demo Menu →
          </Link>
          <Link
            href="/admin"
            className="bg-white text-amber-800 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-50 transition-colors shadow-lg hover:shadow-xl border border-amber-200"
          >
            Admin Dashboard
          </Link>
        </div>
        <p className="mt-4 text-sm text-amber-200">
          No credit card required • Get started in 5 minutes
        </p>
      </div>
    </section>
  )
}