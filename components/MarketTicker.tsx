'use client'

import { formatCurrency, formatPercentage, getChangeColor } from '@/lib/utils'

const marketData = [
  { symbol: 'S&P 500', price: 4756.50, change: 23.45, changePercent: 0.49 },
  { symbol: 'NASDAQ', price: 14845.12, change: -45.23, changePercent: -0.30 },
  { symbol: 'DOW', price: 37689.54, change: 156.89, changePercent: 0.42 },
  { symbol: 'AAPL', price: 182.45, change: 2.15, changePercent: 1.19 },
  { symbol: 'MSFT', price: 378.85, change: -1.25, changePercent: -0.33 },
  { symbol: 'GOOGL', price: 142.56, change: 3.42, changePercent: 2.46 },
  { symbol: 'AMZN', price: 151.94, change: -0.85, changePercent: -0.56 },
  { symbol: 'TSLA', price: 248.42, change: 12.67, changePercent: 5.37 },
  { symbol: 'NVDA', price: 875.28, change: -15.42, changePercent: -1.73 },
  { symbol: 'META', price: 484.20, change: 8.95, changePercent: 1.88 },
]

export default function MarketTicker() {
  return (
    <div className="bg-white border-b border-gray-200 py-3 overflow-hidden">
      <div className="ticker-scroll flex space-x-8 whitespace-nowrap">
        {[...marketData, ...marketData].map((item, index) => (
          <div key={`${item.symbol}-${index}`} className="flex items-center space-x-2 flex-shrink-0">
            <span className="font-semibold text-gray-900">{item.symbol}</span>
            <span className="text-gray-700">{formatCurrency(item.price)}</span>
            <span className={`flex items-center space-x-1 ${getChangeColor(item.change)}`}>
              <span>{item.change > 0 ? '▲' : '▼'}</span>
              <span>{formatCurrency(Math.abs(item.change))}</span>
              <span>({formatPercentage(item.changePercent)})</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}