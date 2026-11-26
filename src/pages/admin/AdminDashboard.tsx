import { Link } from 'react-router-dom';
import { Users, Stethoscope, CalendarDays, ClipboardList, TrendingUp, ArrowRight } from 'lucide-react';
import DashboardCard from '@/components/dashboard/DashboardCard';
import { mockAdminStats } from '@/mockData';
import { ProgressChart, DistributionChart } from '@/components/charts/ProgressChart';

export default function AdminDashboard() {
  const regData = mockAdminStats.userRegistrations.map((d) => ({ date: d.month, count: d.count }));
  const aptData = mockAdminStats.appointments.map((d) => ({ date: d.month, count: d.count }));
  const distData = mockAdminStats.specialistDistribution.map((d) => ({ name: d.type, value: d.count }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-ink-500">Platform overview and key metrics.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard title="Total Users" value={mockAdminStats.totalUsers.toLocaleString()} icon={<Users className="h-5 w-5" />} trend={{ value: '+12%', positive: true }} />
        <DashboardCard title="Specialists" value={mockAdminStats.totalSpecialists} icon={<Stethoscope className="h-5 w-5" />} />
        <DashboardCard title="Appointments" value={mockAdminStats.totalAppointments.toLocaleString()} icon={<CalendarDays className="h-5 w-5" />} trend={{ value: '+8%', positive: true }} />
        <DashboardCard title="Active Plans" value={mockAdminStats.activePlans} icon={<ClipboardList className="h-5 w-5" />} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">User Registrations</h3>
          <ProgressChart data={regData} xKey="date" yKey="count" type="area" height={240} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Appointments Over Time</h3>
          <ProgressChart data={aptData} xKey="date" yKey="count" type="bar" height={240} />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Specialist Distribution</h3>
          <DistributionChart data={distData} height={240} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Pending Approvals</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-500">Pending Appointments</span>
              <span className="font-semibold text-amber-600">{mockAdminStats.pendingAppointments}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-500">Completed</span>
              <span className="font-semibold text-green-600">{mockAdminStats.completedAppointments.toLocaleString()}</span>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <Link to="/admin/users" className="flex items-center justify-between p-3 rounded-xl hover:bg-ink-50 transition-colors text-sm">
              <span className="text-ink-700">Manage Users</span>
              <ArrowRight className="h-4 w-4 text-ink-400" />
            </Link>
            <Link to="/admin/specialists" className="flex items-center justify-between p-3 rounded-xl hover:bg-ink-50 transition-colors text-sm">
              <span className="text-ink-700">Manage Specialists</span>
              <ArrowRight className="h-4 w-4 text-ink-400" />
            </Link>
            <Link to="/admin/statistics" className="flex items-center justify-between p-3 rounded-xl hover:bg-ink-50 transition-colors text-sm">
              <span className="text-ink-700">View Statistics</span>
              <ArrowRight className="h-4 w-4 text-ink-400" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
