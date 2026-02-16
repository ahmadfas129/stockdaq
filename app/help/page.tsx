import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Help Center</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Getting Started",
              description: "Learn how to set up your account and dashboard."
            },
            {
              title: "Market Data",
              description: "Understanding data feeds, latency, and symbols."
            },
            {
              title: "Billing & Subscriptions",
              description: "Manage your plan, payment methods, and invoices."
            },
            {
              title: "Technical Support",
              description: "Troubleshooting common issues and platform requirements."
            },
            {
              title: "API Integration",
              description: "Guides for developers integrating with our API."
            },
            {
              title: "Security & Privacy",
              description: "How we protect your data and account security."
            }
          ].map((topic) => (
            <div key={topic.title} className="bg-white p-6 rounded-lg shadow-institutional border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer">
              <h3 className="text-lg font-semibold text-primary mb-2">{topic.title}</h3>
              <p className="text-gray-600">{topic.description}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}