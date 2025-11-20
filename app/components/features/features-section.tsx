// components/features/features-section.tsx
'use client'

// REMOVE THIS LINE - it's causing the error
// import { useTranslation } from '@/hooks/use-translation';

export function FeaturesSection() {
  // REMOVE THIS LINE - it's causing the error
  // const { t } = useTranslation();

  const features = [
    {
      icon: "📱",
      title: "QR Code Ordering",
      description: "Customers scan, order, and pay in 30 seconds. No app download. No waiting for the waiter.",
      benefits: ["Reduce order errors by 90%", "Increase table turnover by 25%", "Works on any smartphone"],
      stats: "30s avg. order time",
      color: "amber"
    },
    {
      icon: "🎁", 
      title: "Digital Loyalty",
      description: "Automatic \"buy 10, get 1 free\" tracking via phone number. No plastic cards. No stamping.",
      benefits: ["40% higher retention rate", "SMS notifications for rewards", "Customer lifetime value tracking"],
      stats: "40% retention boost",
      color: "emerald"
    },
    {
      icon: "📊",
      title: "Waste Tracking",
      description: "Log unsold items daily. Get AI-powered prep suggestions. Save €200–400/month.",
      benefits: ["Reduce waste by 18–25%", "Optimize daily prep quantities", "Track cost of waste automatically"], 
      stats: "€300/mo avg. savings",
      color: "blue"
    }
  ]

  const colorClasses = {
    amber: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      iconBg: "bg-amber-100",
      iconText: "text-amber-600",
      title: "text-amber-800",
      stat: "bg-amber-100 text-amber-700",
      benefitIcon: "text-amber-500"
    },
    emerald: {
      bg: "bg-emerald-50", 
      border: "border-emerald-200",
      iconBg: "bg-emerald-100",
      iconText: "text-emerald-600", 
      title: "text-emerald-800",
      stat: "bg-emerald-100 text-emerald-700",
      benefitIcon: "text-emerald-500"
    },
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200", 
      iconBg: "bg-blue-100",
      iconText: "text-blue-600",
      title: "text-blue-800",
      stat: "bg-blue-100 text-blue-700",
      benefitIcon: "text-blue-500"
    }
  }

  return (
    <section id="features" className="py-20 px-4 bg-gradient-to-b from-amber-25 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
            Everything Your Café Needs
          </h2>
          <p className="text-xl text-amber-600 max-w-2xl mx-auto">
            Streamline operations, boost revenue, and create exceptional customer experiences
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const colors = colorClasses[feature.color as keyof typeof colorClasses]
            
            return (
              <div 
                key={index} 
                className={`group relative ${colors.bg} ${colors.border} p-8 rounded-2xl border-2 hover:border-amber-300 transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg`}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity">
                  <div className="w-full h-full bg-gradient-to-br from-amber-200 to-transparent rounded-2xl"></div>
                </div>
                
                {/* Icon */}
                <div className={`relative z-10 ${colors.iconBg} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                
                {/* Stats Badge */}
                <div className={`relative z-10 ${colors.stat} text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4`}>
                  {feature.stats}
                </div>
                
                {/* Title */}
                <h3 className={`relative z-10 text-2xl font-bold mb-4 ${colors.title}`}>
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="relative z-10 text-gray-600 mb-6 leading-relaxed text-lg">
                  {feature.description}
                </p>
                
                {/* Benefits List */}
                <ul className="relative z-10 space-y-3">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg 
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${colors.benefitIcon}`} 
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
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-amber-300 transition-colors duration-300 pointer-events-none"></div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-amber-200 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-amber-800 mb-4">
              Ready to Transform Your Café?
            </h3>
            <p className="text-amber-600 mb-6 text-lg">
              Join 500+ cafés using CafeOS to save time, reduce costs, and grow their business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/admin/register" 
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors shadow-lg hover:shadow-xl"
              >
                Start Free Trial
              </a>
              <a 
                href="/menu/demo" 
                className="border-2 border-amber-600 text-amber-600 hover:bg-amber-50 px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
              >
                View Live Demo
              </a>
            </div>
            <p className="text-amber-500 text-sm mt-4">
              No credit card required • 14-day free trial • Setup in 10 minutes
            </p>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-amber-600 text-sm uppercase tracking-wider font-semibold mb-8">
            Trusted by cafés across Europe
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {/* Example cafe logos - replace with actual logos */}
            <div className="text-amber-700 font-bold text-lg">La Colombe</div>
            <div className="text-amber-700 font-bold text-lg">Brew & Co</div>
            <div className="text-amber-700 font-bold text-lg">Urban Grind</div>
            <div className="text-amber-700 font-bold text-lg">Daily Roast</div>
            <div className="text-amber-700 font-bold text-lg">Artisan Café</div>
          </div>
        </div>
      </div>
    </section>
  )
}