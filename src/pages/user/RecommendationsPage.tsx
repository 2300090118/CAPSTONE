import { Component, lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, BadgeCheck, Video, Building2, Briefcase, Calendar, ChevronDown, ChevronUp, Info } from 'lucide-react';
import Badge from '@/components/common/Badge';
import { useOnboarding } from '@/context/OnboardingContext';
import { useLanguage } from '@/context/LanguageContext';
import { getRecommendations } from '@/utils/recommendationEngine';
import type { HealthAssessment, Specialist } from '@/types';

const NearbyHealthcareFinder = lazy(() => import('@/components/healthcare/NearbyHealthcareFinder'));

function DeferredNearbyHealthcareFinder({ specialist }: { specialist: NonNullable<ReturnType<typeof getRecommendations>[number]['specialist']> }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldLoad) return;
    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldLoad(true);
        observer.disconnect();
      }
    }, { rootMargin: '320px 0px' });
    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return shouldLoad ? <Suspense fallback={<div className="mt-8 border-t border-ink-200 pt-8 text-sm text-ink-600">Loading nearby healthcare...</div>}><NearbyHealthcareFinder specialist={specialist} /></Suspense> : <div ref={sectionRef} className="mt-8 min-h-12" aria-hidden="true" />;
}

class NearbyHealthcareBoundary extends Component<{ specialist: Specialist }, { hasError: boolean; attempt: number }> {
  state = { hasError: false, attempt: 0 };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <div className="mt-8 border-t border-ink-200 pt-8"><div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800" role="alert"><p>Unable to complete nearby healthcare search.</p><div className="mt-3 flex flex-wrap gap-3"><button type="button" onClick={() => this.setState((state) => ({ hasError: false, attempt: state.attempt + 1 }))} className="font-semibold underline">Try Again</button><Link to="/specialists" className="font-semibold underline">Continue Online</Link></div></div></div>;
    }
    return <DeferredNearbyHealthcareFinder key={this.state.attempt} specialist={this.props.specialist} />;
  }
}

function buildRecommendationReason(assessment: HealthAssessment | null): string {
  if (!assessment) {
    return 'This recommendation was generated from your latest available information.';
  }

  const reasons: string[] = [];

  if (assessment.mainConcern) reasons.push('your main problem description');
  if (assessment.symptoms) reasons.push('reported symptoms');
  if (assessment.location) reasons.push('problem location');
  if (assessment.concerns.length > 0) reasons.push('selected concern categories');
  if (typeof assessment.painLevel === 'number') reasons.push(`severity level (${assessment.painLevel}/10)`);
  if (assessment.duration) reasons.push(`duration (${assessment.duration})`);

  if (reasons.length === 0) {
    return 'This recommendation was generated from your latest available information.';
  }

  return `This recommendation uses ${reasons.join(', ')}.`;
}

export default function RecommendationsPage() {
  const { healthAssessment, healthProfile } = useOnboarding();
  const { t } = useLanguage();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const recommendations = useMemo(() => {
    if (healthAssessment) {
      return getRecommendations(healthAssessment, healthProfile || undefined);
    }
    const fallback: HealthAssessment = {
      userId: 1, mainConcern: 'General wellness', concerns: ['general_wellness'], severity: 'MILD',
      duration: '1-4 weeks', frequency: '', makesBetter: '', makesWorse: '', previousTreatment: '',
      consultedBefore: false, additionalInfo: '', createdAt: new Date().toISOString(),
    };
    return getRecommendations(fallback, healthProfile || undefined);
  }, [healthAssessment, healthProfile]);

  const bestMatch = recommendations[0];
  const others = recommendations.slice(1, 4);
  const reasonSummary = buildRecommendationReason(healthAssessment);

  if (healthAssessment?.consistencyStatus === 'needs_clarification') {
    return (
      <div className="max-w-2xl mx-auto glass-panel rounded-3xl p-8">
        <h1 className="text-2xl font-bold text-ink-900">{t.inputCheck}</h1>
        <p className="mt-3 text-ink-700">{t.mismatchTitle}</p>
        <Link to="/health-assessment" className="btn-primary mt-6 inline-flex">{t.problemContinue}</Link>
      </div>
    );
  }

  if (healthAssessment?.needsImmediateHelp) {
    return (
      <div className="max-w-2xl mx-auto glass-panel rounded-3xl border border-red-200 bg-red-50 p-8" role="alert">
        <h1 className="text-2xl font-bold text-red-900">Please seek urgent professional medical care or contact local emergency services.</h1>
        <p className="mt-3 text-red-800">WellCare does not diagnose emergencies.</p>
        <Link to="/health-assessment" className="btn-secondary mt-6 inline-flex">Return to Assessment</Link>
      </div>
    );
  }

  const typeLabels: Record<string, string> = {
    DOCTOR: 'Doctor', PHYSIOTHERAPIST: 'Physiotherapist', SPORTS_PHYSIOTHERAPIST: 'Sports Physiotherapist',
    REHABILITATION_SPECIALIST: 'Rehabilitation Specialist', NUTRITIONIST: 'Nutritionist',
    CLINICAL_NUTRITIONIST: 'Clinical Nutritionist', GYM_TRAINER: 'Gym Trainer', PERSONAL_TRAINER: 'Personal Trainer',
    STRENGTH_COACH: 'Strength & Conditioning Coach', YOGA_MOBILITY_COACH: 'Yoga & Mobility Coach',
    WELLNESS_CONSULTANT: 'Wellness Consultant', SLEEP_COACH: 'Sleep & Recovery Coach',
    POSTURE_SPECIALIST: 'Posture & Ergonomics Specialist', MENTAL_WELLNESS_COACH: 'Mental Wellness Coach',
    SENIOR_WELLNESS_SPECIALIST: 'Senior Wellness Specialist', PREVENTIVE_WELLNESS_CONSULTANT: 'Preventive Wellness Consultant',
    CORPORATE_WELLNESS_CONSULTANT: 'Corporate Wellness Consultant',
  };

  const renderSpecialistCard = (rec: typeof recommendations[0], isBest: boolean) => {
    const s = rec.specialist;
    return (
      <div key={s.id} className={`card p-5 ${isBest ? 'border-accent-300 ring-1 ring-accent-100' : ''}`}>
        {isBest && (
          <div className="mb-3">
            <Badge variant="accent">Best Match</Badge>
          </div>
        )}
        <div className="flex items-start gap-4">
          <img src={s.avatarUrl} alt={s.name} className="h-16 w-16 rounded-xl object-cover" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="font-semibold text-ink-900 truncate">{s.name}</h3>
              {s.verified && <BadgeCheck className="h-4 w-4 text-accent-600 flex-shrink-0" />}
            </div>
            <p className="text-sm text-ink-500">{typeLabels[s.type] || s.type}</p>
            <p className="text-sm font-medium text-ink-700 mt-0.5">{s.specialization}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className={`text-2xl font-bold ${isBest ? 'text-accent-600' : 'text-ink-700'}`}>{rec.matchScore}%</p>
            <p className="text-xs text-ink-400">match</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-500">
          <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" /> {s.rating} ({s.reviewCount})</span>
          <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" /> {s.experienceYears} yrs</span>
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {s.location}</span>
          <span className="font-medium text-ink-700">₹{s.consultationFee}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {s.onlineConsultation && <Badge variant="info"><Video className="h-3 w-3" /> Online</Badge>}
          {s.inPerson && <Badge variant="default"><Building2 className="h-3 w-3" /> In-Person</Badge>}
          {s.availableToday && <Badge variant="success">Available Today</Badge>}
        </div>

        <button
          onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
          className="mt-4 flex items-center gap-1 text-sm text-accent-600 hover:text-accent-700 font-medium"
        >
          <Info className="h-3.5 w-3.5" /> {t.whySpecialist}
          {expandedId === s.id ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
        {expandedId === s.id && (
          <div className="mt-3 p-3 rounded-xl bg-accent-50/50 space-y-1.5 animate-fade-in">
            {rec.reasons.map((r, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-ink-600">
                <span className="text-accent-600">&#10003;</span> {r}
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex gap-2 pt-4 border-t border-ink-100">
          <Link to={`/specialists/${s.id}`} className="btn-secondary px-3 py-2 text-xs">{t.viewProfile}</Link>
          <Link to={`/book/${s.id}`} className="btn-primary px-3 py-2 text-xs"><Calendar className="h-3.5 w-3.5" /> {t.bookConsultation}</Link>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-ink-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 glass-panel rounded-2xl p-5 sm:p-6">
          <h1 className="text-2xl font-bold text-ink-900">{t.recommendationsTitle}</h1>
          <p className="mt-2 text-sm text-ink-600">{t.recommendationsBased}</p>
          {bestMatch && (
            <p className="mt-2 text-sm text-ink-600">
              {t.basedOnYourInformation}
            </p>
          )}
          <p className="mt-2 text-sm text-ink-500">{reasonSummary}</p>
        </div>

        {bestMatch && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-ink-500 uppercase tracking-wide mb-3">{t.recommendedSpecialist}</h2>
            {renderSpecialistCard(bestMatch, true)}
          </div>
        )}

        {others.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-ink-500 uppercase tracking-wide mb-3">{t.otherSpecialists}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {others.map((rec) => renderSpecialistCard(rec, false))}
            </div>
          </div>
        )}

        {bestMatch && <NearbyHealthcareBoundary specialist={bestMatch.specialist} />}

        <div className="mt-8 p-4 rounded-xl bg-ink-50 border border-ink-100 text-center">
          <p className="text-sm text-ink-500">{t.disclaimer}</p>
          <Link to="/specialists" className="mt-3 inline-block text-sm text-accent-600 hover:text-accent-700 font-medium">{t.browseAllSpecialists} →</Link>
        </div>
      </div>
    </div>
  );
}
