import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <div className="bg-white rounded-lg shadow-institutional p-8 border border-gray-200">
           <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
           <p className="text-gray-600 mb-4">
              By accessing or using the StockDAQ platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, you may not use our services.
           </p>

           <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Use of Services</h2>
           <p className="text-gray-600 mb-4">
              You agree to use our services only for lawful purposes and in accordance with these Terms. You are responsible for maintaining the confidentiality of your account credentials.
           </p>

           <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Intellectual Property</h2>
           <p className="text-gray-600 mb-4">
              The content, features, and functionality of StockDAQ are owned by us and are protected by international copyright, trademark, and other intellectual property laws.
           </p>
           {/* Add more sections */}
        </div>
      </div>
      <Footer />
    </div>
  )
}