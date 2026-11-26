import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, HeartPulse, ChevronRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import NotificationBell from '@/components/common/NotificationBell';
import LanguageSelector from '@/components/common/LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: t.navHome, to: '/' },
    { label: t.navSpecialists, to: '/specialists' },
    { label: t.navServices, to: '/#services' },
    { label: t.navHowItWorks, to: '/#how-it-works' },
    { label: t.navAbout, to: '/#about' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (to: string) => {
    if (to.startsWith('/#')) {
      const id = to.slice(2);
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const dashboardLink = user?.role === 'ADMIN' ? '/admin' : user?.role === 'USER' ? '/dashboard' : '/specialist/dashboard';

  return (
    <div className="min-h-screen bg-ink-50 flex flex-col">
      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'glass-navbar border-b border-white/70' : 'bg-transparent'}`}>
        <div className="section">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-accent-600 text-white">
                <HeartPulse className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-ink-900 tracking-tight">WellCare</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.to}
                  onClick={() => handleNavClick(link.to)}
                  className="px-3 py-2 text-sm font-medium text-ink-600 hover:text-accent-700 transition-colors rounded-lg hover:bg-ink-50"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <LanguageSelector compact />
              {isAuthenticated ? (
                <>
                  <NotificationBell />
                  <Link to={dashboardLink} className="btn-secondary text-sm">{t.navDashboard}</Link>
                  <button onClick={handleLogout} className="btn-ghost text-sm">{t.navLogout}</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-ghost text-sm">{t.navLogin}</Link>
                  <Link to="/register" className="btn-primary text-sm">{t.navGetStarted}</Link>
                </>
              )}
            </div>

            <button className="md:hidden p-2 rounded-lg text-ink-600 hover:bg-ink-100" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-ink-100 bg-white animate-fade-in">
            <div className="section py-4 space-y-1">
              <div className="px-3 py-1">
                <LanguageSelector compact />
              </div>
              {navLinks.map((link) => (
                <button
                  key={link.to}
                  onClick={() => handleNavClick(link.to)}
                  className="block w-full text-left px-3 py-2 text-sm font-medium text-ink-600 hover:bg-ink-50 rounded-lg"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3 border-t border-ink-100 flex flex-col gap-2">
                {isAuthenticated ? (
                  <>
                    <Link to={dashboardLink} className="btn-secondary text-sm">{t.navDashboard}</Link>
                    <button onClick={handleLogout} className="btn-ghost text-sm">{t.navLogout}</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="btn-secondary text-sm">{t.navLogin}</Link>
                    <Link to="/register" className="btn-primary text-sm">{t.navGetStarted} <ChevronRight className="h-4 w-4" /></Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}
