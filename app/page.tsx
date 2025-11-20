// cafesaas/app/page.tsx
import { HeroSection } from '@/components/hero/hero-section'
import { FeaturesSection } from '@/components/features/features-section'
import { HowItWorksSection } from '@/components/how-it-works/how-it-works-section'
import { PricingSection } from '@/components/pricing/pricing-section'
import { SocialProofSection } from '@/components/social-proof/social-proof-section'
import { FinalCTASection } from '@/components/final-cta/final-cta-section'


export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <PricingSection />
      <SocialProofSection />
      <FinalCTASection />
     
    </main>
  )
}