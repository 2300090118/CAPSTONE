import { useState } from 'react';
import { Bell, CheckCircle, Calendar, MessageCircle, ClipboardList, TrendingUp, XCircle } from 'lucide-react';
import { mockNotifications } from '@/mockData';
import type { Notification } from '@/types';

const iconMap: Record<string, typeof Bell> = {
  APPOINTMENT_CONFIRMED: CheckCircle,
  APPOINTMENT_REMINDER: Calendar,
  APPOINTMENT_CANCELLED: XCircle,
  NEW_MESSAGE: MessageCircle,
  PLAN_UPDATED: ClipboardList,
  PROGRESS_MILESTONE: TrendingUp,
};

export default function UserNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<'ALL' | 'UNREAD'>('ALL');

  const filtered = filter === 'UNREAD' ? notifications.filter((n) => !n.read) : notifications;

  const markRead = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">Notifications</h1>
          <p className="mt-1 text-sm text-ink-500">Stay updated on your appointments, messages, and progress.</p>
        </div>
        <button onClick={markAllRead} className="btn-secondary text-sm">Mark all read</button>
      </div>

      <div className="flex gap-2">
        {(['ALL', 'UNREAD'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === f ? 'bg-accent-600 text-white' : 'bg-white text-ink-600 border border-ink-200 hover:bg-ink-50'
            }`}
          >
            {f === 'ALL' ? 'All' : 'Unread'}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="card p-12 text-center">
            <Bell className="h-12 w-12 text-ink-300 mx-auto mb-3" />
            <p className="text-sm text-ink-500">No notifications to show.</p>
          </div>
        ) : (
          filtered.map((n) => {
            const Icon = iconMap[n.type] || Bell;
            return (
              <div
                key={n.id}
                className={`card p-4 flex items-start gap-4 cursor-pointer transition-all hover:shadow-soft ${!n.read ? 'border-accent-200 bg-accent-50/30' : ''}`}
                onClick={() => markRead(n.id)}
              >
                <div className={`p-2.5 rounded-xl flex-shrink-0 ${!n.read ? 'bg-accent-100 text-accent-600' : 'bg-ink-100 text-ink-400'}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-ink-900">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-accent-500 flex-shrink-0" />}
                  </div>
                  <p className="text-sm text-ink-500 mt-0.5">{n.message}</p>
                  <p className="text-xs text-ink-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
