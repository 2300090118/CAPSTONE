import type { LucideIcon } from 'lucide-react';

interface PlanCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  progress: number;
  viewTo?: string;
}

export default function PlanCard({ icon: Icon, title, description, progress, viewTo }: PlanCardProps) {
  return (
    <div className="card p-5 transition-all duration-200 hover:shadow-elevated hover:border-accent-300">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-semibold text-ink-900">{title}</h3>
      </div>
      <p className="mt-3 text-sm text-ink-500">{description}</p>
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-ink-500">Progress</span>
          <span className="font-medium text-ink-700">{progress}%</span>
        </div>
        <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
          <div className="h-full bg-accent-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>
      {viewTo && (
        <a href={viewTo} className="mt-4 inline-flex items-center text-sm font-medium text-accent-600 hover:text-accent-700">
          View Plan →
        </a>
      )}
    </div>
  );
}
