import type { HealthAssessment } from '@/types';

export interface AssessmentIssue {
  field: 'location' | 'duration' | 'severity' | 'description';
  selected: string;
  mentioned: string;
}

const durationPhrases: Array<{ value: string; phrases: string[] }> = [
  { value: 'Today', phrases: ['today', 'this morning', 'just now', 'yesterday'] },
  { value: 'Few days', phrases: ['few days', 'several days', '3 days', 'two days', '2 days'] },
  { value: 'Weeks', phrases: ['week', 'weeks', '7 days', 'month', 'months'] },
  { value: 'Longer', phrases: ['year', 'years', 'long time', 'long-term'] },
];

const locations = ['head', 'chest', 'back', 'lower back', 'upper back', 'neck', 'abdomen', 'arm', 'leg', 'knee'];

export function findAssessmentIssue(assessment: HealthAssessment): AssessmentIssue | null {
  const description = `${assessment.mainConcern} ${assessment.symptoms || ''} ${assessment.additionalInfo}`.toLowerCase();
  const selectedLocation = (assessment.location || '').toLowerCase();
  const mentionedLocation = locations.find((location) => description.includes(location));

  if (selectedLocation && selectedLocation !== 'not sure' && mentionedLocation && !selectedLocation.includes(mentionedLocation) && !mentionedLocation.includes(selectedLocation)) {
    return { field: 'location', selected: assessment.location || '', mentioned: mentionedLocation };
  }

  const selectedDuration = durationPhrases.find((item) => item.value === assessment.duration);
  const mentionedDuration = durationPhrases.find((item) => item.phrases.some((phrase) => description.includes(phrase)));
  if (selectedDuration && mentionedDuration && selectedDuration.value !== mentionedDuration.value) {
    return { field: 'duration', selected: assessment.duration, mentioned: mentionedDuration.value };
  }

  if (!assessment.severityUncertain && assessment.painLevel !== undefined) {
    const severeWords = ['severe', 'unbearable', 'excruciating', 'worst pain'];
    const mildWords = ['mild', 'slight', 'little pain'];
    if (assessment.painLevel <= 3 && severeWords.some((word) => description.includes(word))) {
      return { field: 'severity', selected: 'Mild', mentioned: 'Severe' };
    }
    if (assessment.painLevel >= 8 && mildWords.some((word) => description.includes(word))) {
      return { field: 'severity', selected: 'Severe', mentioned: 'Mild' };
    }
  }

  return null;
}

export function validateAssessment(assessment: HealthAssessment): string | null {
  if (!assessment.location?.trim()) return 'Please choose where the problem is.';
  if (!assessment.mainConcern?.trim()) return 'Please tell us what you are experiencing.';
  if (!assessment.duration?.trim()) return 'Please choose when it started.';
  return null;
}