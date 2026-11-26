import { useState, useRef, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Notification } from '@/types';
import { mockNotifications } from '@/mockData';
import { useAuth } from '@/context/AuthContext';

const iconMap: Record<string, string> = {
  APPOINTMENT_CONFIRMED: '✓',
  APPOINTMENT_REMINDER: '⏰',
  APPOINTMENT_CANCELLED: '✕',
  NEW_MESSAGE: '💬',
  PLAN_UPDATED: '📋',
  PROGRESS_MILESTONE: '🎯',
};

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const ref = useRef<HTMLDivElement>(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isAuthenticated) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-lg text-ink-600 hover:bg-ink-100 transition-colors"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-medium">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 card p-0 overflow-hidden z-50 animate-scale-in">
          <div className="flex items-center justify-between px-4 py-3 border-b border-ink-100">
            <h3 className="font-semibold text-ink-900 text-sm">Notifications</h3>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-xs text-accent-600 hover:text-accent-700 font-medium">
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-ink-400">No notifications</p>
            ) : (
              notifications.slice(0, 5).map((n) => (
                <div key={n.id} className={`px-4 py-3 border-b border-ink-50 hover:bg-ink-50 transition-colors ${!n.read ? 'bg-accent-50/50' : ''}`}>
                  <div className="flex items-start gap-3">
                    <span className="text-sm mt-0.5">{iconMap[n.type] || '🔔'}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-ink-800">{n.title}</p>
                      <p className="text-xs text-ink-500 mt-0.5 line-clamp-2">{n.message}</p>
                    </div>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-accent-500 mt-1.5 flex-shrink-0" />}
                  </div>
                </div>
              ))
            )}
          </div>
          <Link to="/notifications" onClick={() => setOpen(false)} className="block px-4 py-2.5 text-center text-sm text-accent-600 hover:bg-ink-50 font-medium">
            View all notifications
          </Link>
        </div>
      )}
    </div>
  );
}
