import Header from '@/components/header'
import Footer from '@/components/footer'
import HeroSection from '@/components/hero-section'
import ServicesPreview from '@/components/services-preview'
import AboutPreview from '@/components/about-preview'
import CTASection from '@/components/cta-section'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutPreview />
      <ServicesPreview />
      <CTASection />
      <Footer />
    </main>
  )
}
