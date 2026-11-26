import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard, Users, CalendarDays, ClipboardList,
  MessageCircle, User, Bell, LogOut, HeartPulse, Menu,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import NotificationBell from '@/components/common/NotificationBell';

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

const specialistNav: NavItem[] = [
  { label: 'Dashboard', to: '/specialist/dashboard', icon: LayoutDashboard },
  { label: 'Patients', to: '/specialist/patients', icon: Users },
  { label: 'Appointments', to: '/specialist/appointments', icon: CalendarDays },
  { label: 'Plans', to: '/specialist/plans', icon: ClipboardList },
  { label: 'Messages', to: '/specialist/messages', icon: MessageCircle },
  { label: 'Profile', to: '/specialist/profile', icon: User },
  { label: 'Notifications', to: '/notifications', icon: Bell },
];

export default function SpecialistLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-ink-50 flex">
      <aside className="hidden lg:flex w-64 flex-shrink-0 bg-white border-r border-ink-200 flex-col fixed inset-y-0 left-0 z-30">
        <SidebarContent user={user} nav={specialistNav} location={location} onLogout={handleLogout} />
      </aside>

      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-white border-r border-ink-200 flex flex-col animate-slide-in">
            <SidebarContent user={user} nav={specialistNav} location={location} onLogout={handleLogout} />
          </aside>
        </div>
      )}

      <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-20 bg-white border-b border-ink-200 h-14 flex items-center justify-between px-4">
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg text-ink-600 hover:bg-ink-100" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
          <Link to="/specialist/dashboard" className="flex items-center gap-2">
            <div className="p-1 rounded-lg bg-accent-600 text-white"><HeartPulse className="h-4 w-4" /></div>
            <span className="font-bold text-ink-900">WellCare</span>
          </Link>
          <NotificationBell />
        </header>

        <header className="hidden lg:flex sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-ink-200 h-14 items-center justify-between px-6">
          <div className="text-sm font-medium text-ink-800 capitalize">{location.pathname.split('/').pop()}</div>
          <div className="flex items-center gap-3">
            <NotificationBell />
            <div className="flex items-center gap-2">
              <img src={user?.avatarUrl || `https://i.pravatar.cc/100?img=14`} alt={user?.name} className="h-8 w-8 rounded-full object-cover" />
              <div className="text-sm">
                <p className="font-medium text-ink-800">{user?.name}</p>
                <p className="text-xs text-ink-400">Specialist</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

function SidebarContent({ user, nav, location, onLogout }: { user: any; nav: NavItem[]; location: any; onLogout: () => void }) {
  return (
    <>
      <div className="h-14 flex items-center gap-2 px-5 border-b border-ink-100">
        <div className="p-1.5 rounded-lg bg-accent-600 text-white"><HeartPulse className="h-5 w-5" /></div>
        <span className="text-lg font-bold text-ink-900">WellCare</span>
      </div>
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {nav.map((item) => {
          const active = location.pathname === item.to || (item.to !== '/specialist/dashboard' && location.pathname.startsWith(item.to));
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active ? 'bg-accent-50 text-accent-700' : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
              }`}
            >
              <item.icon className="h-4.5 w-4.5 flex-shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-ink-100">
        <button onClick={onLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors w-full">
          <LogOut className="h-4.5 w-4.5" />
          Logout
        </button>
      </div>
    </>
  );
}
