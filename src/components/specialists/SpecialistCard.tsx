import type { Specialist } from '@/types';
import { Star, MapPin, BadgeCheck, Video, Building2, Calendar, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '@/components/common/Badge';
import { useOnboarding } from '@/context/OnboardingContext';

const typeLabels: Record<string, string> = {
  DOCTOR: 'Doctor', PHYSIOTHERAPIST: 'Physiotherapist', SPORTS_PHYSIOTHERAPIST: 'Sports Physiotherapist',
  REHABILITATION_SPECIALIST: 'Rehabilitation Specialist', NUTRITIONIST: 'Nutritionist',
  CLINICAL_NUTRITIONIST: 'Clinical Nutritionist', GYM_TRAINER: 'Gym Trainer', PERSONAL_TRAINER: 'Personal Trainer',
  STRENGTH_COACH: 'Strength Coach', YOGA_MOBILITY_COACH: 'Yoga & Mobility Coach',
  WELLNESS_CONSULTANT: 'Wellness Consultant', SLEEP_COACH: 'Sleep Coach',
  POSTURE_SPECIALIST: 'Posture Specialist', MENTAL_WELLNESS_COACH: 'Mental Wellness Coach',
  SENIOR_WELLNESS_SPECIALIST: 'Senior Wellness Specialist', PREVENTIVE_WELLNESS_CONSULTANT: 'Preventive Wellness Consultant',
  CORPORATE_WELLNESS_CONSULTANT: 'Corporate Wellness Consultant',
};

export default function SpecialistCard({ specialist }: { specialist: Specialist }) {
  const { favorites, toggleFavorite } = useOnboarding();
  const isFavorite = favorites.includes(specialist.id);
  const avatarFallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(specialist.name)}&background=32717b&color=ffffff`;

  return (
    <div className="glass-panel rounded-2xl p-5 transition-all duration-200 hover:shadow-elevated hover:-translate-y-0.5 flex flex-col relative">
      <button
        onClick={() => toggleFavorite(specialist.id)}
        className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-ink-50 transition-colors"
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Heart className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-ink-300'}`} />
      </button>

      <div className="flex items-start gap-4 pr-8">
        <img src={specialist.avatarUrl || avatarFallback} alt={specialist.name} className="h-16 w-16 rounded-xl object-cover" loading="lazy" onError={(event) => { event.currentTarget.src = avatarFallback; }} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-semibold text-ink-900 truncate">{specialist.name}</h3>
            {specialist.verified && <BadgeCheck className="h-4 w-4 text-accent-600 flex-shrink-0" />}
          </div>
          <p className="text-sm text-ink-500">{typeLabels[specialist.type] || specialist.type}</p>
          <p className="text-sm font-medium text-ink-700 mt-0.5">{specialist.specialization}</p>
        </div>
      </div>

      <p className="mt-3 text-sm text-ink-500 line-clamp-2">{specialist.shortDescription}</p>
      <p className="mt-1 text-[11px] text-ink-400">Demo profile for UI demonstration</p>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-500">
        <span className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
          {specialist.rating} ({specialist.reviewCount})
        </span>
        <span className="flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" />
          {specialist.location}
        </span>
        <span className="flex items-center gap-1">
          {specialist.experienceYears} yrs exp
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {specialist.onlineConsultation && (
          <Badge variant="info"><Video className="h-3 w-3" /> Online</Badge>
        )}
        {specialist.inPerson && (
          <Badge variant="default"><Building2 className="h-3 w-3" /> In-Person</Badge>
        )}
        {specialist.availableToday && <Badge variant="success">Available Today</Badge>}
      </div>

      <div className="mt-4 flex items-center justify-between pt-4 border-t border-ink-100">
        <div>
          <span className="text-xs text-ink-400">Consultation</span>
          <p className="text-sm font-semibold text-ink-900">₹{specialist.consultationFee}</p>
        </div>
        <div className="flex gap-2">
          <Link to={`/specialists/${specialist.id}`} className="btn-secondary px-3 py-2 text-xs">
            View Profile
          </Link>
          <Link to={`/book/${specialist.id}`} className="btn-primary px-3 py-2 text-xs">
            <Calendar className="h-3.5 w-3.5" /> Book
          </Link>
        </div>
      </div>
    </div>
  );
}
