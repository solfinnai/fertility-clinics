'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { clinics, searchClinics } from '@/data/clinics';
import ClinicCard from '@/components/ClinicCard';
import SearchBar from '@/components/SearchBar';
import FilterPanel from '@/components/FilterPanel';

export default function ClinicsPageContent() {
  const searchParams = useSearchParams();
  const [filteredClinics, setFilteredClinics] = useState([...clinics]);

  useEffect(() => {
    let result = [...clinics];

    // Apply search filter
    const query = searchParams.get('q');
    if (query) {
      result = searchClinics(query);
    }

    // Apply type filter
    const type = searchParams.get('type');
    if (type) {
      result = result.filter(c => c.type === type);
    }

    // Apply state filter
    const state = searchParams.get('state');
    if (state) {
      result = result.filter(c => c.state === state);
    }

    // Apply insurance filter
    const insurance = searchParams.get('insurance');
    if (insurance === 'true') {
      result = result.filter(c => c.accepts_insurance);
    }

    // Sort by rating by default
    result.sort((a, b) => b.rating - a.rating);
    
    setFilteredClinics(result);
  }, [searchParams]);

  const currentSearchParams = {
    q: searchParams.get('q') || undefined,
    type: searchParams.get('type') || undefined,
    state: searchParams.get('state') || undefined,
    insurance: searchParams.get('insurance') || undefined,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold font-serif text-slate-800 md:text-4xl lg:text-5xl">
          Find Your Fertility Clinic
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Browse {filteredClinics.length} fertility clinics, IVF centers, and reproductive specialists
        </p>
      </div>

      {/* Search */}
      <div className="mx-auto mt-8 max-w-2xl">
        <SearchBar initialValue={currentSearchParams.q} />
      </div>

      {/* Filters and Results */}
      <div className="mt-12 grid gap-8 lg:grid-cols-4">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1">
          <FilterPanel searchParams={currentSearchParams} />
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {/* Results Header */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-slate-600">
              Showing {filteredClinics.length} clinic{filteredClinics.length === 1 ? '' : 's'}
              {currentSearchParams.q && (
                <span> for "{currentSearchParams.q}"</span>
              )}
            </p>
          </div>

          {/* No Results */}
          {filteredClinics.length === 0 && (
            <div className="text-center py-12">
              <div className="mx-auto h-24 w-24 text-slate-400">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-800">No clinics found</h3>
              <p className="mt-2 text-slate-600">Try adjusting your search criteria or browse all clinics.</p>
            </div>
          )}

          {/* Results Grid */}
          {filteredClinics.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredClinics.map((clinic) => (
                <ClinicCard key={clinic.id} clinic={clinic} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}