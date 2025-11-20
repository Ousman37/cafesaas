// components/pricing/pricing-section.tsx
import Link from "next/link";

export function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "€49",
      period: "/month",
      description: "Perfect for small cafés getting started",
      color: {
        bg: "bg-amber-50",
        border: "border-amber-200",
        button: "bg-amber-600 hover:bg-amber-700",
        text: "text-amber-700",
        accent: "text-amber-600"
      },
      features: [
        "QR Code Ordering System",
        "Digital Loyalty Program", 
        "Basic Analytics Dashboard",
        "Unlimited Monthly Orders",
        "Email & Chat Support",
        "Stripe Payment Processing"
      ],
      cta: "Start Free Trial",
      ctaLink: "/admin/register",
      popular: false
    },
    {
      name: "Pro",
      price: "€99",
      period: "/month", 
      description: "Best for growing cafés with multiple staff",
      color: {
        bg: "bg-gradient-to-br from-amber-800 to-amber-900",
        border: "border-amber-600",
        button: "bg-amber-500 hover:bg-amber-400 text-amber-900",
        text: "text-amber-100",
        accent: "text-amber-300"
      },
      popular: true,
      features: [
        "Everything in Starter",
        "Advanced Waste Tracking",
        "Staff Accounts (3 users)",
        "SMS Order Notifications", 
        "Priority Phone Support",
        "Custom Branding",
        "Advanced Analytics"
      ],
      cta: "Start Free Trial",
      ctaLink: "/admin/register"
    },
    {
      name: "Enterprise",
      price: "€199",
      period: "/month",
      description: "For multi-location café chains",
      color: {
        bg: "bg-amber-50",
        border: "border-amber-200",
        button: "bg-amber-800 hover:bg-amber-900",
        text: "text-amber-700",
        accent: "text-amber-600"
      },
      features: [
        "Everything in Pro",
        "Unlimited Staff Accounts",
        "Custom API Integrations",
        "Multi-location Management",
        "Dedicated Account Manager",
        "White-label Solutions",
        "Onboarding Training"
      ],
      cta: "Contact Sales",
      ctaLink: "mailto:support@cafeos.com",
      popular: false
    }
  ]

  return (
    <section id="pricing" className="py-20 px-4 bg-gradient-to-b from-white to-amber-50/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-amber-600 max-w-2xl mx-auto">
            Start free for 14 days. No credit card required. Cancel anytime.
          </p>
        </div>
        
        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => (
            <div 
              key={plan.name}
              className={`relative rounded-2xl border-2 ${plan.color.border} ${plan.color.bg} p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                plan.popular ? 'shadow-2xl scale-105' : 'shadow-lg'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-semibold px-6 py-2 rounded-full shadow-lg">
                    ⭐ MOST POPULAR
                  </span>
                </div>
              )}
              
              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className={`text-2xl font-bold mb-2 ${plan.color.text}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.color.accent} mb-4`}>
                  {plan.description}
                </p>
                
                {/* Price */}
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className={`text-5xl font-bold ${plan.color.text}`}>
                    {plan.price}
                  </span>
                  <span className={`text-lg ${plan.color.accent}`}>
                    {plan.period}
                  </span>
                </div>
                
                {/* Annual Savings */}
                {plan.name !== "Enterprise" && (
                  <p className={`text-sm ${plan.color.accent}`}>
                    Save €100+ annually
                  </p>
                )}
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <svg 
                      className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        plan.popular ? 'text-amber-300' : 'text-amber-500'
                      }`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M5 13l4 4L19 7" 
                      />
                    </svg>
                    <span className={`text-sm ${plan.color.text}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link
                href={plan.ctaLink}
                className={`block w-full text-center ${plan.color.button} text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:translate-y-[-2px]`}
              >
                {plan.cta}
              </Link>

              {/* Free Trial Note */}
              {plan.cta === "Start Free Trial" && (
                <p className={`text-center mt-4 text-xs ${plan.color.accent}`}>
                  14-day free trial • No credit card
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h4 className="font-semibold text-amber-800 mb-2">Secure & Reliable</h4>
              <p className="text-amber-600 text-sm">Bank-level security with 99.9% uptime</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h4 className="font-semibold text-amber-800 mb-2">Easy Setup</h4>
              <p className="text-amber-600 text-sm">Get started in under 10 minutes</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-semibold text-amber-800 mb-2">Cancel Anytime</h4>
              <p className="text-amber-600 text-sm">No long-term contracts required</p>
            </div>
          </div>

          {/* Payment Processing Note */}
          <div className="mt-12 p-6 bg-amber-100 rounded-2xl max-w-2xl mx-auto">
            <p className="text-amber-700 text-center">
              <strong>All plans include:</strong> Stripe payment processing (2.9% + €0.25 per transaction), 
              real-time analytics, and mobile-responsive design.
            </p>
          </div>

          {/* FAQ Link */}
          <div className="mt-8">
            <Link 
              href="#faq" 
              className="text-amber-600 hover:text-amber-700 font-semibold inline-flex items-center gap-2 transition-colors"
            >
              Have questions? Check our FAQ
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}