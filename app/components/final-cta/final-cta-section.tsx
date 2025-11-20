// cafesaas/components/final-cta/final-cta-section.tsx
import Link from "next/link";

export function FinalCTASection() {
  const ctas = [
    {
      text: "Start Free 30-Day Trial",
      href: "/admin",
      bgColor: "amber-600",
      hoverBgColor: "amber-700",
      textColor: "white",
      border: false
    },
    {
      text: "Try Demo →",
      href: "/menu/demo",
      bgColor: "white",
      hoverBgColor: "amber-50",
      textColor: "amber-800",
      border: true
    }
  ]

  return (
    <section className="bg-gradient-to-br from-amber-900 to-amber-700 py-20 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-6 text-white">
          Ready to Transform Your Café?
        </h2>
        
        <p className="text-xl mb-8 text-amber-100">
          Join 50+ cafés saving time and money with CafeOS.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {ctas.map((cta, index) => (
            <Link
              key={index}
              href={cta.href}
              className={`bg-${cta.bgColor} hover:bg-${cta.hoverBgColor} text-${cta.textColor} px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg hover:shadow-xl ${
                cta.border ? `border border-amber-200` : ''
              }`}
            >
              {cta.text}
            </Link>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex justify-center items-center gap-8 text-amber-200">
          <div className="text-center">
            <div className="text-2xl font-bold">50+</div>
            <div className="text-sm">Cafés Transformed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">30 Days</div>
            <div className="text-sm">Free Trial</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">5 Min</div>
            <div className="text-sm">Setup Time</div>
          </div>
        </div>
      </div>
    </section>
  )
}