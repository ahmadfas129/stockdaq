'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { CheckIcon, StarIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function PricingPlans() {
  const { data: session } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)

  const plans = [
    {
      id: 'BASIC_INVESTOR',
      name: 'Basic Investor',
      price: 29,
      description: 'Essential tools for individual investors',
      features: [
        'Real-time market data',
        '10 watchlist items',
        'Email alerts',
        'Mobile app access',
        'Basic market analysis'
      ],
      popular: false,
      cta: 'Start Basic Plan'
    },
    {
      id: 'PRO_ANALYST',
      name: 'Pro Analyst',
      price: 99,
      description: 'Advanced tools for professional analysts',
      features: [
        'Real-time market data',
        'Advanced charting tools',
        'Technical indicators',
        'Research reports',
        'Unlimited watchlist',
        'Options trading data',
        'Real-time news feed',
        'Advanced portfolio analytics'
      ],
      popular: true,
      cta: 'Start Pro Plan'
    },
    {
      id: 'INSTITUTIONAL',
      name: 'Institutional',
      price: 299,
      description: 'Enterprise-grade for institutional investors',
      features: [
        'Dedicated account manager',
        'Custom API access',
        'Advanced risk management',
        'Institutional-grade data',
        'White-label options',
        'Priority support',
        'Custom integrations',
        'Advanced compliance tools'
      ],
      popular: false,
      cta: 'Contact Sales'
    }
  ]

  const handlePlanSelect = async (planId: string) => {
    if (!session) {
      router.push('/login?callbackUrl=/pricing')
      return
    }

    setLoading(planId)

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ plan: planId }),
      })

      if (!response.ok) {
        throw new Error('Failed to create checkout session')
      }

      const { url } = await response.json()
      window.location.href = url
    } catch (error) {
      console.error('Error:', error)
      // Handle error (show toast, etc.)
    } finally {
      setLoading(null)
    }
  }

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "relative rounded-2xl border-2 p-8 transition-all duration-300",
                plan.popular
                  ? "border-primary bg-white shadow-institutional scale-105"
                  : "border-gray-200 bg-white hover:border-primary/50 hover:shadow-lg"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary to-accent px-6 py-2 rounded-full text-white text-sm font-semibold flex items-center space-x-1">
                    <StarIcon className="h-4 w-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600 ml-2">/month</span>
                </div>
                
                <p className="text-sm text-gray-500">Billed monthly, cancel anytime</p>
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <CheckIcon className="h-3 w-3 text-green-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => handlePlanSelect(plan.id)}
                disabled={loading === plan.id}
                className={cn(
                  "w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200",
                  plan.popular
                    ? "bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg disabled:opacity-50"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200 disabled:opacity-50",
                  loading === plan.id && "cursor-not-allowed"
                )}
              >
                {loading === plan.id ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  plan.cta
                )}
              </button>

              {/* Additional Info */}
              <div className="mt-6 text-center">
                <p className="text-xs text-gray-500">
                  30-day money-back guarantee
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h3>
            <p className="text-lg text-gray-600">Everything you need to know about our pricing</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Can I change plans anytime?</h4>
              <p className="text-gray-600">Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Is there a free trial?</h4>
              <p className="text-gray-600">We offer a 30-day money-back guarantee on all plans, allowing you to try our platform risk-free.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h4>
              <p className="text-gray-600">We accept all major credit cards, debit cards, and support international payments through Stripe.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Do you offer enterprise features?</h4>
              <p className="text-gray-600">Our Institutional plan includes enterprise-grade features. Contact us for custom solutions and volume discounts.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}