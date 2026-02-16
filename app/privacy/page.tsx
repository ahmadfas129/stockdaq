import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <div className="bg-white rounded-lg shadow-institutional p-8 border border-gray-200">
          <p className="text-gray-600 mb-4">
            Your privacy is important to StockDAQ. This Privacy Policy explains how we collect, use, and share your personal information.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
          <p className="text-gray-600 mb-4">
            We collect information you provide directly to us, such as your name, email address, and payment information when you register for an account.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-600 mb-4">
            We use your information to provide and improve our services, communicate with you, and comply with legal obligations.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Data Security</h2>
          <p className="text-gray-600 mb-4">
            We implement reasonable security measures to protect your personal information from unauthorized access and disclosure.
          </p>
          {/* Add more sections as per actual policy */}
        </div>
      </div>
      <Footer />
    </div>
  )
}