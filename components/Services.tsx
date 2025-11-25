'use client';

import { Flame, Users, Trophy, Zap } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Flame,
      title: "Instant Rating",
      description: "Get real-time feedback from our vibrant community. Upload your photos and discover what the world thinks in seconds.",
      color: "text-pink-600",
      bgColor: "bg-pink-50"
    },
    {
      icon: Users,
      title: "Community Voting",
      description: "Join millions of users rating and discovering trending content. Your opinion shapes the leaderboard.",
      color: "text-teal-500",
      bgColor: "bg-teal-50"
    },
    {
      icon: Trophy,
      title: "Leaderboards",
      description: "Compete for the top spot with our dynamic ranking system. Track your score and climb to viral fame.",
      color: "text-pink-600",
      bgColor: "bg-pink-50"
    },
    {
      icon: Zap,
      title: "Viral Potential",
      description: "Our algorithm amplifies hot content to millions. Go from unknown to trending in minutes with the right photo.",
      color: "text-teal-500",
      bgColor: "bg-teal-50"
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6">
            How <span className="text-pink-600">HotOrNot</span> Works
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-slate-600 max-w-3xl mx-auto">
            The ultimate social platform where your photos get rated by real people. 
            Bold, provocative, and addictively fun.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-white shadow-lg border border-slate-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
            >
              {/* Icon */}
              <div className={`${service.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                <service.icon className={`w-8 h-8 ${service.color}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
                {service.title}
              </h3>
              <p className="leading-relaxed text-slate-600 mb-6">
                {service.description}
              </p>

              {/* CTA Link */}
              <a
                href="#contact"
                className="inline-flex items-center text-pink-600 font-semibold hover:text-pink-700 transition-colors duration-300 group/link"
              >
                Get Started
                <svg
                  className="w-5 h-5 ml-2 group-hover/link:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 md:mt-20">
          <a
            href="#contact"
            className="inline-block bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Join HotOrNot Today
          </a>
        </div>
      </div>
    </section>
  );
}
