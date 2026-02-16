'use client'

import { formatCurrency, formatPercentage, getChangeColor, getChangeBgColor } from '@/lib/utils'
import { TrendingUpIcon, TrendingDownIcon } from 'lucide-react'

const indices = [
  {
    name: 'S&P 500',
    symbol: 'SPX',
    price: 4756.50,
    change: 23.45,
    changePercent: 0.49,
    volume: '3.2B',
    marketCap: '38.5T'
  },
  {
    name: 'Nasdaq Composite',
    symbol: 'NASDAQ',
    price: 14845.12,
    change: -45.23,
    changePercent: -0.30,
    volume: '4.1B',
    marketCap: '18.2T'
  },
  {
    name: 'Dow Jones',
    symbol: 'DJI',
    price: 37689.54,
    change: 156.89,
    changePercent: 0.42,
    volume: '312M',
    marketCap: '8.9T'
  },
  {
    name: 'Russell 2000',
    symbol: 'RUT',
    price: 2089.23,
    change: -12.45,
    changePercent: -0.59,
    volume: '1.8B',
    marketCap: '2.4T'
  }
]

export default function IndicesOverview() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Major Market Indices</h2>
          <p className="text-lg text-gray-600">Real-time performance of key market indicators</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {indices.map((index) => (
            <div
              key={index.symbol}
              className="market-card p-6 hover:scale-105"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{index.name}</h3>
                  <p className="text-sm text-gray-500">{index.symbol}</p>
                </div>
                <div className={`p-2 rounded-full ${getChangeBgColor(index.change)}`}>
                  {index.change > 0 ? (
                    <TrendingUpIcon className="h-5 w-5 text-green-600" />
                  ) : (
                    <TrendingDownIcon className="h-5 w-5 text-red-600" />
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(index.price)}
                  </p>
                  <p className={`text-sm flex items-center space-x-1 ${getChangeColor(index.change)}`}>
                    <span>{index.change > 0 ? '▲' : '▼'}</span>
                    <span>{formatCurrency(Math.abs(index.change))}</span>
                    <span>({formatPercentage(index.changePercent)})</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Volume:</span>
                    <span className="font-medium">{index.volume}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>Market Cap:</span>
                    <span className="font-medium">{index.marketCap}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}