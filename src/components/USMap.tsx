'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getStatesWithCounts } from '@/data/states';

interface USMapProps {
  className?: string;
}

export default function USMap({ className = '' }: USMapProps) {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const router = useRouter();
  const statesWithCounts = getStatesWithCounts();

  const handleStateClick = (stateAbbr: string) => {
    router.push(`/states/${stateAbbr}`);
  };

  const getStateData = (abbr: string) => {
    return statesWithCounts.find(s => s.abbr === abbr);
  };

  return (
    <div className={`relative ${className}`}>
      <div className="text-center">
        <div className="inline-block rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Interactive US Map</h3>
          <div className="grid grid-cols-6 gap-2 text-xs">
            {statesWithCounts.slice(0, 30).map((state) => (
              <button
                key={state.abbr}
                onClick={() => handleStateClick(state.abbr)}
                onMouseEnter={() => setHoveredState(state.abbr)}
                onMouseLeave={() => setHoveredState(null)}
                className="group relative rounded-lg border border-slate-200 bg-slate-50 p-3 text-center transition hover:bg-[#7c5cbf] hover:text-white hover:shadow-md"
              >
                <div className="font-semibold">{state.abbr}</div>
                <div className="text-xs opacity-70 group-hover:opacity-100">
                  {state.count} clinics
                </div>
                
                {hoveredState === state.abbr && (
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="rounded-lg bg-slate-800 px-2 py-1 text-white text-xs whitespace-nowrap">
                      {state.name}: {state.count} clinics
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Click a state to explore fertility clinics in that area
          </p>
        </div>
      </div>
    </div>
  );
}