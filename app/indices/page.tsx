import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import IndicesOverview from '@/components/IndicesOverview'

export default function IndicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Stock Market Indices</h1>
          <p className="text-xl text-gray-600">Track major market indices performance</p>
        </div>
      </div>

      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <IndicesOverview />
          
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Detailed Index Analysis</h2>
            
            <div className="bg-white rounded-lg shadow-institutional border border-gray-200 overflow-hidden">
              <table className="w-full text-left text-sm text-gray-700">
                <thead className="bg-gray-50 text-gray-900 font-semibold border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4">Index</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Change</th>
                    <th className="px-6 py-4">% Change</th>
                    <th className="px-6 py-4">Volume</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-primary">S&P 500</td>
                    <td className="px-6 py-4">4,756.50</td>
                    <td className="px-6 py-4 text-green-600">+23.45</td>
                    <td className="px-6 py-4 text-green-600">0.49%</td>
                    <td className="px-6 py-4">1.2B</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-primary">NASDAQ Composite</td>
                    <td className="px-6 py-4">14,845.12</td>
                    <td className="px-6 py-4 text-red-600">-45.23</td>
                    <td className="px-6 py-4 text-red-600">-0.30%</td>
                    <td className="px-6 py-4">850M</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-primary">Dow Jones Industrial</td>
                    <td className="px-6 py-4">37,689.54</td>
                    <td className="px-6 py-4 text-green-600">+156.89</td>
                    <td className="px-6 py-4 text-green-600">0.42%</td>
                    <td className="px-6 py-4">2.3B</td>
                  </tr>
                  {/* Add more indices as needed */}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}