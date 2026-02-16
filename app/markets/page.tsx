import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MarketTicker from '@/components/MarketTicker'

export default function MarketsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Global Markets</h1>
          <p className="text-xl text-gray-600">Real-time data from major exchanges worldwide</p>
        </div>
      </div>

      <MarketTicker />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-institutional border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Market Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Placeholder for market cards */}
            {['US Markets', 'European Markets', 'Asian Markets', 'Commodities', 'Currencies', 'Crypto'].map((market) => (
              <div key={market} className="p-6 border border-gray-100 rounded-lg hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-primary mb-2">{market}</h3>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Status</span>
                  <span className="text-green-600 font-medium">Open</span>
                </div>
                <div className="mt-4 h-24 bg-gray-50 rounded flex items-center justify-center text-gray-400">
                  Chart Placeholder
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}