'use client'

import { BarChart3Icon, LineChartIcon, PieChartIcon, TrendingUpIcon } from 'lucide-react'

export default function AnalyticsFeatures() {
  const features = [
    {
      icon: LineChartIcon,
      title: 'Real-Time Market Data',
      description: 'Live market feeds with millisecond precision for professional trading',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: BarChart3Icon,
      title: 'Advanced Analytics',
      description: 'Comprehensive technical analysis with institutional-grade indicators',
      color: 'from-accent to-cyan-600'
    },
    {
      icon: PieChartIcon,
      title: 'Portfolio Management',
      description: 'Professional portfolio tracking and risk management tools',
      color: 'from-primary to-blue-700'
    },
    {
      icon: TrendingUpIcon,
      title: 'Research & Insights',
      description: 'In-depth market research and professional investment insights',
      color: 'from-green-500 to-green-600'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Institutional-Grade Analytics</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional-grade tools designed for institutional investors and financial professionals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-institutional hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative gradient line */}
                <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color} rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              </div>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="text-4xl font-bold text-primary mb-2">10,000+</div>
            <div className="text-gray-600">Financial Instruments</div>
          </div>
          <div className="p-6">
            <div className="text-4xl font-bold text-accent mb-2">99.9%</div>
            <div className="text-gray-600">Uptime SLA</div>
          </div>
          <div className="p-6">
            <div className="text-4xl font-bold text-green-600 mb-2">50ms</div>
            <div className="text-gray-600">Average Latency</div>
          </div>
        </div>
      </div>
    </section>
  )
}