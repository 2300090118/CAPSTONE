import type { Specialist, Recommendation, HealthAssessment, HealthProfile } from '@/types';
import { mockSpecialists } from '@/mockData';

const concernToSpecialistType: Record<string, string[]> = {
  back_pain: ['PHYSIOTHERAPIST', 'SPORTS_PHYSIOTHERAPIST', 'POSTURE_SPECIALIST'],
  neck_pain: ['PHYSIOTHERAPIST', 'SPORTS_PHYSIOTHERAPIST', 'POSTURE_SPECIALIST'],
  knee_pain: ['PHYSIOTHERAPIST', 'SPORTS_PHYSIOTHERAPIST', 'REHABILITATION_SPECIALIST'],
  sports_injury: ['SPORTS_PHYSIOTHERAPIST', 'REHABILITATION_SPECIALIST'],
  muscle_weakness: ['PHYSIOTHERAPIST', 'STRENGTH_COACH', 'PERSONAL_TRAINER'],
  mobility_problems: ['PHYSIOTHERAPIST', 'YOGA_MOBILITY_COACH', 'REHABILITATION_SPECIALIST'],
  poor_posture: ['POSTURE_SPECIALIST', 'PHYSIOTHERAPIST', 'YOGA_MOBILITY_COACH'],
  rehabilitation: ['REHABILITATION_SPECIALIST', 'SPORTS_PHYSIOTHERAPIST', 'PHYSIOTHERAPIST'],
  weight_management: ['CLINICAL_NUTRITIONIST', 'NUTRITIONIST', 'PERSONAL_TRAINER'],
  nutrition: ['CLINICAL_NUTRITIONIST', 'NUTRITIONIST'],
  dietary_concerns: ['CLINICAL_NUTRITIONIST', 'NUTRITIONIST'],
  diabetes_management: ['CLINICAL_NUTRITIONIST', 'DOCTOR'],
  fitness_goals: ['STRENGTH_COACH', 'PERSONAL_TRAINER', 'GYM_TRAINER'],
  strength_improvement: ['STRENGTH_COACH', 'PERSONAL_TRAINER', 'GYM_TRAINER'],
  flexibility: ['YOGA_MOBILITY_COACH', 'PHYSIOTHERAPIST'],
  sleep_problems: ['SLEEP_COACH', 'WELLNESS_CONSULTANT', 'MENTAL_WELLNESS_COACH'],
  stress_management: ['MENTAL_WELLNESS_COACH', 'WELLNESS_CONSULTANT', 'YOGA_MOBILITY_COACH'],
  general_wellness: ['WELLNESS_CONSULTANT', 'DOCTOR'],
  corporate_wellness: ['CORPORATE_WELLNESS_CONSULTANT', 'POSTURE_SPECIALIST'],
  senior_wellness: ['SENIOR_WELLNESS_SPECIALIST', 'PHYSIOTHERAPIST'],
};

interface SignalRule {
  concernId: string;
  keywords: string[];
}

const textSignalRules: SignalRule[] = [
  { concernId: 'back_pain', keywords: ['back pain', 'lower back', 'upper back', 'spine', 'lumbar'] },
  { concernId: 'neck_pain', keywords: ['neck pain', 'neck stiffness', 'cervical'] },
  { concernId: 'knee_pain', keywords: ['knee pain', 'knee', 'kneecap'] },
  { concernId: 'sports_injury', keywords: ['sports injury', 'sprain', 'strain', 'twist', 'running injury'] },
  { concernId: 'muscle_weakness', keywords: ['muscle weakness', 'weakness', 'weak muscles'] },
  { concernId: 'mobility_problems', keywords: ['mobility', 'walking difficulty', 'hard to walk', 'limited movement'] },
  { concernId: 'poor_posture', keywords: ['posture', 'slouch', 'ergonomic', 'desk pain'] },
  { concernId: 'rehabilitation', keywords: ['rehab', 'rehabilitation', 'recovery after injury'] },
  { concernId: 'weight_management', keywords: ['weight management', 'weight gain', 'weight loss', 'obesity'] },
  { concernId: 'nutrition', keywords: ['nutrition', 'diet', 'meal plan', 'eating habits'] },
  { concernId: 'dietary_concerns', keywords: ['dietary', 'food intolerance', 'food concern'] },
  { concernId: 'diabetes_management', keywords: ['diabetes', 'blood sugar', 'glucose'] },
  { concernId: 'fitness_goals', keywords: ['fitness goals', 'get fit', 'exercise goal'] },
  { concernId: 'strength_improvement', keywords: ['strength', 'conditioning', 'muscle gain'] },
  { concernId: 'flexibility', keywords: ['flexibility', 'stiffness', 'range of motion'] },
  { concernId: 'sleep_problems', keywords: ['sleep', 'insomnia', 'poor sleep', 'sleeping problem'] },
  { concernId: 'stress_management', keywords: ['stress', 'anxiety', 'overwhelmed', 'mental pressure'] },
  { concernId: 'general_wellness', keywords: ['wellness', 'general health', 'overall health'] },
];

function mapPainLevelToSeverity(painLevel?: number): HealthAssessment['severity'] {
  if (!painLevel) return 'MODERATE';
  if (painLevel >= 8) return 'SEVERE';
  if (painLevel >= 4) return 'MODERATE';
  return 'MILD';
}

function normalizeText(value: string | undefined): string {
  return (value || '').toLowerCase().trim();
}

function detectConcernSignals(assessment: HealthAssessment): string[] {
  const combinedText = [
    normalizeText(assessment.mainConcern),
    normalizeText(assessment.location),
    normalizeText(assessment.symptoms),
    normalizeText(assessment.triggerNotes),
    normalizeText(assessment.additionalInfo),
  ].join(' ');

  const matched = new Set<string>();
  for (const rule of textSignalRules) {
    if (rule.keywords.some((keyword) => combinedText.includes(keyword))) {
      matched.add(rule.concernId);
    }
  }

  return Array.from(matched);
}

export function assessUrgency(assessment: HealthAssessment): { isUrgent: boolean; message: string } {
  const combinedText = [
    normalizeText(assessment.mainConcern),
    normalizeText(assessment.symptoms),
    normalizeText(assessment.additionalInfo),
  ].join(' ');
  const painLevel = assessment.painLevel ?? (assessment.severity === 'SEVERE' ? 9 : assessment.severity === 'MILD' ? 3 : 6);

  const urgentKeywords = [
    'chest pain',
    'shortness of breath',
    'difficulty breathing',
    'fainting',
    'unconscious',
    'severe bleeding',
    'numbness',
    'paralysis',
    'cannot move',
    'sudden severe headache',
    'vision loss',
    'suicidal',
  ];

  if (painLevel >= 9 || urgentKeywords.some((keyword) => combinedText.includes(keyword))) {
    return {
      isUrgent: true,
      message:
        'Your responses may indicate an urgent situation. Please seek immediate professional or emergency care. WellCare recommendations are not a substitute for emergency medical evaluation.',
    };
  }

  return {
    isUrgent: false,
    message:
      'This recommendation is based on the information you provided and is not a medical diagnosis. Please consult a qualified healthcare professional for diagnosis and treatment.',
  };
}

export function getRecommendations(
  assessment: HealthAssessment,
  profile?: HealthProfile
): Recommendation[] {
  if (assessment.consistencyStatus === 'needs_clarification' || assessment.needsImmediateHelp) return [];

  const effectiveSeverity = assessment.severity || mapPainLevelToSeverity(assessment.painLevel);
  const concernSignals = new Set<string>([...assessment.concerns, ...detectConcernSignals(assessment)]);
  const combinedText = [
    normalizeText(assessment.mainConcern),
    normalizeText(assessment.location),
    normalizeText(assessment.symptoms),
    normalizeText(assessment.triggerNotes),
    normalizeText(assessment.additionalInfo),
  ].join(' ');
  const scores: Record<number, { score: number; reasons: Set<string> }> = {};

  for (const s of mockSpecialists) {
    let score = 0;
    const reasons = new Set<string>();

    for (const concernId of concernSignals) {
      const types = concernToSpecialistType[concernId];
      if (types && types.includes(s.type)) {
        score += 26;
        reasons.add('Specializes in areas related to your symptoms and concerns');
      }
    }

    if (effectiveSeverity === 'SEVERE' && s.experienceYears >= 8) {
      score += 10;
      reasons.add('Experienced with complex cases');
    }

    if (assessment.painLevel !== undefined) {
      if (assessment.painLevel >= 8 && s.experienceYears >= 8) {
        score += 8;
        reasons.add('Suitable for higher symptom severity');
      } else if (assessment.painLevel <= 3 && ['WELLNESS_CONSULTANT', 'YOGA_MOBILITY_COACH', 'NUTRITIONIST'].includes(s.type)) {
        score += 5;
        reasons.add('Appropriate for mild-to-moderate concerns');
      }
    }

    if (assessment.duration) {
      const lowerDuration = assessment.duration.toLowerCase();
      if ((lowerDuration.includes('today') || lowerDuration.includes('1-3 days')) && ['SPORTS_PHYSIOTHERAPIST', 'PHYSIOTHERAPIST', 'DOCTOR'].includes(s.type)) {
        score += 8;
        reasons.add('Relevant for recently started symptoms');
      }
      if ((lowerDuration.includes('long-term') || lowerDuration.includes('more than 2 weeks')) && ['REHABILITATION_SPECIALIST', 'POSTURE_SPECIALIST', 'CLINICAL_NUTRITIONIST', 'WELLNESS_CONSULTANT'].includes(s.type)) {
        score += 7;
        reasons.add('Relevant for ongoing or long-term concerns');
      }
    }

    if (combinedText) {
      const specialistText = `${s.specialization} ${(s.services || []).join(' ')} ${s.shortDescription}`.toLowerCase();
      const textSignals = ['knee', 'back', 'neck', 'posture', 'mobility', 'nutrition', 'diet', 'weight', 'strength', 'sleep', 'stress', 'wellness'];
      const matchedSignal = textSignals.find((signal) => combinedText.includes(signal) && specialistText.includes(signal));
      if (matchedSignal) {
        score += 12;
        reasons.add('Matches key details from your description');
      }
    }

    if (profile?.preferredLanguage && s.languages.includes(profile.preferredLanguage)) {
      score += 10;
      reasons.add('Available in your preferred language');
    }

    if (profile?.location && s.location.includes(profile.location.split(',')[0])) {
      score += 10;
      reasons.add('Available in your location');
    }

    // Match based on known conditions or keywords in specialist profile
    if (profile?.conditions && profile.conditions.length > 0) {
      const lowerConcerns = profile.conditions.map((c) => c.toLowerCase());
      const specialistText = (s.specialization + ' ' + (s.services || []).join(' ')).toLowerCase();
      for (const cond of lowerConcerns) {
        if (specialistText.includes(cond)) {
          score += 15;
          reasons.add('Experience with your condition');
          break;
        }
      }
    }

    // Activity level hints
    if (profile?.activityLevel) {
      if (profile.activityLevel === 'VERY_ACTIVE' && ['STRENGTH_COACH', 'PERSONAL_TRAINER', 'GYM_TRAINER'].includes(s.type)) {
        score += 8;
        reasons.add('Matches your activity level and goals');
      }
    }

    if (s.availableToday) {
      score += 8;
      reasons.add('Available today');
    }

    if (s.onlineConsultation) {
      score += 5;
      reasons.add('Online consultation available');
    }

    if (s.rating >= 4.7) {
      score += 8;
      reasons.add('Highly rated by patients');
    }

    if (s.verified) {
      score += 5;
      reasons.add('Verified professional');
    }

    score += Math.min(s.experienceYears, 10);

    if (score > 0) {
      scores[s.id] = { score, reasons };
    }
  }

  const maxScore = Math.max(...Object.values(scores).map((v) => v.score), 1);

  return Object.entries(scores)
    .map(([id, { score, reasons }]) => {
      const specialist = mockSpecialists.find((s) => s.id === Number(id))!;
      const matchScore = Math.round((score / maxScore) * 100);
      return {
        specialist,
        matchScore: Math.max(matchScore, 50),
        reasons: Array.from(reasons),
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}
