import type { ReactNode } from 'react';

interface DashboardCardProps {
  title: string;
  value: ReactNode;
  icon?: ReactNode;
  subtitle?: string;
  trend?: { value: string; positive: boolean };
  className?: string;
  children?: ReactNode;
}

export default function DashboardCard({ title, value, icon, subtitle, trend, className = '', children }: DashboardCardProps) {
  return (
    <div className={`card p-5 ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-ink-500">{title}</p>
          <p className="mt-1 text-2xl font-semibold text-ink-900">{value}</p>
          {subtitle && <p className="mt-0.5 text-xs text-ink-400">{subtitle}</p>}
          {trend && (
            <p className={`mt-1 text-xs font-medium ${trend.positive ? 'text-green-600' : 'text-red-600'}`}>
              {trend.value}
            </p>
          )}
        </div>
        {icon && <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600">{icon}</div>}
      </div>
      {children}
    </div>
  );
}
