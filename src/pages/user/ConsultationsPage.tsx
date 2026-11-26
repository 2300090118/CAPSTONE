import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Video, Calendar, Clock, ArrowRight, FileText } from 'lucide-react';
import { mockAppointments } from '@/mockData';
import Badge from '@/components/common/Badge';
import EmptyState from '@/components/common/EmptyState';
import { useLanguage } from '@/context/LanguageContext';

export default function ConsultationsPage() {
  const { t } = useLanguage();
  const consultations = mockAppointments.filter((a) => a.type === 'VIDEO' && (a.status === 'CONFIRMED' || a.status === 'COMPLETED'));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">{t.consultationsTitle}</h1>
        <p className="mt-1 text-sm text-ink-500">{t.consultationsSubtitle}</p>
      </div>

      {consultations.length === 0 ? (
        <EmptyState
          icon={<Video className="h-12 w-12" />}
          title="No consultations yet"
          description="Book an appointment with a specialist to start a video consultation."
          actionLabel="Find Specialists"
          actionTo="/specialists"
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {consultations.map((apt) => (
            <div key={apt.id} className="glass-panel rounded-2xl p-5">
              <div className="flex items-start gap-4">
                {apt.specialistAvatar && <img src={apt.specialistAvatar} alt={apt.specialistName} className="h-14 w-14 rounded-xl object-cover" />}
                <div className="flex-1">
                  <h3 className="font-semibold text-ink-900">{apt.specialistName}</h3>
                    <p className="text-sm text-ink-500">{apt.specialistType.replace(/_/g, ' ')}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-ink-500">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {apt.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {apt.time}</span>
                  </div>
                </div>
                <Badge variant={apt.status === 'CONFIRMED' ? 'success' : 'info'}>{apt.status}</Badge>
              </div>
              <div className="mt-4 flex gap-2 pt-4 border-t border-ink-100">
                {apt.status === 'CONFIRMED' && (
                  <Link to={`/consultation/${apt.id}`} className="btn-primary px-3 py-2 text-xs">
                    <Video className="h-3.5 w-3.5" /> Join Consultation
                  </Link>
                )}
                {apt.status === 'COMPLETED' && (
                  <Link to={`/appointments/${apt.id}`} className="btn-secondary px-3 py-2 text-xs">
                    <FileText className="h-3.5 w-3.5" /> View Summary
                  </Link>
                )}
                <Link to={`/specialists/${apt.specialistId}`} className="btn-ghost px-3 py-2 text-xs">
                  View Profile <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
