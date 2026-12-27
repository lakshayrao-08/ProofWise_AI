import { CtaSection } from '../components/landing/CtaSection'
import { HeroSection } from '../components/landing/HeroSection'
import { HowItWorksAndFeaturesSection } from '../components/landing/HowItWorksAndFeaturesSection'
import { ProblemSection } from '../components/landing/ProblemSection'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'

export function LandingPage({ onOpenAuth, onEnterMerchant, onTrySampleClaim }) {
  const handleAuth = () => {
    if (onOpenAuth) onOpenAuth()
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onOpenAuth={handleAuth} />

      <main>
        <HeroSection onTrySampleClaim={onTrySampleClaim} />
        <ProblemSection />
        <HowItWorksAndFeaturesSection />
        <CtaSection onTrySampleClaim={onTrySampleClaim} onOpenAuth={handleAuth} />
      </main>

      <Footer
        onOpenAuth={handleAuth}
        onTrySampleClaim={onTrySampleClaim}
        onOpenMerchant={onEnterMerchant}
      />
    </div>
  )
}
