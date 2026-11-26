import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { mockSpecialists } from '@/mockData';
import Badge from '@/components/common/Badge';
import EmptyState from '@/components/common/EmptyState';

const typeLabels: Record<string, string> = {
  DOCTOR: 'Doctor', PHYSIOTHERAPIST: 'Physiotherapist', NUTRITIONIST: 'Nutritionist', GYM_TRAINER: 'Gym Trainer',
};

export default function AdminSpecialists() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');

  const filtered = useMemo(() => {
    let result = mockSpecialists;
    if (typeFilter !== 'ALL') result = result.filter((s) => s.type === typeFilter);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((s) => s.name.toLowerCase().includes(q) || s.specialization.toLowerCase().includes(q));
    }
    return result;
  }, [search, typeFilter]);

  const types = ['ALL', 'DOCTOR', 'PHYSIOTHERAPIST', 'NUTRITIONIST', 'GYM_TRAINER'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Specialists</h1>
        <p className="mt-1 text-sm text-ink-500">Manage all platform specialists.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input type="text" placeholder="Search specialists..." value={search} onChange={(e) => setSearch(e.target.value)} className="input pl-10" />
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="input sm:w-auto">
          {types.map((t) => <option key={t} value={t}>{t === 'ALL' ? 'All Types' : typeLabels[t]}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<Search className="h-12 w-12" />} title="No specialists found" description="Try adjusting your search or filters." />
      ) : (
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-ink-50 border-b border-ink-100">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Name</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Type</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Specialization</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Rating</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Fee</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-50">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-ink-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={s.avatarUrl} alt={s.name} className="h-8 w-8 rounded-lg object-cover" />
                        <span className="text-sm font-medium text-ink-900">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3"><Badge variant="accent">{typeLabels[s.type]}</Badge></td>
                    <td className="px-4 py-3 text-sm text-ink-500">{s.specialization}</td>
                    <td className="px-4 py-3 text-sm text-ink-700">{s.rating}</td>
                    <td className="px-4 py-3 text-sm text-ink-700">₹{s.consultationFee}</td>
                    <td className="px-4 py-3"><Badge variant={s.status === 'APPROVED' ? 'success' : 'warning'}>{s.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
