import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { clinics, getClinicImageUrl } from '@/data/clinics';
import { getStateName } from '@/data/states';
import RatingStars from '@/components/RatingStars';
import Badge from '@/components/Badge';

interface ClinicPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return clinics.map((clinic) => ({
    id: clinic.id,
  }));
}

export async function generateMetadata({ params }: ClinicPageProps): Promise<Metadata> {
  const clinic = clinics.find(c => c.id === params.id);
  
  if (!clinic) {
    return {
      title: 'Clinic Not Found',
    };
  }

  return {
    title: `${clinic.name} - ${clinic.city}, ${clinic.state}`,
    description: clinic.description,
    openGraph: {
      title: clinic.name,
      description: clinic.description,
      images: [getClinicImageUrl(clinic, { w: 1200, h: 630 })],
    },
  };
}

export default function ClinicPage({ params }: ClinicPageProps) {
  const clinic = clinics.find(c => c.id === params.id);

  if (!clinic) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    name: clinic.name,
    description: clinic.description,
    url: `https://fertilityfinder.vercel.app/clinics/${clinic.id}`,
    image: getClinicImageUrl(clinic, { w: 1200, h: 630 }),
    address: {
      '@type': 'PostalAddress',
      addressLocality: clinic.city,
      addressRegion: clinic.state,
      addressCountry: 'US',
    },
    telephone: clinic.phone,
    ...(clinic.website && { sameAs: clinic.website }),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: clinic.rating,
      reviewCount: clinic.review_count,
      bestRating: 5,
      worstRating: 1,
    },
    foundingDate: clinic.established_year,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-slate-600">
          <Link href="/" className="hover:text-[#7c5cbf]">Home</Link>
          <span className="mx-2">›</span>
          <Link href="/clinics" className="hover:text-[#7c5cbf]">Clinics</Link>
          <span className="mx-2">›</span>
          <Link href={`/states/${clinic.state}`} className="hover:text-[#7c5cbf]">
            {getStateName(clinic.state)}
          </Link>
          <span className="mx-2">›</span>
          <span>{clinic.name}</span>
        </nav>

        {/* Header */}
        <div className="mb-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Badge type={clinic.type} className="mb-4" />
            <h1 className="text-3xl font-bold font-serif text-slate-800 md:text-4xl lg:text-5xl">
              {clinic.name}
            </h1>
            <p className="mt-2 text-lg text-slate-600">
              {clinic.city}, {getStateName(clinic.state)}
            </p>
            
            <div className="mt-4 space-y-2">
              {/* Original Rating */}
              <div className="flex items-center gap-2">
                <RatingStars rating={clinic.rating} size="lg" />
                <span className="text-lg font-semibold text-slate-800">
                  {clinic.rating}
                </span>
                <span className="text-slate-600">
                  ({clinic.review_count} reviews)
                </span>
                <span className="text-xs text-slate-500">FertilityFinder</span>
              </div>
              
              {/* Google Rating */}
              {clinic.googleRating && (
                <div className="flex items-center gap-2">
                  <RatingStars rating={clinic.googleRating} size="lg" />
                  <span className="text-lg font-semibold text-slate-800">
                    {clinic.googleRating}
                  </span>
                  <span className="text-slate-600">
                    ({clinic.googleReviewCount} reviews)
                  </span>
                  <span className="text-xs text-slate-500">Google</span>
                </div>
              )}
            </div>

            <p className="mt-6 text-lg text-slate-700 leading-relaxed">
              {clinic.description}
            </p>
          </div>

          <div className="lg:col-span-1">
            <div style={{ background: '#f5f5f5', borderRadius: 16, overflow: 'hidden' }}>
              <img
                src={getClinicImageUrl(clinic, { w: 800, h: 600 })}
                alt={clinic.name}
                style={{ width: '100%', height: 400, objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-8 lg:col-span-2">
            {/* Services */}
            <section>
              <h2 className="text-2xl font-bold font-serif text-slate-800 mb-4">Services Offered</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {clinic.services.map((service) => (
                  <div key={service} className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-[#7c5cbf]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-700">{service}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Specialties */}
            <section>
              <h2 className="text-2xl font-bold font-serif text-slate-800 mb-4">Specialties</h2>
              <div className="flex flex-wrap gap-2">
                {clinic.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="rounded-full bg-[#7c5cbf]/10 px-3 py-1 text-sm font-medium text-[#7c5cbf]"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </section>

            {/* Success Rates */}
            {Object.keys(clinic.success_rates).length > 0 && (
              <section>
                <h2 className="text-2xl font-bold font-serif text-slate-800 mb-4">IVF Success Rates</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {clinic.success_rates.ivf_under_35 && (
                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="text-2xl font-bold text-[#7c5cbf]">
                        {clinic.success_rates.ivf_under_35}%
                      </div>
                      <div className="text-sm text-slate-600">Under 35 years</div>
                    </div>
                  )}
                  {clinic.success_rates.ivf_35_37 && (
                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="text-2xl font-bold text-[#7c5cbf]">
                        {clinic.success_rates.ivf_35_37}%
                      </div>
                      <div className="text-sm text-slate-600">35-37 years</div>
                    </div>
                  )}
                  {clinic.success_rates.ivf_38_40 && (
                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="text-2xl font-bold text-[#7c5cbf]">
                        {clinic.success_rates.ivf_38_40}%
                      </div>
                      <div className="text-sm text-slate-600">38-40 years</div>
                    </div>
                  )}
                  {clinic.success_rates.ivf_over_40 && (
                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="text-2xl font-bold text-[#7c5cbf]">
                        {clinic.success_rates.ivf_over_40}%
                      </div>
                      <div className="text-sm text-slate-600">Over 40 years</div>
                    </div>
                  )}
                </div>
                <p className="mt-4 text-sm text-slate-500">
                  * Success rates may vary based on individual circumstances. Consult with the clinic for personalized information.
                </p>
              </section>
            )}

            {/* Google Reviews */}
            {clinic.googleReviews && clinic.googleReviews.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold font-serif text-slate-800 mb-4">Recent Google Reviews</h2>
                <div className="space-y-4">
                  {clinic.googleReviews.map((review, index) => (
                    <div key={index} className="rounded-lg bg-slate-50 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-slate-900">{review.author}</span>
                          <RatingStars rating={review.rating} size="sm" />
                        </div>
                        {review.time && (
                          <span className="text-xs text-slate-500">
                            {new Date(review.time).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      {review.text && (
                        <p className="text-slate-700 leading-relaxed">{review.text}</p>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <a
                    href={`https://www.google.com/search?q=${encodeURIComponent(clinic.name + ' ' + clinic.city + ' ' + clinic.state + ' reviews')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#7c5cbf] hover:underline text-sm"
                  >
                    View all Google reviews →
                  </a>
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Contact Information</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div className="flex flex-col">
                    <a href={`tel:${clinic.phone}`} className="text-slate-700 hover:text-[#7c5cbf]">
                      {clinic.phone}
                    </a>
                    {clinic.googlePhone && clinic.googlePhone !== clinic.phone && (
                      <a href={`tel:${clinic.googlePhone}`} className="text-sm text-slate-500 hover:text-[#7c5cbf]">
                        {clinic.googlePhone} (Google)
                      </a>
                    )}
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <svg className="h-5 w-5 text-slate-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div className="flex flex-col">
                    <span className="text-slate-700">
                      {clinic.city}, {clinic.state}
                    </span>
                    {clinic.googleAddress && (
                      <span className="text-sm text-slate-500">
                        {clinic.googleAddress}
                      </span>
                    )}
                  </div>
                </div>
                
                {(clinic.website || clinic.googleWebsite) && (
                  <div className="flex items-start gap-3">
                    <svg className="h-5 w-5 text-slate-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <div className="flex flex-col">
                      {clinic.website && (
                        <a 
                          href={clinic.website}
                          target="_blank"
                          rel="noopener noreferrer" 
                          className="text-[#7c5cbf] hover:underline"
                        >
                          Visit Website
                        </a>
                      )}
                      {clinic.googleWebsite && clinic.googleWebsite !== clinic.website && (
                        <a 
                          href={clinic.googleWebsite}
                          target="_blank"
                          rel="noopener noreferrer" 
                          className="text-sm text-slate-500 hover:text-[#7c5cbf]"
                        >
                          Google Business Page
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Hours */}
                {clinic.hours && (
                  <div className="flex items-start gap-3">
                    <svg className="h-5 w-5 text-slate-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-700 mb-1">Hours</span>
                      <div className="text-sm text-slate-600 space-y-0.5">
                        {clinic.hours.split('\n').map((line, index) => (
                          <div key={index}>{line}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-2">
                <Link
                  href={`tel:${clinic.phone}`}
                  className="block w-full rounded-lg bg-[#7c5cbf] px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#6949a3]"
                >
                  Call Now
                </Link>
                
                {clinic.googleAddress && (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.googleAddress)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    View on Google Maps
                  </a>
                )}
              </div>
            </div>

            {/* Quick Facts */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Quick Facts</h3>
              
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-slate-500">Established</dt>
                  <dd className="text-sm text-slate-900">{clinic.established_year}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-500">Doctors</dt>
                  <dd className="text-sm text-slate-900">{clinic.doctors_count} specialists</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-500">Locations</dt>
                  <dd className="text-sm text-slate-900">
                    {clinic.locations} location{clinic.locations === 1 ? '' : 's'}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-500">Insurance</dt>
                  <dd className="text-sm text-slate-900">
                    {clinic.accepts_insurance ? (
                      <span className="flex items-center gap-1 text-emerald-600">
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Accepted
                      </span>
                    ) : (
                      'Cash pay'
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-500">Payment Options</dt>
                  <dd className="text-sm text-slate-900">
                    {clinic.payment_options.join(', ')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}