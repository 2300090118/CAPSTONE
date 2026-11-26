import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck2, HeartPulse, MessageSquareText, ShieldAlert, Stethoscope, UserCheck2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { mockSpecialists } from '@/mockData';
import SpecialistCard from '@/components/specialists/SpecialistCard';

const workflowIcons = [MessageSquareText, HeartPulse, UserCheck2, CalendarCheck2];

export default function LandingPage() {
  const { t } = useLanguage();
  const topSpecialists = mockSpecialists.slice(0, 3);

  return (
    <div className="pb-16">
      <section className="section pt-10 sm:pt-16">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5 animate-fade-in">
            <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-accent-50 text-accent-700">
              <Stethoscope className="h-3.5 w-3.5" /> Patient-first healthcare navigation
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-900 leading-tight">{t.heroTitle}</h1>
            <p className="text-base sm:text-lg text-ink-600 leading-relaxed max-w-xl">{t.heroSubtitle}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/health-assessment" className="btn-primary text-base px-6 py-3">
                {t.heroPrimaryCta} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/specialists" className="btn-secondary text-base px-6 py-3">
                {t.heroSecondaryCta}
              </Link>
            </div>
            <div className="glass-panel rounded-2xl p-4 flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-amber-600 mt-0.5" />
              <p className="text-sm text-ink-700">{t.disclaimer}</p>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-5 sm:p-6 animate-fade-in">
            <h2 className="font-bold text-ink-900 text-lg">{t.workflowTitle}</h2>
            <div className="mt-4 grid grid-cols-1 gap-3">
              {[t.workflowStep1, t.workflowStep2, t.workflowStep3, t.workflowStep4].map((label, index) => {
                const Icon = workflowIcons[index];
                return (
                  <div key={label} className="rounded-xl bg-white/90 border border-white/80 p-3 flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-accent-600 text-white flex items-center justify-center text-sm font-bold">{index + 1}</div>
                    <Icon className="h-4.5 w-4.5 text-accent-700" />
                    <p className="text-sm text-ink-700">{label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section mt-12" id="how-it-works">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <h3 className="text-xl font-bold text-ink-900">BASED ON WHAT YOU TELL US</h3>
          <p className="mt-2 text-ink-600">WellCare suggests specialists based on your symptom description, severity, and timeline, then explains why each match is shown.</p>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {topSpecialists.map((specialist) => (
              <SpecialistCard key={specialist.id} specialist={specialist} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
