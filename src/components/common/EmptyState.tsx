import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export default function EmptyState({ icon, title, description, actionLabel, actionTo, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && <div className="mb-4 text-ink-300">{icon}</div>}
      <h3 className="text-lg font-semibold text-ink-800">{title}</h3>
      {description && <p className="mt-1.5 text-sm text-ink-500 max-w-md">{description}</p>}
      {actionLabel && (actionTo ? (
        <Link to={actionTo} className="btn-primary mt-5">{actionLabel}</Link>
      ) : onAction ? (
        <button onClick={onAction} className="btn-primary mt-5">{actionLabel}</button>
      ) : null)}
    </div>
  );
}
