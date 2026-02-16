import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsPreview from '@/components/NewsPreview'

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Financial News</h1>
          <p className="text-xl text-gray-600">Latest market analysis and economic news</p>
        </div>
      </div>

      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NewsPreview />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-institutional hover:shadow-lg transition-transform hover:-translate-y-1">
                <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                  <div className="h-48 bg-gradient-to-tr from-gray-200 to-gray-100 flex items-center justify-center text-gray-400">
                    <span className="font-semibold text-lg">Post #{i}</span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <span className="mr-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-medium">Research</span>
                    <span>March 15, 2024</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 leading-snug hover:text-primary transition-colors cursor-pointer">
                    Analyst Commentary: Tech Sector Rebound Expected in Q2
                  </h3>
                  <p className="text-gray-600 line-clamp-3">
                    Top market strategists weigh in on the potential for a technology sector recovery following recent adjustments. Key indicators suggest...
                  </p>
                  <a href="#" className="inline-block text-primary font-medium hover:underline">Read Full Article</a>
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