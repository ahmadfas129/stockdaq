import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MarketTicker from '@/components/MarketTicker'
import IndicesOverview from '@/components/IndicesOverview'
import NewsPreview from '@/components/NewsPreview'
import AnalyticsFeatures from '@/components/AnalyticsFeatures'
import CTASection from '@/components/CTASection'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative institutional-gradient overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6">
              Professional Financial Market Intelligence
            </h1>
            <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Advanced analytics platform for institutional investors and financial professionals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup" className="btn-accent text-lg px-8 py-3">
                Start Free Trial
              </Link>
              <Link href="/pricing" className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-medium py-3 px-8 rounded-lg transition-all duration-200">
                View Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Market Ticker */}
      <MarketTicker />

      {/* Indices Overview */}
      <IndicesOverview />

      {/* Analytics Features */}
      <AnalyticsFeatures />

      {/* News Preview */}
      <NewsPreview />

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </div>
  )
}