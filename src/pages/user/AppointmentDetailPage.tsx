import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Video, Building2, MessageCircle, XCircle } from 'lucide-react';
import { mockAppointments } from '@/mockData';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';

const statusVariant: Record<string, 'default' | 'success' | 'warning' | 'error' | 'info'> = {
  PENDING: 'warning',
  CONFIRMED: 'success',
  COMPLETED: 'info',
  CANCELLED: 'error',
  REJECTED: 'error',
};

export default function AppointmentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const appointment = mockAppointments.find((a) => a.id === Number(id));

  if (!appointment) {
    return (
      <EmptyState
        title="Appointment not found"
        description="This appointment may have been removed."
        actionLabel="Back to Appointments"
        actionTo="/appointments"
      />
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/appointments" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-accent-600">
        <ArrowLeft className="h-4 w-4" /> Back to Appointments
      </Link>

      <div className="card p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            {appointment.specialistAvatar && (
              <img src={appointment.specialistAvatar} alt={appointment.specialistName} className="h-16 w-16 rounded-2xl object-cover" />
            )}
            <div>
              <h1 className="text-xl font-bold text-ink-900">{appointment.specialistName}</h1>
              <p className="text-sm text-ink-500">{appointment.specialistType}</p>
              <Badge variant={statusVariant[appointment.status]} className="mt-2">{appointment.status}</Badge>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-ink-50">
            <Calendar className="h-5 w-5 text-accent-600" />
            <div>
              <p className="text-xs text-ink-400">Date</p>
              <p className="font-medium text-ink-900">{appointment.date}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-ink-50">
            <Clock className="h-5 w-5 text-accent-600" />
            <div>
              <p className="text-xs text-ink-400">Time</p>
              <p className="font-medium text-ink-900">{appointment.time}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-ink-50">
            {appointment.type === 'VIDEO' ? <Video className="h-5 w-5 text-accent-600" /> : <Building2 className="h-5 w-5 text-accent-600" />}
            <div>
              <p className="text-xs text-ink-400">Consultation Type</p>
              <p className="font-medium text-ink-900">{appointment.type === 'VIDEO' ? 'Video Consultation' : 'In-Person'}</p>
            </div>
          </div>
        </div>

        {appointment.notes && (
          <div className="mt-4 p-4 rounded-xl bg-ink-50">
            <p className="text-xs text-ink-400 mb-1">Notes</p>
            <p className="text-sm text-ink-600">{appointment.notes}</p>
          </div>
        )}

        {appointment.reason && (
          <div className="mt-4 p-4 rounded-xl bg-ink-50">
            <p className="text-xs text-ink-400 mb-1">Reason</p>
            <p className="text-sm text-ink-600">{appointment.reason}</p>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2 pt-6 border-t border-ink-100">
          {appointment.status === 'CONFIRMED' && appointment.type === 'VIDEO' && (
            <Link to={`/consultation/${appointment.id}`} className="btn-primary">
              <Video className="h-4 w-4" /> Join Video Call
            </Link>
          )}
          <Link to="/messages" className="btn-secondary">
            <MessageCircle className="h-4 w-4" /> Message Specialist
          </Link>
          {(appointment.status === 'CONFIRMED' || appointment.status === 'PENDING') && (
            <button
              onClick={() => navigate('/appointments')}
              className="btn-ghost text-red-600 hover:bg-red-50"
            >
              <XCircle className="h-4 w-4" /> Cancel Appointment
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
