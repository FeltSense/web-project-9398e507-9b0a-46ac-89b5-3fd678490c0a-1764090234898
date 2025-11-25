'use client'

import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-600 via-pink-700 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Gradient Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-pink-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating Icons */}
        <div className="absolute top-32 right-1/4 text-6xl animate-bounce" style={{ animationDuration: '3s', animationDelay: '0.5s' }}>
          🔥
        </div>
        <div className="absolute bottom-40 left-1/4 text-5xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
          ❤️
        </div>
        <div className="absolute top-1/3 right-20 text-4xl animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1.5s' }}>
          ⭐
        </div>
        <div className="absolute bottom-1/4 right-1/3 text-5xl animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '0.8s' }}>
          👑
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 text-center">
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 shadow-lg">
            <span className="text-2xl">🔥</span>
            <span className="text-white font-semibold text-sm tracking-wide">THE ULTIMATE RATING PLATFORM</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Rate. Compare. <br />
            <span className="bg-gradient-to-r from-pink-300 via-teal-300 to-pink-300 bg-clip-text text-transparent animate-pulse">
              Discover What's Hot
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-normal" style={{ fontFamily: 'Inter, sans-serif' }}>
            Join millions rating photos, profiles, and trends. The most addictive social platform where your opinion shapes what's trending.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <a
              href="#contact"
              className="group relative bg-white hover:bg-pink-50 text-pink-600 font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-2xl hover:shadow-pink-500/50 hover:scale-105 w-full sm:w-auto"
            >
              <span className="relative z-10">Start Rating Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-teal-500 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </a>
            <a
              href="#services"
              className="border-2 border-white/80 text-white hover:bg-white hover:text-pink-600 font-semibold rounded-xl px-8 py-4 transition-all duration-300 backdrop-blur-sm hover:scale-105 w-full sm:w-auto"
            >
              Explore Features
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                10M+
              </div>
              <div className="text-white/80 font-medium">Active Users</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500" style={{ transitionDelay: '100ms' }}>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                500M+
              </div>
              <div className="text-white/80 font-medium">Ratings Given</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500" style={{ transitionDelay: '200ms' }}>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                24/7
              </div>
              <div className="text-white/80 font-medium">Live Activity</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500" style={{ transitionDelay: '300ms' }}>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                #1
              </div>
              <div className="text-white/80 font-medium">Rating Platform</div>
            </div>
          </div>

          {/* Social Proof */}
          <div className="pt-12">
            <p className="text-white/70 text-sm mb-6 uppercase tracking-widest font-semibold">Trusted by trendsetters worldwide</p>
            <div className="flex items-center justify-center space-x-4">
              <div className="flex -space-x-4">
                <Image
                  src="https://i.pravatar.cc/150?img=1"
                  alt="User"
                  width={48}
                  height={48}
                  className="rounded-full border-4 border-white/20 shadow-lg"
                />
                <Image
                  src="https://i.pravatar.cc/150?img=2"
                  alt="User"
                  width={48}
                  height={48}
                  className="rounded-full border-4 border-white/20 shadow-lg"
                />
                <Image
                  src="https://i.pravatar.cc/150?img=3"
                  alt="User"
                  width={48}
                  height={48}
                  className="rounded-full border-4 border-white/20 shadow-lg"
                />
                <Image
                  src="https://i.pravatar.cc/150?img=4"
                  alt="User"
                  width={48}
                  height={48}
                  className="rounded-full border-4 border-white/20 shadow-lg"
                />
                <Image
                  src="https://i.pravatar.cc/150?img=5"
                  alt="User"
                  width={48}
                  height={48}
                  className="rounded-full border-4 border-white/20 shadow-lg"
                />
              </div>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">⭐</span>
                ))}
              </div>
              <span className="text-white/90 font-semibold">4.9/5 from 50k+ reviews</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  )
}
