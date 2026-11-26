import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { mockPatients } from '@/mockData';
import EmptyState from '@/components/common/EmptyState';

export default function SpecialistPatients() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search) return mockPatients;
    const q = search.toLowerCase();
    return mockPatients.filter((p) => p.name.toLowerCase().includes(q) || p.goal.toLowerCase().includes(q));
  }, [search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">My Patients</h1>
        <p className="mt-1 text-sm text-ink-500">Manage and track your patients' progress.</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
        <input type="text" placeholder="Search patients..." value={search} onChange={(e) => setSearch(e.target.value)} className="input pl-10" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<Search className="h-12 w-12" />} title="No patients found" description="Try adjusting your search." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <Link key={p.id} to={`/specialist/patients/${p.id}`} className="card p-5 hover:shadow-elevated hover:border-accent-300 transition-all">
              <div className="flex items-center gap-4">
                <img src={p.avatarUrl} alt={p.name} className="h-14 w-14 rounded-xl object-cover" />
                <div>
                  <p className="font-semibold text-ink-900">{p.name}</p>
                  <p className="text-xs text-ink-500">{p.age} yrs · {p.gender.toLowerCase()}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{p.goal}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-ink-500">{p.currentPlan}</span>
                <span className="font-medium text-accent-600">{p.progress}% progress</span>
              </div>
              <div className="mt-2 h-1.5 bg-ink-100 rounded-full overflow-hidden">
                <div className="h-full bg-accent-500 rounded-full" style={{ width: `${p.progress}%` }} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
