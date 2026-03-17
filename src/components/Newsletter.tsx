'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    
    // Simulate newsletter signup
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1000);
  };

  return (
    <section className="bg-gradient-to-r from-[#7c5cbf] to-[#c4637e] py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold font-serif text-white md:text-4xl">
            Stay Informed About Fertility Care
          </h2>
          <p className="mt-4 text-lg text-white/90">
            Get the latest updates on fertility treatments, clinic news, and success stories delivered to your inbox.
          </p>
          
          {status === 'success' ? (
            <div className="mt-8 rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-center">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="mt-2 text-white">
                Thanks for subscribing! We'll keep you updated on the latest in fertility care.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-xl border-0 bg-white/90 px-4 py-3 text-slate-900 placeholder-slate-500 backdrop-blur-sm transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-white"
                  required
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#7c5cbf] transition hover:bg-gray-50 disabled:opacity-50"
                >
                  {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
              <p className="mt-3 text-xs text-white/70">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}