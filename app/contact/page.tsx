import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Contact Us</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="bg-white rounded-lg shadow-institutional p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input type="text" className="input-field" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" className="input-field" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea rows={4} className="input-field" placeholder="How can we help?"></textarea>
              </div>
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-institutional p-8 border border-gray-200 h-full flex flex-col justify-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Support Contact</h3>
              <p className="text-gray-600 mb-2">
                <span className="font-semibold block text-gray-900">Email:</span> 
                support@stockdaq.org
              </p>
              <p className="text-gray-600 mb-2">
                <span className="font-semibold block text-gray-900">Phone:</span>
                +1 (555) 123-4567
              </p>
              <p className="text-gray-600">
                <span className="font-semibold block text-gray-900">Address:</span>
                123 Market Street, Suite 400<br/>New York, NY 10005
              </p>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  )
}