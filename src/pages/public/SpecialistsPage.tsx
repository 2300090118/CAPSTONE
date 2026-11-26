import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { mockSpecialists } from '@/mockData';
import SpecialistCard from '@/components/specialists/SpecialistCard';
import Pagination from '@/components/common/Pagination';
import EmptyState from '@/components/common/EmptyState';
import { useLanguage } from '@/context/LanguageContext';
import type { SpecialistType } from '@/types';

const categories: { label: string; value: SpecialistType | 'ALL' }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'Doctors', value: 'DOCTOR' },
  { label: 'Physiotherapists', value: 'PHYSIOTHERAPIST' },
  { label: 'Sports Physio', value: 'SPORTS_PHYSIOTHERAPIST' },
  { label: 'Rehabilitation', value: 'REHABILITATION_SPECIALIST' },
  { label: 'Nutritionists', value: 'NUTRITIONIST' },
  { label: 'Clinical Nutrition', value: 'CLINICAL_NUTRITIONIST' },
  { label: 'Gym Trainers', value: 'GYM_TRAINER' },
  { label: 'Personal Trainers', value: 'PERSONAL_TRAINER' },
  { label: 'Strength Coaches', value: 'STRENGTH_COACH' },
  { label: 'Yoga & Mobility', value: 'YOGA_MOBILITY_COACH' },
  { label: 'Wellness', value: 'WELLNESS_CONSULTANT' },
  { label: 'Sleep Coaches', value: 'SLEEP_COACH' },
  { label: 'Posture', value: 'POSTURE_SPECIALIST' },
  { label: 'Mental Wellness', value: 'MENTAL_WELLNESS_COACH' },
  { label: 'Senior Wellness', value: 'SENIOR_WELLNESS_SPECIALIST' },
  { label: 'Corporate', value: 'CORPORATE_WELLNESS_CONSULTANT' },
  { label: 'Preventive', value: 'PREVENTIVE_WELLNESS_CONSULTANT' },
];

const experienceFilters = ['Any', '1-3 years', '3-5 years', '5-10 years', '10+ years'];
const ratingFilters = ['Any', '4.5+', '4+', '3.5+'];
const availabilityFilters = ['Any', 'Available Today', 'Available This Week', 'Online Consultation', 'In-Person'];
const feeFilters = ['Any', 'Under ₹300', '₹300-500', '₹500-800', '₹800+'];
const languageFilters = ['Any', 'English', 'Hindi', 'Marathi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Gujarati', 'Punjabi'];
const sortOptions = ['Best Match', 'Highest Rated', 'Most Experienced', 'Lowest Fee', 'Highest Fee'];
const locationFilters = ['Any', 'Hyderabad', 'Vijayawada', 'Visakhapatnam', 'Bengaluru', 'Chennai', 'Mumbai', 'Delhi', 'Pune', 'Kochi'];
const expertiseFilters = ['Any', 'Knee Pain', 'Back Pain', 'Sports Injury', 'Nutrition', 'Weight Management', 'Stress Management', 'Sleep'];

const PAGE_SIZE = 9;

export default function SpecialistsPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialType = (searchParams.get('type') as SpecialistType | null) || 'ALL';

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<SpecialistType | 'ALL'>(initialType);
  const [experience, setExperience] = useState('Any');
  const [rating, setRating] = useState('Any');
  const [availability, setAvailability] = useState('Any');
  const [fee, setFee] = useState('Any');
  const [language, setLanguage] = useState('Any');
  const [locationFilter, setLocationFilter] = useState('Any');
  const [expertiseFilter, setExpertiseFilter] = useState('Any');
  const [sort, setSort] = useState('Best Match');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...mockSpecialists];

    if (category !== 'ALL') result = result.filter((s) => s.type === category);

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.specialization.toLowerCase().includes(q) ||
          s.location.toLowerCase().includes(q) ||
          s.type.toLowerCase().includes(q)
      );
    }

    if (experience !== 'Any') {
      const [min, max] = experience.includes('+')
        ? [parseInt(experience), 999]
        : experience.split('-').map((x) => parseInt(x));
      result = result.filter((s) => s.experienceYears >= min && (max ? s.experienceYears <= max : true));
    }

    if (rating !== 'Any') {
      const min = parseFloat(rating);
      result = result.filter((s) => s.rating >= min);
    }

    if (availability !== 'Any') {
      if (availability === 'Available Today') result = result.filter((s) => s.availableToday);
      if (availability === 'Available This Week') result = result.filter((s) => s.availableThisWeek);
      if (availability === 'Online Consultation') result = result.filter((s) => s.onlineConsultation);
      if (availability === 'In-Person') result = result.filter((s) => s.inPerson);
    }

    if (fee !== 'Any') {
      if (fee === 'Under ₹300') result = result.filter((s) => s.consultationFee < 300);
      if (fee === '₹300-500') result = result.filter((s) => s.consultationFee >= 300 && s.consultationFee <= 500);
      if (fee === '₹500-800') result = result.filter((s) => s.consultationFee >= 500 && s.consultationFee <= 800);
      if (fee === '₹800+') result = result.filter((s) => s.consultationFee >= 800);
    }

    if (language !== 'Any') {
      result = result.filter((s) => s.languages.includes(language));
    }

    if (locationFilter !== 'Any') {
      result = result.filter((s) => s.location.toLowerCase().includes(locationFilter.toLowerCase()));
    }

    if (expertiseFilter !== 'Any') {
      const lower = expertiseFilter.toLowerCase();
      result = result.filter(
        (s) =>
          s.specialization.toLowerCase().includes(lower) ||
          s.shortDescription.toLowerCase().includes(lower) ||
          s.services.some((service) => service.toLowerCase().includes(lower))
      );
    }

    if (sort === 'Highest Rated') result.sort((a, b) => b.rating - a.rating);
    if (sort === 'Most Experienced') result.sort((a, b) => b.experienceYears - a.experienceYears);
    if (sort === 'Lowest Fee') result.sort((a, b) => a.consultationFee - b.consultationFee);
    if (sort === 'Highest Fee') result.sort((a, b) => b.consultationFee - a.consultationFee);

    return result;
  }, [search, category, experience, rating, availability, fee, language, locationFilter, expertiseFilter, sort]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="section py-8">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-ink-900">{t.navFindSpecialists}</h1>
        <p className="mt-2 text-ink-500">Browse trusted healthcare and wellness professionals near your preferred location.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => { setCategory(cat.value); setPage(1); }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              category === cat.value ? 'bg-accent-600 text-white shadow-soft' : 'bg-white text-ink-600 border border-ink-200 hover:bg-ink-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input
            type="text"
            placeholder="Search by specialist, specialization, or service..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="input pl-10"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="btn-secondary sm:w-auto"
        >
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="input sm:w-auto"
        >
          {sortOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      {showFilters && (
        <div className="glass-panel p-5 mb-6 animate-fade-in">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="label">Experience</label>
              <select value={experience} onChange={(e) => { setExperience(e.target.value); setPage(1); }} className="input">
                {experienceFilters.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Rating</label>
              <select value={rating} onChange={(e) => { setRating(e.target.value); setPage(1); }} className="input">
                {ratingFilters.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Availability</label>
              <select value={availability} onChange={(e) => { setAvailability(e.target.value); setPage(1); }} className="input">
                {availabilityFilters.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Consultation Fee</label>
              <select value={fee} onChange={(e) => { setFee(e.target.value); setPage(1); }} className="input">
                {feeFilters.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Language</label>
              <select value={language} onChange={(e) => { setLanguage(e.target.value); setPage(1); }} className="input">
                {languageFilters.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Location</label>
              <select value={locationFilter} onChange={(e) => { setLocationFilter(e.target.value); setPage(1); }} className="input">
                {locationFilters.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Expertise</label>
              <select value={expertiseFilter} onChange={(e) => { setExpertiseFilter(e.target.value); setPage(1); }} className="input">
                {expertiseFilters.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}

      <p className="text-sm text-ink-500 mb-4">{filtered.length} specialists found</p>

      {paginated.length === 0 ? (
        <EmptyState
          icon={<Search className="h-12 w-12" />}
          title="No specialists found"
          description="Try adjusting your search or filters to find the right specialist for you."
        />
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginated.map((specialist) => (
              <SpecialistCard key={specialist.id} specialist={specialist} />
            ))}
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
