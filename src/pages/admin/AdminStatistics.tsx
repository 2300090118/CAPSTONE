import { mockAdminStats } from '@/mockData';
import { ProgressChart, MultiSeriesChart, DistributionChart } from '@/components/charts/ProgressChart';
import DashboardCard from '@/components/dashboard/DashboardCard';
import { Users, CalendarDays, Stethoscope, ClipboardList } from 'lucide-react';

export default function AdminStatistics() {
  const regData = mockAdminStats.userRegistrations.map((d) => ({ date: d.month, count: d.count }));
  const aptData = mockAdminStats.appointments.map((d) => ({ date: d.month, count: d.count }));
  const activityData = mockAdminStats.monthlyActivity.map((d) => ({ date: d.month, users: d.users, appointments: d.appointments }));
  const distData = mockAdminStats.specialistDistribution.map((d) => ({ name: d.type, value: d.count }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Statistics</h1>
        <p className="mt-1 text-sm text-ink-500">Platform analytics and insights.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard title="Total Users" value={mockAdminStats.totalUsers.toLocaleString()} icon={<Users className="h-5 w-5" />} />
        <DashboardCard title="Specialists" value={mockAdminStats.totalSpecialists} icon={<Stethoscope className="h-5 w-5" />} />
        <DashboardCard title="Appointments" value={mockAdminStats.totalAppointments.toLocaleString()} icon={<CalendarDays className="h-5 w-5" />} />
        <DashboardCard title="Active Plans" value={mockAdminStats.activePlans} icon={<ClipboardList className="h-5 w-5" />} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">User Registrations</h3>
          <ProgressChart data={regData} xKey="date" yKey="count" type="area" height={260} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Appointments Trend</h3>
          <ProgressChart data={aptData} xKey="date" yKey="count" type="bar" height={260} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Monthly Activity</h3>
          <MultiSeriesChart data={activityData} xKey="date" series={[{ key: 'users', label: 'Users' }, { key: 'appointments', label: 'Appointments' }]} type="bar" height={260} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Specialist Distribution</h3>
          <DistributionChart data={distData} height={260} />
        </div>
      </div>
    </div>
  );
}
