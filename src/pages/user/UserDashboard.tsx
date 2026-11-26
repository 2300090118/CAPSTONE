import { Link } from 'react-router-dom';
import { CalendarDays, ClipboardList, Heart, Search, Stethoscope, UserRound } from 'lucide-react';
import AppointmentCard from '@/components/appointments/AppointmentCard';
import SpecialistCard from '@/components/specialists/SpecialistCard';
import { mockAppointments, mockSpecialists } from '@/mockData';
import { useAuth } from '@/context/AuthContext';
import { useOnboarding } from '@/context/OnboardingContext';

const mainActions = [
  {
    title: 'Describe a Problem',
    description: 'Tell us what you are experiencing and find the right specialist.',
    to: '/health-assessment',
    icon: Stethoscope,
    featured: true,
  },
  {
    title: 'Patient Details',
    description: 'Manage your personal and basic health information.',
    to: '/patient-details',
    icon: UserRound,
  },
  {
    title: 'Find Specialists',
    description: 'Browse healthcare and wellness specialists.',
    to: '/specialists',
    icon: Search,
  },
  {
    title: 'Appointments',
    description: 'View and manage your appointments.',
    to: '/appointments',
    icon: CalendarDays,
  },
  {
    title: 'Recommendations',
    description: 'View your latest specialist recommendations.',
    to: '/recommendations',
    icon: Heart,
  },
];

export default function UserDashboard() {
  const { user } = useAuth();
  const { healthAssessment, healthProfile } = useOnboarding();

  const upcomingAppointments = mockAppointments
    .filter((appointment) => appointment.status === 'CONFIRMED' || appointment.status === 'PENDING')
    .slice(0, 2);

  const suggestedSpecialists = mockSpecialists.slice(0, 2);

  const requiredPatientDetails = [
    healthProfile?.fullName || user?.name,
    healthProfile?.dateOfBirth || user?.dateOfBirth,
    healthProfile?.phone || user?.phone,
    healthProfile?.location,
    healthProfile?.height,
    healthProfile?.weight,
  ];

  const completedPatientDetails = requiredPatientDetails.filter(Boolean).length;
  const patientDetailsPercent = Math.round((completedPatientDetails / requiredPatientDetails.length) * 100);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">Welcome back, {user?.name?.split(' ')[0] || 'there'}</h1>
          <p className="mt-1 text-sm text-ink-500">If you are feeling a new pain or wellness issue, start with Describe a Problem.</p>
        </div>
        <Link to="/patient-details" className="card px-4 py-3 min-w-[220px]">
          <p className="text-xs text-ink-400">Patient Details Completion</p>
          <p className="text-lg font-bold text-accent-600 mt-1">{patientDetailsPercent}%</p>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {mainActions.map((action) => (
          <Link
            key={action.title}
            to={action.to}
            className={`card p-5 transition-all ${
              action.featured ? 'border-accent-300 ring-1 ring-accent-100 bg-accent-50/40' : 'hover:border-accent-200'
            }`}
          >
            <div className={`p-2.5 rounded-xl w-fit ${action.featured ? 'bg-accent-600 text-white' : 'bg-accent-50 text-accent-600'}`}>
              <action.icon className="h-5 w-5" />
            </div>
            <h2 className="mt-3 font-semibold text-ink-900">{action.title}</h2>
            <p className="mt-1 text-sm text-ink-500">{action.description}</p>
          </Link>
        ))}
      </div>

      {healthAssessment && (
        <div className="card p-5">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h3 className="font-semibold text-ink-900">Latest Problem Description</h3>
              <p className="mt-1 text-sm text-ink-600 line-clamp-2">{healthAssessment.mainConcern}</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-ink-500">
                <span className="badge bg-ink-100 text-ink-700">{healthAssessment.duration}</span>
                {typeof healthAssessment.painLevel === 'number' && (
                  <span className="badge bg-ink-100 text-ink-700">Severity {healthAssessment.painLevel}/10</span>
                )}
              </div>
            </div>
            <Link to="/recommendations" className="btn-primary text-sm">View Recommendation</Link>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-ink-900">Upcoming Appointments</h3>
            <Link to="/appointments" className="text-sm text-accent-600 hover:text-accent-700 font-medium">View all</Link>
          </div>
          <div className="space-y-4">
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((appointment) => <AppointmentCard key={appointment.id} appointment={appointment} />)
            ) : (
              <div className="card p-5 text-sm text-ink-500">No upcoming appointments.</div>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-ink-900">Suggested Specialists</h3>
            <Link to="/specialists" className="text-sm text-accent-600 hover:text-accent-700 font-medium">Browse all</Link>
          </div>
          <div className="space-y-4">
            {suggestedSpecialists.map((specialist) => (
              <SpecialistCard key={specialist.id} specialist={specialist} />
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5 flex items-start gap-3 bg-ink-50/60">
        <div className="p-2 rounded-lg bg-accent-50 text-accent-600">
          <ClipboardList className="h-4 w-4" />
        </div>
        <p className="text-sm text-ink-600">
          WellCare recommendations are based on the information you provide and are not a medical diagnosis.
          Always consult a qualified healthcare professional for diagnosis and treatment.
        </p>
      </div>
    </div>
  );
}
