import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard, User, Search, CalendarDays, ClipboardList,
  Dumbbell, Apple, Activity, TrendingUp, MessageCircle, Bell,
  Settings, LogOut, HeartPulse, Menu, X, ChevronLeft, Heart,
  FileText, Stethoscope, Video,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import NotificationBell from '@/components/common/NotificationBell';
import LanguageSelector from '@/components/common/LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

export default function UserLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const userNav: NavItem[] = [
    { label: t.navDashboard, to: '/dashboard', icon: LayoutDashboard },
    { label: t.navPatientDetails, to: '/patient-details', icon: FileText },
    { label: t.navDescribeProblem, to: '/health-assessment', icon: Stethoscope },
    { label: t.navFindSpecialists, to: '/specialists', icon: Search },
    { label: t.navRecommendations, to: '/recommendations', icon: Heart },
    { label: t.navAppointments, to: '/appointments', icon: CalendarDays },
    { label: t.navConsultations, to: '/consultations', icon: Video },
    { label: 'My Plan', to: '/plans', icon: ClipboardList },
    { label: 'Workouts', to: '/workouts', icon: Dumbbell },
    { label: 'Nutrition', to: '/nutrition', icon: Apple },
    { label: 'Physiotherapy', to: '/physiotherapy', icon: Activity },
    { label: 'Progress', to: '/progress', icon: TrendingUp },
    { label: 'Messages', to: '/messages', icon: MessageCircle },
    { label: 'Notifications', to: '/notifications', icon: Bell },
    { label: 'Profile', to: '/profile', icon: User },
    { label: 'Settings', to: '/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-ink-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-shrink-0 glass-panel border-r border-white/70 flex-col fixed inset-y-0 left-0 z-30">
        <SidebarContent user={user} nav={userNav} location={location} onLogout={handleLogout} logoutLabel={t.navLogout} />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 glass-panel border-r border-white/70 flex flex-col animate-slide-in">
            <SidebarContent user={user} nav={userNav} location={location} onLogout={handleLogout} logoutLabel={t.navLogout} />
          </aside>
        </div>
      )}

      <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-20 glass-navbar h-14 flex items-center justify-between px-4">
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg text-ink-600 hover:bg-ink-100" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="p-1 rounded-lg bg-accent-600 text-white"><HeartPulse className="h-4 w-4" /></div>
            <span className="font-bold text-ink-900">WellCare</span>
          </Link>
          <NotificationBell />
        </header>

        {/* Desktop Top Bar */}
        <header className="hidden lg:flex sticky top-0 z-20 glass-navbar h-14 items-center justify-between px-6">
          <div className="flex items-center gap-2 text-sm text-ink-500">
            <Link to="/dashboard" className="hover:text-accent-600">{t.navDashboard}</Link>
            <ChevronLeft className="h-3 w-3 rotate-180" />
            <span className="text-ink-800 font-medium capitalize">{location.pathname.split('/').pop() || 'Home'}</span>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSelector compact />
            <NotificationBell />
            <div className="flex items-center gap-2">
              <img src={user?.avatarUrl || `https://i.pravatar.cc/100?img=14`} alt={user?.name} className="h-8 w-8 rounded-full object-cover" />
              <div className="text-sm">
                <p className="font-medium text-ink-800">{user?.name}</p>
                <p className="text-xs text-ink-400">{user?.email}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

function SidebarContent({ user, nav, location, onLogout, logoutLabel }: { user: any; nav: NavItem[]; location: any; onLogout: () => void; logoutLabel: string }) {
  return (
    <>
      <div className="h-14 flex items-center justify-between gap-2 px-5 border-b border-white/70">
        <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-accent-600 text-white"><HeartPulse className="h-5 w-5" /></div>
        <span className="text-lg font-bold text-ink-900">WellCare</span>
        </div>
        <LanguageSelector compact />
      </div>
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {nav.map((item) => {
          const active = location.pathname === item.to || (item.to !== '/dashboard' && location.pathname.startsWith(item.to));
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
          {logoutLabel}
        </button>
      </div>
    </>
  );
}
