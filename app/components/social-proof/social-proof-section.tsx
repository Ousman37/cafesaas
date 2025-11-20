// cafesaas/components/social-proof/social-proof-section.tsx
export function SocialProofSection() {
  const testimonials = [
    {
      quote: "Went from 15% waste to 8% in two months. This paid for itself in week one.",
      author: "María",
      cafe: "Café Central"
    },
    {
      quote: "Customers love the QR ordering. Our staff can focus on making great coffee.",
      author: "Carlos",
      cafe: "Lavapiés Coffee"
    },
    {
      quote: "Loyalty program increased our repeat customers by 40%. Game changer.",
      author: "Ana",
      cafe: "Brunch & Code"
    }
  ]

  return (
    <section className="py-16 px-4 bg-amber-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-amber-800">
          Loved by Café Owners
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <blockquote key={index} className="bg-white p-6 rounded-lg shadow border border-amber-100">
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                "{testimonial.quote}"
              </p>
              <footer className="font-semibold text-amber-700">
                — {testimonial.author}, {testimonial.cafe}
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Optional: Add trust indicators */}
        <div className="mt-12 flex justify-center items-center gap-8 text-amber-600">
          <div className="text-center">
            <div className="text-3xl font-bold">50+</div>
            <div className="text-sm">Happy Cafés</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">4.9/5</div>
            <div className="text-sm">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">40%</div>
            <div className="text-sm">Avg. Waste Reduction</div>
          </div>
        </div>
      </div>
    </section>
  )
}