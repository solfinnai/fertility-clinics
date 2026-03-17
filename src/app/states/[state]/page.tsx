import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getClinicsByState } from '@/data/clinics';
import { getStateName, getStatesWithCounts } from '@/data/states';
import ClinicCard from '@/components/ClinicCard';
import StatePageContent from '@/components/StatePageContent';

interface StatePageProps {
  params: {
    state: string;
  };
}

export async function generateStaticParams() {
  const states = getStatesWithCounts();
  return states.map((state) => ({
    state: state.abbr,
  }));
}

export async function generateMetadata({ params }: StatePageProps): Promise<Metadata> {
  const stateName = getStateName(params.state);
  const clinics = getClinicsByState(params.state);
  
  if (clinics.length === 0) {
    return {
      title: 'State Not Found',
    };
  }

  return {
    title: `Fertility Clinics in ${stateName} - ${clinics.length} Clinics`,
    description: `Find the best fertility clinics in ${stateName}. Browse ${clinics.length} clinics, compare success rates, and read patient reviews.`,
  };
}

export default function StatePage({ params }: StatePageProps) {
  const stateName = getStateName(params.state);
  const clinics = getClinicsByState(params.state);

  if (clinics.length === 0) {
    notFound();
  }

  const avgRating = clinics.reduce((sum, c) => sum + c.rating, 0) / clinics.length;
  const totalReviews = clinics.reduce((sum, c) => sum + c.review_count, 0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Fertility Clinics in ${stateName}`,
    description: `Directory of fertility clinics in ${stateName}`,
    numberOfItems: clinics.length,
    itemListElement: clinics.slice(0, 10).map((clinic, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'MedicalOrganization',
        name: clinic.name,
        url: `https://fertilityfinder.vercel.app/clinics/${clinic.id}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: clinic.city,
          addressRegion: clinic.state,
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: clinic.rating,
          reviewCount: clinic.review_count,
        },
      },
    })),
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
          <span>{stateName}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold font-serif text-slate-800 md:text-4xl lg:text-5xl">
            Fertility Clinics in {stateName}
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            {clinics.length} fertility clinic{clinics.length === 1 ? '' : 's'} • Average rating: {avgRating.toFixed(1)}/5 • {totalReviews.toLocaleString()} reviews
          </p>
        </div>

        {/* Stats */}
        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-white p-6 shadow-sm border border-slate-200">
            <div className="text-2xl font-bold text-[#7c5cbf]">{clinics.length}</div>
            <div className="text-sm text-slate-600">Total Clinics</div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm border border-slate-200">
            <div className="text-2xl font-bold text-[#7c5cbf]">{avgRating.toFixed(1)}/5</div>
            <div className="text-sm text-slate-600">Average Rating</div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm border border-slate-200">
            <div className="text-2xl font-bold text-[#7c5cbf]">{totalReviews.toLocaleString()}</div>
            <div className="text-sm text-slate-600">Patient Reviews</div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm border border-slate-200">
            <div className="text-2xl font-bold text-[#7c5cbf]">{clinics.filter(c => c.accepts_insurance).length}</div>
            <div className="text-sm text-slate-600">Accept Insurance</div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mb-8 flex flex-wrap gap-3">
          <Link 
            href={`/clinics?state=${params.state}&type=fertility_clinic`}
            className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 transition"
          >
            Fertility Clinics ({clinics.filter(c => c.type === 'fertility_clinic').length})
          </Link>
          <Link 
            href={`/clinics?state=${params.state}&type=ivf_center`}
            className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 transition"
          >
            IVF Centers ({clinics.filter(c => c.type === 'ivf_center').length})
          </Link>
          <Link 
            href={`/clinics?state=${params.state}&insurance=true`}
            className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 transition"
          >
            Insurance Accepted ({clinics.filter(c => c.accepts_insurance).length})
          </Link>
        </div>

        {/* Clinics Grid */}
        <div>
          <h2 className="text-2xl font-bold font-serif text-slate-800 mb-6">All Clinics</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clinics.map((clinic) => (
              <ClinicCard key={clinic.id} clinic={clinic} />
            ))}
          </div>
        </div>

        {/* State Information */}
        <StatePageContent state={params.state} />
      </div>
    </>
  );
}