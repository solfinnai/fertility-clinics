import { Clinic } from '@/data/clinics';

interface BadgeProps {
  type: Clinic['type'];
  className?: string;
}

export default function Badge({ type, className = '' }: BadgeProps) {
  const typeLabels = {
    fertility_clinic: 'Fertility Clinic',
    reproductive_endocrinology: 'RE Specialist',
    ivf_center: 'IVF Center',
    sperm_bank: 'Sperm Bank',
  };

  const typeColors = {
    fertility_clinic: 'bg-purple-100 text-purple-800',
    reproductive_endocrinology: 'bg-emerald-100 text-emerald-800',
    ivf_center: 'bg-rose-100 text-rose-800',
    sperm_bank: 'bg-amber-100 text-amber-800',
  };

  return (
    <span
      className={`inline-block rounded-full px-2 py-1 text-xs font-medium ${typeColors[type]} ${className}`}
    >
      {typeLabels[type]}
    </span>
  );
}