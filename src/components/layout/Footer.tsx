import { Link } from 'react-router-dom';
import { HeartPulse, Twitter, Linkedin, Facebook } from 'lucide-react';

const footerSections = [
  {
    title: 'Platform',
    links: [
      { label: 'Find Specialists', to: '/specialists' },
      { label: 'Appointments', to: '/appointments' },
      { label: 'Health Tracking', to: '/progress' },
      { label: 'Personalized Plans', to: '/plans' },
      { label: 'Progress', to: '/progress' },
    ],
  },
  {
    title: 'Professionals',
    links: [
      { label: 'Doctors', to: '/specialists?type=DOCTOR' },
      { label: 'Physiotherapists', to: '/specialists?type=PHYSIOTHERAPIST' },
      { label: 'Nutritionists', to: '/specialists?type=NUTRITIONIST' },
      { label: 'Gym Trainers', to: '/specialists?type=GYM_TRAINER' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/#about' },
      { label: 'Contact', to: '/#contact' },
      { label: 'Privacy', to: '/#privacy' },
      { label: 'Terms', to: '/#terms' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Login', to: '/login' },
      { label: 'Register', to: '/register' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-200">
      <div className="section py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-lg bg-accent-600 text-white">
                <HeartPulse className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white">WellCare</span>
            </Link>
            <p className="text-sm text-ink-400 max-w-xs">Your Health. Your Coach. Your Care.</p>
            <p className="mt-3 text-sm text-ink-400 max-w-xs">Connect with trusted healthcare and wellness professionals, follow personalized plans, and track your progress — all in one place.</p>
            <div className="mt-4 flex items-center gap-3">
              <a href="#" className="p-2 rounded-lg bg-ink-900 hover:bg-ink-800 transition-colors" aria-label="Twitter"><Twitter className="h-4 w-4" /></a>
              <a href="#" className="p-2 rounded-lg bg-ink-900 hover:bg-ink-800 transition-colors" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
              <a href="#" className="p-2 rounded-lg bg-ink-900 hover:bg-ink-800 transition-colors" aria-label="Facebook"><Facebook className="h-4 w-4" /></a>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-white mb-3">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-ink-400 hover:text-accent-400 transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-ink-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-500">© 2026 WellCare. All rights reserved.</p>
          <p className="text-xs text-ink-500">Demo platform — not a real medical service.</p>
        </div>
      </div>
    </footer>
  );
}
