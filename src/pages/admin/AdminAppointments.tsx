import { useState, useMemo } from 'react';
import AppointmentCard from '@/components/appointments/AppointmentCard';
import EmptyState from '@/components/common/EmptyState';
import { mockAppointments } from '@/mockData';
import type { AppointmentStatus } from '@/types';

const statusFilters: ('ALL' | AppointmentStatus)[] = ['ALL', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'];

export default function AdminAppointments() {
  const [filter, setFilter] = useState<'ALL' | AppointmentStatus>('ALL');

  const filtered = useMemo(() => {
    if (filter === 'ALL') return mockAppointments;
    return mockAppointments.filter((a) => a.status === filter);
  }, [filter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">All Appointments</h1>
        <p className="mt-1 text-sm text-ink-500">View and manage all platform appointments.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {statusFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === f ? 'bg-accent-600 text-white' : 'bg-white text-ink-600 border border-ink-200 hover:bg-ink-50'
            }`}
          >
            {f === 'ALL' ? 'All' : f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No appointments found" description="There are no appointments in this category." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((apt) => <AppointmentCard key={apt.id} appointment={apt} />)}
        </div>
      )}
    </div>
  );
}
