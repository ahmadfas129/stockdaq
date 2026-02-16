import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Link from 'next/link'

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  if (session.user.role !== 'ADMIN') {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600">Platform Management System</p>
          </div>
          <div className="space-x-4">
             <button className="btn-secondary">Export Data</button>
             <button className="btn-primary">Add New User</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Stats Cards */}
          {['Total Users', 'Active Subscriptions', 'Revenue (YTD)', 'System Health'].map((title, i) => (
             <div key={title} className="bg-white p-6 rounded-lg shadow-institutional border border-gray-200">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">
                   {i === 0 ? '1,248' : i === 1 ? '856' : i === 2 ? '$482.5K' : '99.9%'}
                </p>
                <div className="mt-2 text-sm text-green-600 font-medium flex items-center">
                   <span>↑ {Math.floor(Math.random() * 10) + 1}%</span>
                   <span className="text-gray-400 ml-2">from last month</span>
                </div>
             </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-institutional border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Recent User Registrations</h2>
             <button className="text-primary text-sm font-medium hover:underline">View All Users</button>
          </div>
          <table className="w-full text-left text-sm text-gray-700">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-3 font-medium text-gray-500">Name</th>
                <th className="px-6 py-3 font-medium text-gray-500">Email</th>
                <th className="px-6 py-3 font-medium text-gray-500">Role</th>
                <th className="px-6 py-3 font-medium text-gray-500">Status</th>
                <th className="px-6 py-3 font-medium text-gray-500">Joined</th>
                <th className="px-6 py-3 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">User {i}</td>
                  <td className="px-6 py-4 text-gray-500">user{i}@example.com</td>
                  <td className="px-6 py-4 text-gray-500">User</td>
                  <td className="px-6 py-4">
                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Active
                     </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">Oct {10 + i}, 2023</td>
                   <td className="px-6 py-4 text-gray-500">
                      <button className="text-primary hover:text-primary-700 font-medium">Edit</button>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Footer />
    </div>
  )
}