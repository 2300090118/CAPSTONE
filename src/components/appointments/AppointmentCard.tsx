import type { Appointment } from '@/types';
import { Calendar, Clock, Video, Building2, Link2 } from 'lucide-react';
import Badge from '@/components/common/Badge';
import { Link } from 'react-router-dom';

const statusVariant: Record<string, 'default' | 'success' | 'warning' | 'error' | 'info' | 'accent'> = {
  PENDING: 'warning',
  CONFIRMED: 'success',
  COMPLETED: 'info',
  CANCELLED: 'error',
  REJECTED: 'error',
};

export default function AppointmentCard({ appointment, onAction }: { appointment: Appointment; onAction?: (action: string) => void }) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="flex items-start gap-4">
        {appointment.specialistAvatar && (
          <img src={appointment.specialistAvatar} alt={appointment.specialistName} className="h-12 w-12 rounded-xl object-cover" />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-ink-900 truncate">{appointment.specialistName}</h3>
            <Badge variant={statusVariant[appointment.status]}>{appointment.status}</Badge>
          </div>
          <p className="text-sm text-ink-500">{appointment.specialistType}</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2 text-ink-600">
          <Calendar className="h-4 w-4 text-ink-400" />
          {appointment.date}
        </div>
        <div className="flex items-center gap-2 text-ink-600">
          <Clock className="h-4 w-4 text-ink-400" />
          {appointment.time}
        </div>
        <div className="flex items-center gap-2 text-ink-600">
          {appointment.type === 'VIDEO' ? <Video className="h-4 w-4 text-ink-400" /> : <Building2 className="h-4 w-4 text-ink-400" />}
          {appointment.type === 'VIDEO' ? 'Video Consultation' : 'In-Person'}
        </div>
      </div>

      {appointment.notes && (
        <p className="mt-3 text-sm text-ink-600 bg-white/90 rounded-lg p-3">{appointment.notes}</p>
      )}

      {onAction && (
        <div className="mt-4 flex flex-wrap gap-2 pt-4 border-t border-ink-100">
          <Link to={`/appointments/${appointment.id}`} className="btn-secondary px-3 py-2 text-xs">
            View Details
          </Link>
          {appointment.status === 'CONFIRMED' && appointment.type === 'VIDEO' && (
            <Link to={`/consultation/${appointment.id}`} className="btn-primary px-3 py-2 text-xs">
              <Link2 className="h-3.5 w-3.5" /> Join Call
            </Link>
          )}
          {(appointment.status === 'CONFIRMED' || appointment.status === 'PENDING') && (
            <>
              <button onClick={() => onAction('reschedule')} className="btn-ghost px-3 py-2 text-xs">Reschedule</button>
              <button onClick={() => onAction('cancel')} className="btn-ghost px-3 py-2 text-xs text-red-600 hover:bg-red-50">Cancel</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
