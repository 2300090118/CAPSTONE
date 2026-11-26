import { Link } from 'react-router-dom';
import NearbyHealthcareFinder from '@/components/healthcare/NearbyHealthcareFinder';
import { useOnboarding } from '@/context/OnboardingContext';
import { getRecommendations } from '@/utils/recommendationEngine';
import type { HealthAssessment } from '@/types';

export default function NearbyHealthcarePage() {
  const { healthAssessment, healthProfile } = useOnboarding();
  const fallback: HealthAssessment = {
    userId: 1,
    mainConcern: 'General wellness',
    concerns: ['general_wellness'],
    severity: 'MILD',
    duration: '1-4 weeks',
    frequency: '',
    makesBetter: '',
    makesWorse: '',
    previousTreatment: '',
    consultedBefore: false,
    additionalInfo: '',
    createdAt: new Date().toISOString(),
  };
  const specialist = getRecommendations(healthAssessment || fallback, healthProfile || undefined)[0]?.specialist;

  return (
    <div className="min-h-screen bg-ink-50 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <Link to="/recommendations" className="text-sm font-medium text-accent-700">Back to Recommendations</Link>
        <NearbyHealthcareFinder specialist={specialist} />
      </div>
    </div>
  );
}
