'use client';

import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Get Early Access
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Join the most provocative social platform. Limited pre-order spots available.
          </p>
        </div>

        {/* Pricing Card - Centered */}
        <div className="max-w-lg mx-auto">
          <div className="relative">
            {/* Popular Badge */}
            <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-10">
              <span className="bg-gradient-to-r from-pink-600 to-teal-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                🔥 Most Popular
              </span>
            </div>

            {/* Main Card */}
            <div className="rounded-2xl bg-white shadow-2xl border-4 border-pink-600 p-8 md:p-10 hover:shadow-pink-600/20 hover:shadow-2xl transition-all duration-500">
              {/* Plan Name */}
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-2">
                  Founder Access
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Be among the first to experience HotOrNot
                </p>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-6xl md:text-7xl font-bold tracking-tight text-slate-900">
                    $29
                  </span>
                  <span className="text-xl text-slate-500">one-time</span>
                </div>
                <p className="text-pink-600 font-semibold mt-3">
                  Limited Time Pre-Order Price
                </p>
              </div>

              {/* Stripe Button */}
              <button
                onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
                className="w-full py-4 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl mb-8"
              >
                Pre-Order Now - $29
              </button>

              {/* Features List */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 leading-relaxed">
                    Lifetime access to all features
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 leading-relaxed">
                    Exclusive founder badge & status
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 leading-relaxed">
                    Priority support & early features
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 leading-relaxed">
                    Unlimited ratings & interactions
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 leading-relaxed">
                    Access to exclusive community events
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 leading-relaxed">
                    Lock in this price forever
                  </span>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="mt-8 pt-6 border-t border-slate-200 text-center">
                <p className="text-sm text-slate-500">
                  🔒 Secure payment via Stripe • 30-day money-back guarantee
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12">
          <p className="text-slate-400 text-lg">
            Price increases to <span className="text-white font-semibold">$49</span> after launch. 
            <span className="text-pink-500 font-semibold"> Save $20</span> by pre-ordering today.
          </p>
        </div>
      </div>
    </section>
  );
}
