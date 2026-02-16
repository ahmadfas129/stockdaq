import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-8">System Status</h1>
        <div className="bg-white rounded-lg shadow-institutional border border-gray-200">
          <div className="p-8 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-2xl font-semibold">All Systems Operational</h2>
            <span className="flex items-center space-x-2 text-green-600 font-medium">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
              <span>Updated: Just now</span>
            </span>
          </div>
          <div className="p-8 space-y-6">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-700">StockDAQ API</span>
              <span className="text-green-600 font-medium">Operational</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-700">Market Data Feed</span>
              <span className="text-green-600 font-medium">Operational</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-700">Web Dashboard</span>
              <span className="text-green-600 font-medium">Operational</span>
            </div>
            <div className="flex justify-between items-center">
               <span className="font-medium text-gray-700">Authentication Services</span>
               <span className="text-green-600 font-medium">Operational</span>
            </div>
            <div className="flex justify-between items-center">
               <span className="font-medium text-gray-700">Order Execution</span>
               <span className="text-green-600 font-medium">Operational</span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}