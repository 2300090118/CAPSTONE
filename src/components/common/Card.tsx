import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface CardProps {
  children: ReactNode;
  className?: string;
  to?: string;
  onClick?: () => void;
}

export default function Card({ children, className = '', to, onClick }: CardProps) {
  const cls = `card p-5 ${className}`;
  if (to) {
    return (
      <Link to={to} className={`block transition-all duration-200 hover:shadow-elevated hover:border-accent-300 ${cls}`}>
        {children}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button onClick={onClick} className={`block text-left w-full transition-all duration-200 hover:shadow-elevated hover:border-accent-300 ${cls}`}>
        {children}
      </button>
    );
  }
  return <div className={cls}>{children}</div>;
}
