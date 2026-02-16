import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">API Documentation</h1>
        <div className="bg-gray-900 text-gray-100 rounded-lg shadow-institutional overflow-hidden">
          <div className="p-8 border-b border-gray-800">
            <h2 className="text-2xl font-bold text-white mb-4">StockDAQ Market Data API</h2>
            <p className="text-gray-400">Version 1.0.0</p>
          </div>
          <div className="p-8">
            <h3 className="text-xl font-bold text-white mb-4">Authentication</h3>
            <p className="text-gray-300 mb-4">
              All API requests must be authenticated using an API key provided in the `Authorization` header.
            </p>
            <div className="bg-black p-4 rounded mb-8 font-mono text-sm">
              <span className="text-purple-400">Authorization:</span> Bearer YOUR_API_KEY
            </div>

            <h3 className="text-xl font-bold text-white mb-4">Endpoints</h3>
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <span className="px-2 py-1 bg-green-900 text-green-300 text-xs font-bold rounded uppercase">GET</span>
                  <code className="text-gray-200">/v1/market/quote/{'{symbol}'}</code>
                </div>
                <p className="text-gray-400 text-sm">Get real-time quote for a specific symbol.</p>
              </div>
              
              <div>
                <div className="flex items-center space-x-3 mb-2">
                   <span className="px-2 py-1 bg-green-900 text-green-300 text-xs font-bold rounded uppercase">GET</span>
                   <code className="text-gray-200">/v1/market/indices</code>
                </div>
                <p className="text-gray-400 text-sm">Get overview of major market indices.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}