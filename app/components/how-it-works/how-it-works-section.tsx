// cafesaas/components/how-it-works/how-it-works-section.tsx
import Link from "next/link";

export function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      title: "Sign Up in 2 Minutes",
      description: "Enter your café name, menu items, and connect Stripe. We generate your QR codes instantly."
    },
    {
      number: 2,
      title: "Print & Place QR Codes",
      description: "Stick QR codes on tables or pickup counter. Customers scan and order immediately."
    },
    {
      number: 3,
      title: "Watch Orders Roll In",
      description: "Orders appear on your dashboard in real-time. Customers pay directly—no cash handling."
    }
  ]

  return (
    <section className="bg-amber-50 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-amber-800">
          Get Started in 3 Steps
        </h2>
        
        <div className="space-y-8">
          {steps.map((step) => (
            <div key={step.number} className="flex items-start gap-6">
              <div className="bg-amber-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                {step.number}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 text-amber-800">{step.title}</h3>
                <p className="text-gray-700 text-lg leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <Link
            href="/admin"
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            Get Started Now →
          </Link>
        </div>
      </div>
    </section>
  )
}