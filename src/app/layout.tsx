import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  metadataBase: new URL('https://fertilityfinder.vercel.app'),
  title: {
    default: 'FertilityFinder — Find Your Fertility Clinic',
    template: '%s | FertilityFinder',
  },
  description:
    'The comprehensive directory of fertility clinics, IVF centers, and reproductive medicine specialists in the United States. Find, compare, and connect with the right fertility clinic for your family building journey.',
  keywords: [
    'fertility clinic', 'IVF center', 'reproductive medicine', 'fertility doctor',
    'fertility clinic directory', 'IVF near me', 'fertility specialist',
    'egg freezing', 'fertility treatment', 'reproductive endocrinology',
    'fertility clinic reviews', 'IVF success rates', 'fertility center',
    'male infertility', 'PCOS treatment', 'endometriosis fertility',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'FertilityFinder — Find Your Fertility Clinic',
    description:
      'Discover the best fertility clinics near you. Compare success rates, services, and reviews.',
    siteName: 'FertilityFinder',
    type: 'website',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FertilityFinder — Find Your Fertility Clinic',
    description:
      'The comprehensive directory of fertility clinics and reproductive medicine specialists.',
  },
};

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-[#faf7f2]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-[#7c5cbf]">
          <span className="text-2xl">🌸</span>
          <span className="font-serif">FertilityFinder</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/clinics"
            className="text-sm font-medium text-slate-600 transition hover:text-[#7c5cbf]"
          >
            Explore
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium text-slate-600 transition hover:text-[#7c5cbf]"
          >
            Blog
          </Link>
          <Link
            href="/states/CA"
            className="hidden text-sm font-medium text-slate-600 transition hover:text-[#7c5cbf] sm:block"
          >
            States
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-slate-600 transition hover:text-[#7c5cbf]"
          >
            About
          </Link>
          <Link
            href="/clinics"
            className="rounded-lg bg-[#7c5cbf] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#7c5cbf]"
          >
            Find Clinics
          </Link>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200/60 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-[#7c5cbf]">
              <span className="text-xl">🌸</span>
              <span className="font-serif">FertilityFinder</span>
            </Link>
            <p className="mt-3 text-sm text-slate-500">
              Your trusted guide to fertility clinics across America. Find the right clinic for your family building journey.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li><Link href="/clinics" className="hover:text-[#7c5cbf]">All Clinics</Link></li>
              <li><Link href="/states/CA" className="hover:text-[#7c5cbf]">California</Link></li>
              <li><Link href="/states/NY" className="hover:text-[#7c5cbf]">New York</Link></li>
              <li><Link href="/states/TX" className="hover:text-[#7c5cbf]">Texas</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li><Link href="/about" className="hover:text-[#7c5cbf]">About</Link></li>
              <li><Link href="/clinics" className="hover:text-[#7c5cbf]">Directory</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-sm text-slate-400">
          Built with 🌸 by FertilityFinder &middot; &copy; {new Date().getFullYear()} FertilityFinder. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}