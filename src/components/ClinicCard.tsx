import Link from 'next/link';
import { Clinic, getClinicImageUrl } from '@/data/clinics';
import RatingStars from './RatingStars';
import Badge from './Badge';

interface ClinicCardProps {
  clinic: Clinic;
}

export default function ClinicCard({ clinic }: ClinicCardProps) {
  const typeLabels = {
    fertility_clinic: 'Fertility Clinic',
    reproductive_endocrinology: 'RE Specialist',
    ivf_center: 'IVF Center',
    sperm_bank: 'Sperm Bank',
  };

  return (
    <Link
      href={`/clinics/${clinic.id}`}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-lg"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={getClinicImageUrl(clinic, { w: 600, h: 400 })}
          alt={clinic.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <Badge type={clinic.type} className="mb-2" />
            <h3 className="text-lg font-semibold text-slate-800 group-hover:text-[#7c5cbf] transition line-clamp-2">
              {clinic.name}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {clinic.city}, {clinic.state}
            </p>
          </div>
        </div>
        
        <div className="mt-3 flex items-center gap-2">
          <RatingStars rating={clinic.rating} size="sm" />
          <span className="text-sm font-medium text-slate-700">
            {clinic.rating}
          </span>
          <span className="text-sm text-slate-500">
            ({clinic.review_count} reviews)
          </span>
        </div>

        {/* Success Rates */}
        {clinic.success_rates.ivf_under_35 && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">IVF Success (Under 35):</span>
            <span className="text-sm font-semibold text-[#7c5cbf]">
              {clinic.success_rates.ivf_under_35}%
            </span>
          </div>
        )}

        {/* Features */}
        <div className="mt-4 flex flex-wrap gap-1">
          {clinic.specialties.slice(0, 2).map((specialty) => (
            <span
              key={specialty}
              className="inline-block rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600"
            >
              {specialty}
            </span>
          ))}
          {clinic.specialties.length > 2 && (
            <span className="inline-block text-xs text-slate-500">
              +{clinic.specialties.length - 2} more
            </span>
          )}
        </div>

        {/* Insurance & Pricing Indicators */}
        <div className="mt-4 flex items-center gap-3">
          {clinic.accepts_insurance && (
            <span className="flex items-center gap-1 text-xs text-emerald-600">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Insurance
            </span>
          )}
          <span className="text-xs text-slate-500">
            {clinic.locations} location{clinic.locations === 1 ? '' : 's'}
          </span>
        </div>
      </div>
    </Link>
  );
}

function getTypeColor(type: Clinic['type']): string {
  switch (type) {
    case 'fertility_clinic':
      return 'bg-purple-100 text-purple-800';
    case 'ivf_center':
      return 'bg-rose-100 text-rose-800';
    case 'reproductive_endocrinology':
      return 'bg-emerald-100 text-emerald-800';
    case 'sperm_bank':
      return 'bg-amber-100 text-amber-800';
    default:
      return 'bg-slate-100 text-slate-800';
  }
}