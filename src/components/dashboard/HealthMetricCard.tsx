import type { LucideIcon } from 'lucide-react';

interface HealthMetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
}

export default function HealthMetricCard({ icon: Icon, label, value, unit, subtitle }: HealthMetricCardProps) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm text-ink-500">{label}</p>
          <p className="text-xl font-semibold text-ink-900">
            {value} {unit && <span className="text-sm font-normal text-ink-400">{unit}</span>}
          </p>
        </div>
      </div>
      {subtitle && <p className="mt-2 text-xs text-ink-400">{subtitle}</p>}
    </div>
  );
}
