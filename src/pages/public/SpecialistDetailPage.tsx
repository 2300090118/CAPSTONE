import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star, MapPin, BadgeCheck, Video, Building2, Calendar, Clock,
  Award, Briefcase, CheckCircle, MessageCircle, ArrowLeft, Heart, Globe,
} from 'lucide-react';
import { mockSpecialists, mockReviews } from '@/mockData';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import { useOnboarding } from '@/context/OnboardingContext';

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

export default function SpecialistDetailPage() {
  const { id } = useParams();
  const specialist = mockSpecialists.find((s) => s.id === Number(id));
  const { favorites, toggleFavorite } = useOnboarding();
  const [tab, setTab] = useState<'about' | 'reviews' | 'availability'>('about');

  if (!specialist) {
    return (
      <div className="section py-20 text-center">
        <h2 className="text-xl font-semibold text-ink-800">Specialist not found</h2>
        <Link to="/specialists" className="btn-primary mt-4 inline-flex">Back to Specialists</Link>
      </div>
    );
  }

  const reviews = mockReviews.filter((r) => r.specialistId === specialist.id);
  const isFavorite = favorites.includes(specialist.id);

  return (
    <div className="section py-8">
      <Link to="/specialists" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-accent-600 mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Specialists
      </Link>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Header */}
          <div className="card p-6">
            <div className="flex items-start gap-5">
              <img src={specialist.avatarUrl} alt={specialist.name} className="h-24 w-24 rounded-2xl object-cover" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl lg:text-2xl font-bold text-ink-900">{specialist.name}</h1>
                  {specialist.verified && <BadgeCheck className="h-5 w-5 text-accent-600" />}
                </div>
                <p className="text-ink-500">{typeLabels[specialist.type] || specialist.type}</p>
                <p className="text-sm font-medium text-ink-700 mt-0.5">{specialist.specialization}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-ink-500">
                  <span className="flex items-center gap-1"><Star className="h-4 w-4 text-amber-500 fill-amber-500" /> {specialist.rating} ({specialist.reviewCount} reviews)</span>
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {specialist.location}</span>
                  <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {specialist.experienceYears} years exp</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {specialist.onlineConsultation && <Badge variant="info"><Video className="h-3 w-3" /> Online</Badge>}
                  {specialist.inPerson && <Badge variant="default"><Building2 className="h-3 w-3" /> In-Person</Badge>}
                  {specialist.availableToday && <Badge variant="success">Available Today</Badge>}
                  <span className="flex items-center gap-1 text-xs text-ink-500"><Globe className="h-3 w-3" /> {specialist.languages.join(', ')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 border-b border-ink-100">
            {(['about', 'reviews', 'availability'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-all capitalize ${
                  tab === t ? 'border-accent-600 text-accent-700' : 'border-transparent text-ink-500 hover:text-ink-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {tab === 'about' && (
            <>
              <div className="card p-6">
                <h2 className="font-semibold text-ink-900 mb-3">About</h2>
                <p className="text-sm text-ink-600 leading-relaxed">{specialist.bio}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="card p-6">
                  <h2 className="font-semibold text-ink-900 mb-3 flex items-center gap-2"><Award className="h-4 w-4 text-accent-600" /> Qualifications</h2>
                  <ul className="space-y-2">
                    {specialist.qualifications.map((q, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-ink-600"><CheckCircle className="h-4 w-4 text-accent-500" /> {q}</li>
                    ))}
                  </ul>
                </div>
                <div className="card p-6">
                  <h2 className="font-semibold text-ink-900 mb-3 flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-accent-600" /> Certifications</h2>
                  <ul className="space-y-2">
                    {specialist.certifications.map((c, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-ink-600"><CheckCircle className="h-4 w-4 text-accent-500" /> {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="card p-6">
                <h2 className="font-semibold text-ink-900 mb-3">Services Offered</h2>
                <div className="flex flex-wrap gap-2">
                  {specialist.services.map((s, i) => <Badge key={i} variant="accent">{s}</Badge>)}
                </div>
              </div>
            </>
          )}

          {tab === 'reviews' && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-ink-900">Reviews</h2>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
                  <span className="text-lg font-bold text-ink-900">{specialist.rating}</span>
                  <span className="text-sm text-ink-500">({specialist.reviewCount} reviews)</span>
                </div>
              </div>
              {reviews.length === 0 ? (
                <p className="text-sm text-ink-400">No reviews yet.</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-ink-100 pb-4 last:border-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-ink-800 text-sm">{review.userName}</p>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? 'text-amber-500 fill-amber-500' : 'text-ink-200'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-ink-500">{review.comment}</p>
                      <p className="text-xs text-ink-400 mt-1">{review.date}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'availability' && (
            <div className="card p-6">
              <h2 className="font-semibold text-ink-900 mb-4">Availability</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-ink-400 mb-2">Available Dates</p>
                  <div className="flex flex-wrap gap-2">
                    {specialist.availableDates.map((d) => (
                      <div key={d} className="px-3 py-2 rounded-xl border border-ink-200 text-sm text-ink-700">
                        <Calendar className="h-3.5 w-3.5 inline mr-1.5 text-ink-400" />
                        {new Date(d).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-ink-400 mb-2">Time Slots</p>
                  <div className="flex flex-wrap gap-2">
                    {specialist.availableSlots.map((s) => (
                      <div key={s} className="px-3 py-2 rounded-xl border border-ink-200 text-sm text-ink-700">
                        <Clock className="h-3.5 w-3.5 inline mr-1.5 text-ink-400" /> {s}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold text-ink-900 mb-4">Consultation</h3>
            <p className="text-3xl font-bold text-ink-900">₹{specialist.consultationFee}</p>
            <p className="text-sm text-ink-500 mt-1">per session · 30 minutes</p>
            <div className="mt-4 space-y-2">
              <Link to={`/book/${specialist.id}`} className="btn-primary w-full flex items-center justify-center">
                <Calendar className="h-4 w-4" /> Book Appointment
              </Link>
              <Link to="/messages" className="btn-secondary w-full flex items-center justify-center">
                <MessageCircle className="h-4 w-4" /> Start Chat
              </Link>
              <button
                onClick={() => toggleFavorite(specialist.id)}
                className={`btn-ghost w-full flex items-center justify-center ${isFavorite ? 'text-red-600' : ''}`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} /> {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
              </button>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-ink-900 mb-3">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {specialist.languages.map((l) => <Badge key={l} variant="default">{l}</Badge>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
