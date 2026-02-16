import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Careers at StockDAQ</h1>
        <div className="bg-white rounded-lg shadow-institutional p-8 border border-gray-200 text-center py-24">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Join Our Team</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            We are always looking for talented individuals passionate about finance and technology. Check back soon for open positions.
          </p>
          <a href="mailto:careers@stockdaq.org" className="btn-primary">
            Contact HR
          </a>
        </div>
      </div>
      <Footer />
    </div>
  )
}