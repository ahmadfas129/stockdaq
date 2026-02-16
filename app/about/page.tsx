import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">About StockDAQ</h1>
        <div className="bg-white rounded-lg shadow-institutional p-8 border border-gray-200">
          <p className="text-lg text-gray-600 mb-6">
            StockDAQ is a leading financial market analytics platform designed for institutional investors, traders, and financial professionals. Our mission is to democratize access to high-quality market data and sophisticated analytical tools.
          </p>
          <p className="text-lg text-gray-600 mb-6">
            Founded in 2024, passing cutting-edge technology with deep financial expertise, we provide real-time insights that empower our users to make data-driven investment decisions.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  )
}