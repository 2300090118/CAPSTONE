import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Search } from 'lucide-react';
import { mockSpecialists } from '@/mockData';
import SpecialistCard from '@/components/specialists/SpecialistCard';
import EmptyState from '@/components/common/EmptyState';
import { useOnboarding } from '@/context/OnboardingContext';

export default function FavoritesPage() {
  const { favorites } = useOnboarding();
  const [search, setSearch] = useState('');

  const favoriteSpecialists = mockSpecialists.filter((s) => favorites.includes(s.id));
  const filtered = search
    ? favoriteSpecialists.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.specialization.toLowerCase().includes(search.toLowerCase()))
    : favoriteSpecialists;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">My Favorites</h1>
        <p className="mt-1 text-sm text-ink-500">Your saved healthcare and wellness professionals.</p>
      </div>

      {favoriteSpecialists.length > 0 && (
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input type="text" placeholder="Search favorites..." value={search} onChange={(e) => setSearch(e.target.value)} className="input pl-10" />
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-12 w-12" />}
          title="No favorites yet"
          description="Save specialists you're interested in by tapping the heart icon on their profile."
          actionLabel="Browse Specialists"
          actionTo="/specialists"
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s) => <SpecialistCard key={s.id} specialist={s} />)}
        </div>
      )}
    </div>
  );
}
