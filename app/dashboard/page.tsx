import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Link from 'next/link'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back, {session.user?.name || 'User'}</p>
          </div>
          <div className="space-x-4">
            <Link href="/markets" className="btn-secondary">
              View Markets
            </Link>
            <button className="btn-primary">
              Portfolio
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Account Summary Card */}
          <div className="bg-white p-6 rounded-lg shadow-institutional border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Account Summary</h2>
             <div className="space-y-4">
                <div className="flex justify-between items-center bg-gray-50 p-3 rounded-md">
                  <span className="text-gray-500 text-sm">Plan</span>
                  <span className="font-medium text-primary bg-primary-50 px-2 py-0.5 rounded-full text-xs uppercase tracking-wide">
                    {session.user?.email === 'admin@stockdaq.com' ? 'Admin' : 'Basic Investor'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Subscription Status</span>
                  <span className="text-green-600 font-medium">Active</span>
                </div>
                <div className="pt-4 border-t border-gray-100">
                   <Link href="/pricing" className="text-primary hover:underline text-sm font-medium">Upgrade Plan →</Link>
                </div>
             </div>
          </div>

          {/* Watchlist Card */}
          <div className="bg-white p-6 rounded-lg shadow-institutional border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Watchlist</h2>
            <div className="space-y-3">
              {['AAPL', 'MSFT', 'GOOGL', 'AMZN'].map((symbol) => (
                <div key={symbol} className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0 hover:bg-gray-50 p-2 rounded transition-colors cursor-pointer">
                  <span className="font-medium text-gray-900">{symbol}</span>
                  <div className="text-right">
                    <span className="block text-gray-900">$185.40</span>
                    <span className="text-xs text-green-600 font-medium">+1.24%</span>
                  </div>
                </div>
              ))}
              <div className="pt-2 text-center">
                 <button className="text-sm text-gray-500 hover:text-primary transition-colors">Add Scrip +</button>
              </div>
            </div>
          </div>

          {/* Recent Activity / News Card */}
          <div className="bg-white p-6 rounded-lg shadow-institutional border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Alerts</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 mt-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                <div>
                   <p className="text-sm text-gray-800 font-medium">AAPL Price Target Reached</p>
                   <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 mt-2 bg-yellow-500 rounded-full flex-shrink-0"></div>
                <div>
                   <p className="text-sm text-gray-800 font-medium">Market Volatility Alert</p>
                   <p className="text-xs text-gray-500">5 hours ago</p>
                </div>
              </div>
               <div className="flex items-start space-x-3">
                <div className="w-2 h-2 mt-2 bg-green-500 rounded-full flex-shrink-0"></div>
                <div>
                   <p className="text-sm text-gray-800 font-medium">New Research Report Available</p>
                   <p className="text-xs text-gray-500">1 day ago</p>
                </div>
              </div>
            </div>
             <div className="mt-4 pt-4 border-t border-gray-100 text-center">
                <Link href="/news" className="text-primary hover:underline text-sm font-medium">View All Notifications</Link>
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}