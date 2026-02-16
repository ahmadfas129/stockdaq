'use client'

import Link from 'next/link'
import { CheckIcon } from 'lucide-react'

const benefits = [
  'Real-time market data and analytics',
  'Institutional-grade research tools',
  'Professional portfolio management',
  'Advanced risk assessment features',
  'Multi-language support',
  '24/7 customer support'
]

export default function CTASection() {
  return (
    <section className="py-20 institutional-gradient relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Investment Strategy?
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Join thousands of professional investors who trust StockDAQ for their market analysis and portfolio management needs.
            </p>

            {/* Benefits List */}
            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                    <CheckIcon className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-gray-200">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/signup"
                className="btn-accent text-lg px-8 py-3 flex-shrink-0"
              >
                Start Free Trial
              </Link>
              <Link 
                href="/pricing"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-medium py-3 px-8 rounded-lg transition-all duration-200 text-center"
              >
                View Pricing Plans
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 pt-8 border-t border-white/20">
              <div className="flex items-center space-x-8 text-gray-300">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">10,000+</div>
                  <div className="text-sm">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">$500B+</div>
                  <div className="text-sm">Assets Tracked</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">99.9%</div>
                  <div className="text-sm">Uptime</div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            {/* Dashboard Preview */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/20">
                  <div className="text-white font-semibold">Portfolio Overview</div>
                  <div className="text-accent font-bold">+12.8%</div>
                </div>

                {/* Chart Placeholder */}
                <div className="h-32 bg-white/5 rounded-lg flex items-center justify-center">
                  <div className="text-white/60 text-sm">Interactive Charts & Analytics</div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-white/60 text-sm">Total Value</div>
                    <div className="text-white font-bold text-lg">$1,247,890</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-white/60 text-sm">Day Change</div>
                    <div className="text-green-400 font-bold text-lg">+$15,230</div>
                  </div>
                </div>

                {/* Holdings Preview */}
                <div className="space-y-2">
                  {['AAPL', 'MSFT', 'GOOGL'].map((stock, index) => (
                    <div key={stock} className="flex items-center justify-between text-sm">
                      <span className="text-white">{stock}</span>
                      <span className={index % 2 === 0 ? 'text-green-400' : 'text-red-400'}>
                        {index % 2 === 0 ? '+' : '-'}2.{index + 1}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}