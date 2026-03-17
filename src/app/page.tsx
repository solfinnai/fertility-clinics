import Link from 'next/link';
import { clinics, getFeaturedClinics, getClinicImageUrl } from '@/data/clinics';
import { getStatesWithCounts } from '@/data/states';
import ClinicCard from '@/components/ClinicCard';
import SearchBar from '@/components/SearchBar';
import StatCard from '@/components/StatCard';
import Newsletter from '@/components/Newsletter';
import USMap from '@/components/USMap';

export default function Home() {
  const featured = getFeaturedClinics();
  const states = getStatesWithCounts();
  const totalReviews = clinics.reduce((s, c) => s + c.review_count, 0);

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'FertilityFinder',
    url: 'https://fertilityfinder.vercel.app',
    description: 'The comprehensive directory of fertility clinics and reproductive medicine specialists in the United States.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://fertilityfinder.vercel.app/clinics?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'FertilityFinder',
    url: 'https://fertilityfinder.vercel.app',
    description: 'The most comprehensive database of fertility clinics in the United States.',
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Featured Fertility Clinics',
    numberOfItems: featured.length,
    itemListElement: featured.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `https://fertilityfinder.vercel.app/clinics/${c.id}`,
      name: c.name,
    })),
  };

  // State image URLs based on a representative clinic from each state
  const topStates = states.slice(0, 8);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      {/* Full-screen Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&h=1080&fit=crop&auto=format&q=80"
          alt="Modern medical facility"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <p className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
            {clinics.length}+ clinics across {states.length} states
          </p>
          <h1 className="mt-6 text-5xl font-bold font-serif tracking-tight text-white md:text-7xl lg:text-8xl">
            Find Your
            <br />
            <span className="text-[#c4637e]">Fertility Clinic</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80 md:text-xl">
            Discover fertility clinics, IVF centers, and reproductive medicine specialists. Compare success rates, services, and reviews to find the right clinic for your family building journey.
          </p>
          <SearchBar className="mx-auto mt-10 max-w-xl" />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/clinics"
              className="rounded-xl bg-[#7c5cbf] px-8 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-[#6949a3] hover:shadow-xl"
            >
              Explore Clinics
            </Link>
            <Link
              href="#states"
              className="rounded-xl border border-white/30 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Browse by State
            </Link>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="h-6 w-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200/60 bg-white py-10">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-12 px-4">
          <StatCard value={`${clinics.length}+`} label="Fertility Clinics" />
          <StatCard value={`${states.length}`} label="States Covered" />
          <StatCard value={`${(totalReviews / 1000).toFixed(0)}k+`} label="Patient Reviews" />
        </div>
      </section>

      {/* Featured Clinics */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#c4637e]">Highly Rated</p>
            <h2 className="mt-2 text-3xl font-bold font-serif text-slate-800 md:text-4xl">Featured Clinics</h2>
            <p className="mt-2 text-lg text-slate-500">Top-rated fertility clinics trusted by patients nationwide</p>
          </div>
          <Link
            href="/clinics"
            className="hidden items-center gap-1 text-sm font-semibold text-[#7c5cbf] hover:underline sm:inline-flex"
          >
            View all
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => (
            <ClinicCard key={c.id} clinic={c} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/clinics"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#7c5cbf] hover:underline"
          >
            View all clinics
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Interactive US Map */}
      <section id="states" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#c4637e]">Nationwide</p>
            <h2 className="mt-2 text-3xl font-bold font-serif text-slate-800 md:text-4xl">Explore by State</h2>
            <p className="mt-2 text-lg text-slate-500">Click a state to discover fertility clinics in your area</p>
          </div>
          <USMap className="mx-auto mt-10 max-w-4xl" />
        </div>
      </section>

      {/* State Cards Grid */}
      <section className="bg-[#faf7f2] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold font-serif text-slate-800 md:text-4xl">Browse All States</h2>
          <p className="mt-2 text-lg text-slate-500">Find fertility clinics near you</p>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {states.map((s) => {
              const stateClinic = clinics.find((c) => c.state === s.abbr);
              const bgUrl = stateClinic ? getClinicImageUrl(stateClinic, { w: 400, h: 300 }) : '';
              return (
                <Link
                  key={s.abbr}
                  href={`/states/${s.abbr}`}
                  className="group relative overflow-hidden rounded-xl h-32 flex items-end shadow-sm transition hover:shadow-lg"
                >
                  {bgUrl ? (
                    <>
                      <img
                        src={bgUrl}
                        alt={s.name}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    </>
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#7c5cbf] to-[#c4637e]" />
                  )}
                  <div className="relative flex w-full items-center justify-between p-3">
                    <span className="font-semibold text-white drop-shadow">
                      {s.name}
                    </span>
                    <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold text-white backdrop-blur-sm">
                      {s.count}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Browse by Type */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#c4637e]">Categories</p>
          <h2 className="mt-2 text-3xl font-bold font-serif text-slate-800 md:text-4xl">Browse by Specialty</h2>
          <p className="mt-2 text-lg text-slate-500">From comprehensive fertility clinics to specialized IVF centers</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { type: 'fertility_clinic', label: 'Fertility Clinics', description: 'Full-service reproductive care', icon: '🏥', gradient: 'from-[#7c5cbf] to-[#9673d1]' },
            { type: 'ivf_center', label: 'IVF Centers', description: 'Specialized IVF treatments', icon: '🧬', gradient: 'from-[#c4637e] to-[#d97a95]' },
            { type: 'reproductive_endocrinology', label: 'RE Specialists', description: 'Hormone & reproductive health', icon: '⚕️', gradient: 'from-emerald-600 to-teal-700' },
            { type: 'sperm_bank', label: 'Sperm Banks', description: 'Donor sperm services', icon: '🧪', gradient: 'from-amber-500 to-orange-600' },
          ].map((t) => (
            <Link
              key={t.type}
              href={`/clinics?type=${t.type}`}
              className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br ${t.gradient} p-8 h-52 transition hover:shadow-xl`}
            >
              <span className="text-4xl">{t.icon}</span>
              <h3 className="mt-3 text-2xl font-bold text-white">{t.label}</h3>
              <p className="mt-1 text-sm text-white/80">{t.description}</p>
              <p className="mt-3 flex items-center gap-1 text-sm font-semibold text-white/70 group-hover:text-white transition">
                {clinics.filter((c) => c.type === t.type).length} clinics
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Why FertilityFinder */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold font-serif text-slate-800 md:text-4xl">
              Why FertilityFinder?
            </h2>
            <p className="mt-2 text-lg text-slate-500">Your trusted guide to fertility care</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: '📊',
                title: 'Success Rates',
                desc: 'Compare IVF success rates, patient reviews, and clinic performance data to make informed decisions about your fertility care.',
              },
              {
                icon: '🔍',
                title: 'Comprehensive Search',
                desc: 'Find clinics by location, specialty, insurance acceptance, and treatment options. Filter by what matters most to you.',
              },
              {
                icon: '💝',
                title: 'Patient Reviews',
                desc: 'Real experiences from thousands of patients help you understand what to expect from each fertility clinic.',
              },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl border border-slate-100 bg-[#faf7f2] p-8 text-center">
                <span className="text-4xl">{v.icon}</span>
                <h3 className="mt-4 text-xl font-bold text-slate-800">{v.title}</h3>
                <p className="mt-3 text-slate-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </>
  );
}