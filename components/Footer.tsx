'use client';

import { Heart, Twitter, Instagram, Facebook, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const footerLinks = [
    {
      title: "Platform",
      links: [
        { name: "How It Works", href: "#services" },
        { name: "Features", href: "#services" },
        { name: "Pricing", href: "#pricing" },
        { name: "Testimonials", href: "#testimonials" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "#about" },
        { name: "Contact", href: "#contact" },
        { name: "Careers", href: "#contact" },
        { name: "Blog", href: "#contact" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "#contact" },
        { name: "Terms of Service", href: "#contact" },
        { name: "Cookie Policy", href: "#contact" },
        { name: "Community Guidelines", href: "#contact" }
      ]
    }
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Linkedin, href: "#", label: "LinkedIn" }
  ];

  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand Section - Takes up more space */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-gradient-to-br from-pink-600 to-pink-700 p-2.5 rounded-xl">
                <Heart className="w-7 h-7 text-white fill-white" />
              </div>
              <span className="text-3xl font-bold tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                HotOrNot
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8 max-w-md" style={{ fontFamily: 'Inter, sans-serif' }}>
              The bold social platform where authenticity meets energy. Connect, vote, and discover what's trending in real-time.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0" />
                <a href="mailto:hello@hotornot.com" className="hover:text-pink-600 transition-colors duration-300">
                  hello@hotornot.com
                </a>
              </div>
              <div className="flex items-start gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-pink-600 transition-colors duration-300">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-start gap-3 text-slate-400">
                <MapPin className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0" />
                <span>San Francisco, CA</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-slate-900 p-3 rounded-xl hover:bg-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-pink-600/20"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
            {footerLinks.map((section, index) => (
              <div key={index}>
                <h3 
                  className="text-white font-bold text-lg mb-6 tracking-tight" 
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {section.title}
                </h3>
                <ul className="space-y-4">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-slate-400 hover:text-pink-600 transition-colors duration-300 inline-block hover:translate-x-1 transform"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <div className="max-w-2xl">
            <h3 
              className="text-2xl font-bold text-white mb-3 tracking-tight" 
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Stay in the loop
            </h3>
            <p className="text-slate-400 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Get the latest updates, trends, and exclusive content delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-xl border border-slate-800 bg-slate-900 text-white placeholder:text-slate-500 focus:border-pink-600 focus:ring-2 focus:ring-pink-600/20 py-4 px-5 outline-none transition-all duration-300"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
              <button
                type="submit"
                className="bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-pink-600/20 whitespace-nowrap"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              © {new Date().getFullYear()} HotOrNot. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span style={{ fontFamily: 'Inter, sans-serif' }}>Made with</span>
              <Heart className="w-4 h-4 text-pink-600 fill-pink-600 animate-pulse" />
              <span style={{ fontFamily: 'Inter, sans-serif' }}>for the bold</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
