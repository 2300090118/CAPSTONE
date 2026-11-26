import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { HealthProfile, HealthAssessment } from '@/types';

interface OnboardingContextValue {
  healthProfile: HealthProfile | null;
  healthAssessment: HealthAssessment | null;
  setHealthProfile: (p: HealthProfile) => void;
  setHealthAssessment: (a: HealthAssessment) => void;
  favorites: number[];
  toggleFavorite: (id: number) => void;
}

const OnboardingContext = createContext<OnboardingContextValue | undefined>(undefined);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [healthProfile, setHealthProfileState] = useState<HealthProfile | null>(null);
  const [healthAssessment, setHealthAssessmentState] = useState<HealthAssessment | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const storedProfile = localStorage.getItem('wellcare_health_profile');
    const storedAssessment = localStorage.getItem('wellcare_health_assessment');
    const storedFavorites = localStorage.getItem('wellcare_favorites');
    if (storedProfile) setHealthProfileState(JSON.parse(storedProfile));
    if (storedAssessment) setHealthAssessmentState(JSON.parse(storedAssessment));
    if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
  }, []);

  const setHealthProfile = (p: HealthProfile) => {
    setHealthProfileState(p);
    localStorage.setItem('wellcare_health_profile', JSON.stringify(p));
  };

  const setHealthAssessment = (a: HealthAssessment) => {
    setHealthAssessmentState(a);
    localStorage.setItem('wellcare_health_assessment', JSON.stringify(a));
  };

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      localStorage.setItem('wellcare_favorites', JSON.stringify(next));
      return next;
    });
  };

  return (
    <OnboardingContext.Provider value={{ healthProfile, healthAssessment, setHealthProfile, setHealthAssessment, favorites, toggleFavorite }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider');
  return ctx;
}
