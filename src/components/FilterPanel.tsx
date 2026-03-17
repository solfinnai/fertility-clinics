'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { getStatesWithCounts } from '@/data/states';

interface FilterPanelProps {
  searchParams: {
    q?: string;
    type?: string;
    state?: string;
    insurance?: string;
  };
}

export default function FilterPanel({ searchParams }: FilterPanelProps) {
  const router = useRouter();
  const currentParams = useSearchParams();
  const states = getStatesWithCounts();

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(currentParams.toString());
    
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    
    router.push(`/clinics?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push('/clinics');
  };

  const hasFilters = Object.values(searchParams).some(v => v && v !== '');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-800">Filters</h3>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-[#7c5cbf] hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Type Filter */}
      <div>
        <h4 className="mb-3 text-sm font-medium text-slate-800">Clinic Type</h4>
        <div className="space-y-2">
          {[
            { value: '', label: 'All Types' },
            { value: 'fertility_clinic', label: 'Fertility Clinics' },
            { value: 'ivf_center', label: 'IVF Centers' },
            { value: 'reproductive_endocrinology', label: 'RE Specialists' },
            { value: 'sperm_bank', label: 'Sperm Banks' },
          ].map((option) => (
            <label key={option.value} className="flex items-center">
              <input
                type="radio"
                name="type"
                value={option.value}
                checked={searchParams.type === option.value || (!searchParams.type && option.value === '')}
                onChange={(e) => updateFilter('type', e.target.value || null)}
                className="h-4 w-4 text-[#7c5cbf] focus:ring-[#7c5cbf] border-slate-300"
              />
              <span className="ml-2 text-sm text-slate-600">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* State Filter */}
      <div>
        <h4 className="mb-3 text-sm font-medium text-slate-800">State</h4>
        <select
          value={searchParams.state || ''}
          onChange={(e) => updateFilter('state', e.target.value || null)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#7c5cbf] focus:outline-none focus:ring-1 focus:ring-[#7c5cbf]"
        >
          <option value="">All States</option>
          {states.map((state) => (
            <option key={state.abbr} value={state.abbr}>
              {state.name} ({state.count})
            </option>
          ))}
        </select>
      </div>

      {/* Insurance Filter */}
      <div>
        <h4 className="mb-3 text-sm font-medium text-slate-800">Insurance</h4>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={searchParams.insurance === 'true'}
            onChange={(e) => updateFilter('insurance', e.target.checked ? 'true' : null)}
            className="h-4 w-4 text-[#7c5cbf] focus:ring-[#7c5cbf] border-slate-300 rounded"
          />
          <span className="ml-2 text-sm text-slate-600">Accepts Insurance</span>
        </label>
      </div>

      {/* Quick Links */}
      <div className="border-t border-slate-200 pt-6">
        <h4 className="mb-3 text-sm font-medium text-slate-800">Popular Searches</h4>
        <div className="space-y-2">
          <button
            onClick={() => router.push('/clinics?q=IVF')}
            className="block text-sm text-[#7c5cbf] hover:underline"
          >
            IVF Centers
          </button>
          <button
            onClick={() => router.push('/clinics?q=egg%20freezing')}
            className="block text-sm text-[#7c5cbf] hover:underline"
          >
            Egg Freezing
          </button>
          <button
            onClick={() => router.push('/clinics?q=male%20infertility')}
            className="block text-sm text-[#7c5cbf] hover:underline"
          >
            Male Infertility
          </button>
          <button
            onClick={() => router.push('/clinics?q=PCOS')}
            className="block text-sm text-[#7c5cbf] hover:underline"
          >
            PCOS Treatment
          </button>
        </div>
      </div>
    </div>
  );
}