'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    const formObject: any = {};
    formData.forEach((value, key) => { formObject[key] = value; });
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_data: formObject,
          form_id: 'contact_form',
          project_id: '9398e507-9b0a-46ac-89b5-3fd678490c0a',
          founder_id: '',
          submitted_at: new Date().toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('success');
    } catch (error) { setStatus('error'); }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Let's Connect
              </h2>
              <p className="font-normal leading-relaxed text-slate-600 text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                Ready to join the most exciting social platform? Get in touch with the HotOrNot team and discover how we're revolutionizing social connections.
              </p>
            </div>

            <div className="space-y-6">
              {/* Contact Cards */}
              <div className="rounded-2xl bg-white shadow-lg border border-slate-100 p-8 hover:shadow-2xl transition-all duration-500">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-600 to-pink-700 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Email Us
                    </h3>
                    <p className="text-slate-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                      hello@hotornot.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white shadow-lg border border-slate-100 p-8 hover:shadow-2xl transition-all duration-500">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Visit Us
                    </h3>
                    <p className="text-slate-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                      San Francisco, CA
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white shadow-lg border border-slate-100 p-8 hover:shadow-2xl transition-all duration-500">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-600 to-slate-900 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Response Time
                    </h3>
                    <p className="text-slate-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Within 24 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="rounded-2xl bg-white shadow-lg border border-slate-100 p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  disabled={status === 'loading' || status === 'success'}
                  className="w-full rounded-xl border-2 border-slate-200 focus:border-pink-500 focus:ring-pink-500 py-4 px-5 text-slate-900 transition-all duration-300 disabled:bg-slate-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  disabled={status === 'loading' || status === 'success'}
                  className="w-full rounded-xl border-2 border-slate-200 focus:border-pink-500 focus:ring-pink-500 py-4 px-5 text-slate-900 transition-all duration-300 disabled:bg-slate-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  disabled={status === 'loading' || status === 'success'}
                  className="w-full rounded-xl border-2 border-slate-200 focus:border-pink-500 focus:ring-pink-500 py-4 px-5 text-slate-900 transition-all duration-300 disabled:bg-slate-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  disabled={status === 'loading' || status === 'success'}
                  className="w-full rounded-xl border-2 border-slate-200 focus:border-pink-500 focus:ring-pink-500 py-4 px-5 text-slate-900 transition-all duration-300 resize-none disabled:bg-slate-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                  placeholder="Tell us about your inquiry..."
                />
              </div>

              {status === 'success' && (
                <div className="rounded-xl bg-teal-50 border border-teal-200 p-4">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-teal-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-sm font-medium text-teal-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Message sent successfully! We'll get back to you soon.
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="rounded-xl bg-pink-50 border border-pink-200 p-4">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-pink-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <p className="text-sm font-medium text-pink-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Something went wrong. Please try again.
                    </p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl disabled:bg-slate-300 disabled:cursor-not-allowed disabled:shadow-none"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {status === 'loading' ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : status === 'success' ? (
                  'Message Sent!'
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
