import { Link } from 'react-router-dom';
import { Users, CalendarDays, ClipboardList, TrendingUp, MessageCircle } from 'lucide-react';
import DashboardCard from '@/components/dashboard/DashboardCard';
import AppointmentCard from '@/components/appointments/AppointmentCard';
import { mockPatients, mockAppointments } from '@/mockData';

export default function SpecialistDashboard() {
  const todayAppointments = mockAppointments.filter((a) => a.status === 'CONFIRMED').slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Dashboard</h1>
        <p className="mt-1 text-sm text-ink-500">Welcome back! Here's your practice overview.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard title="Total Patients" value={mockPatients.length} icon={<Users className="h-5 w-5" />} subtitle="active" />
        <DashboardCard title="Today's Appointments" value={todayAppointments.length} icon={<CalendarDays className="h-5 w-5" />} subtitle="scheduled" />
        <DashboardCard title="Active Plans" value={12} icon={<ClipboardList className="h-5 w-5" />} subtitle="in progress" />
        <DashboardCard title="Rating" value="4.7" icon={<TrendingUp className="h-5 w-5" />} subtitle="from 156 reviews" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-ink-900">Today's Appointments</h3>
          <Link to="/specialist/appointments" className="text-sm text-accent-600 hover:text-accent-700 font-medium">View All</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {todayAppointments.map((apt) => <AppointmentCard key={apt.id} appointment={apt} />)}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-ink-900">Recent Patients</h3>
          <Link to="/specialist/patients" className="text-sm text-accent-600 hover:text-accent-700 font-medium">View All</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockPatients.slice(0, 3).map((p) => (
            <Link key={p.id} to={`/specialist/patients/${p.id}`} className="card p-5 hover:shadow-elevated hover:border-accent-300 transition-all">
              <div className="flex items-center gap-3">
                <img src={p.avatarUrl} alt={p.name} className="h-12 w-12 rounded-xl object-cover" />
                <div>
                  <p className="font-medium text-ink-900">{p.name}</p>
                  <p className="text-xs text-ink-500">{p.goal}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-ink-500">{p.currentPlan}</span>
                <span className="font-medium text-accent-600">{p.progress}%</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
