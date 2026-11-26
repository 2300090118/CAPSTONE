import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Video, FileText, ClipboardList, XCircle } from 'lucide-react';
import AppointmentCard from '@/components/appointments/AppointmentCard';
import EmptyState from '@/components/common/EmptyState';
import { mockAppointments } from '@/mockData';
import { useLanguage } from '@/context/LanguageContext';
import type { AppointmentStatus } from '@/types';

type Tab = 'UPCOMING' | 'COMPLETED' | 'CANCELLED';

export default function UserAppointments() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<Tab>('UPCOMING');
  const [appointments, setAppointments] = useState(mockAppointments);

  const filtered = useMemo(() => {
    if (tab === 'UPCOMING') return appointments.filter((a) => a.status === 'CONFIRMED' || a.status === 'PENDING');
    if (tab === 'COMPLETED') return appointments.filter((a) => a.status === 'COMPLETED');
    return appointments.filter((a) => a.status === 'CANCELLED' || a.status === 'REJECTED');
  }, [tab, appointments]);

  const handleAction = (id: number, action: string) => {
    if (action === 'cancel') {
      setAppointments(appointments.map((a) => (a.id === id ? { ...a, status: 'CANCELLED' as AppointmentStatus } : a)));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">{t.appointmentsTitle}</h1>
        <p className="mt-1 text-sm text-ink-500">{t.appointmentsSubtitle}</p>
      </div>

      <div className="glass-panel rounded-2xl p-2 flex flex-wrap gap-2">
        {(['UPCOMING', 'COMPLETED', 'CANCELLED'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              tab === t ? 'bg-accent-600 text-white shadow-soft' : 'bg-white text-ink-600 border border-ink-200 hover:bg-ink-50'
            }`}
          >
            {t.charAt(0) + t.slice(1).toLowerCase()}
            <span className="ml-1.5 text-xs opacity-70">
              {t === 'UPCOMING' ? appointments.filter((a) => a.status === 'CONFIRMED' || a.status === 'PENDING').length :
               t === 'COMPLETED' ? appointments.filter((a) => a.status === 'COMPLETED').length :
               appointments.filter((a) => a.status === 'CANCELLED' || a.status === 'REJECTED').length}
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<CalendarDays className="h-12 w-12" />}
          title={tab === 'UPCOMING' ? "No upcoming appointments" : tab === 'COMPLETED' ? "No completed appointments" : "No cancelled appointments"}
          description={tab === 'UPCOMING' ? "Book an appointment with a specialist to get started." : "Your appointments will appear here."}
          actionLabel={tab === 'UPCOMING' ? "Book Appointment" : undefined}
          actionTo={tab === 'UPCOMING' ? "/specialists" : undefined}
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((apt) => (
            <AppointmentCard key={apt.id} appointment={apt} onAction={(a) => handleAction(apt.id, a)} />
          ))}
        </div>
      )}
    </div>
  );
}
