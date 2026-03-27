import { Metadata } from 'next';
import { Suspense } from 'react';
import { clinics } from '@/data/clinics';
import ClinicsPageContent from '@/components/ClinicsPageContent';

export const metadata: Metadata = {
  title: 'Fertility Clinics Directory',
  description: 'Browse our comprehensive directory of fertility clinics, IVF centers, and reproductive medicine specialists across the United States.',
};

function LoadingFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-serif text-slate-800 md:text-4xl lg:text-5xl">
          Find Your Fertility Clinic
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Loading clinics...
        </p>
      </div>
    </div>
  );
}

export default function ClinicsPage() {

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Fertility Clinics Directory',
    description: 'Comprehensive directory of fertility clinics in the United States',
    numberOfItems: clinics.length,
    itemListElement: clinics.slice(0, 20).map((clinic, index) => ({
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
      <Suspense fallback={<LoadingFallback />}>
        <ClinicsPageContent />
      </Suspense>
    </>
  );
}