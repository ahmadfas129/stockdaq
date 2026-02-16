'use client'

import Link from 'next/link'
import { ClockIcon, ExternalLinkIcon } from 'lucide-react'

const newsArticles = [
  {
    id: 1,
    title: 'Federal Reserve Signals Pause in Interest Rate Hikes',
    excerpt: 'Central bank officials indicate a potential pause in monetary tightening as inflation shows signs of moderation.',
    timestamp: '2 hours ago',
    category: 'Federal Reserve',
    readTime: '3 min read'
  },
  {
    id: 2,
    title: 'Tech Giants Post Strong Q4 Earnings Despite Economic Headwinds',
    excerpt: 'Major technology companies exceed analyst expectations with robust revenue growth and optimistic forward guidance.',
    timestamp: '4 hours ago',
    category: 'Earnings',
    readTime: '5 min read'
  },
  {
    id: 3,
    title: 'Global Markets Rally on Improved Trade Relations',
    excerpt: 'International equity markets surge following positive developments in trade negotiations between major economies.',
    timestamp: '6 hours ago',
    category: 'Global Markets',
    readTime: '4 min read'
  },
  {
    id: 4,
    title: 'ESG Investing Reaches New Milestone with $50T in Assets',
    excerpt: 'Sustainable investing continues its rapid growth trajectory as institutional investors prioritize environmental criteria.',
    timestamp: '8 hours ago',
    category: 'ESG',
    readTime: '6 min read'
  }
]

export default function NewsPreview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Market News & Analysis</h2>
            <p className="text-lg text-gray-600">
              Stay informed with real-time financial news and professional market insights
            </p>
          </div>
          <Link
            href="/news"
            className="flex items-center space-x-2 text-primary hover:text-primary-600 font-medium transition-colors duration-200"
          >
            <span>View All News</span>
            <ExternalLinkIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {newsArticles.map((article, index) => (
            <article
              key={article.id}
              className={`market-card p-6 hover:scale-[1.02] ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {article.category}
                </span>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <ClockIcon className="h-4 w-4" />
                    <span>{article.timestamp}</span>
                  </div>
                  <span>{article.readTime}</span>
                </div>
              </div>

              <h3 className={`font-bold text-gray-900 mb-3 leading-tight ${
                index === 0 ? 'text-2xl' : 'text-lg'
              }`}>
                <Link
                  href={`/news/${article.id}`}
                  className="hover:text-primary transition-colors duration-200"
                >
                  {article.title}
                </Link>
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {article.excerpt}
              </p>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <Link
                  href={`/news/${article.id}`}
                  className="inline-flex items-center space-x-2 text-primary hover:text-primary-600 font-medium transition-colors duration-200"
                >
                  <span>Read More</span>
                  <ExternalLinkIcon className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Market Alerts */}
        <div className="mt-12 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 border border-primary/10">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Never Miss Market-Moving News
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              Get instant alerts on breaking news that impacts your portfolio
            </p>
            <Link
              href="/signup"
              className="btn-primary text-lg px-8 py-3"
            >
              Enable Real-Time Alerts
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}