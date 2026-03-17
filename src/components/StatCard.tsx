interface StatCardProps {
  value: string;
  label: string;
  className?: string;
}

export default function StatCard({ value, label, className = '' }: StatCardProps) {
  return (
    <div className={`text-center ${className}`}>
      <div className="text-2xl font-bold text-[#7c5cbf] md:text-3xl lg:text-4xl">
        {value}
      </div>
      <div className="mt-1 text-sm font-medium text-slate-600 md:text-base">
        {label}
      </div>
    </div>
  );
}