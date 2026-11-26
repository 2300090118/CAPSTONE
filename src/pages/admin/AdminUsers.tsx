import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { mockAdminUsers } from '@/mockData';
import Badge from '@/components/common/Badge';
import EmptyState from '@/components/common/EmptyState';

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const filtered = useMemo(() => {
    let result = mockAdminUsers;
    if (roleFilter !== 'ALL') result = result.filter((u) => u.role === roleFilter);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    }
    return result;
  }, [search, roleFilter]);

  const roles = ['ALL', 'USER', 'DOCTOR', 'PHYSIOTHERAPIST', 'NUTRITIONIST', 'GYM_TRAINER', 'ADMIN'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Users</h1>
        <p className="mt-1 text-sm text-ink-500">Manage all platform users.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input type="text" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="input pl-10" />
        </div>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="input sm:w-auto">
          {roles.map((r) => <option key={r} value={r}>{r === 'ALL' ? 'All Roles' : r}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<Search className="h-12 w-12" />} title="No users found" description="Try adjusting your search or filters." />
      ) : (
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-ink-50 border-b border-ink-100">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Name</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Email</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Role</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-ink-500">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-50">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-ink-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-ink-900">{u.name}</td>
                    <td className="px-4 py-3 text-sm text-ink-500">{u.email}</td>
                    <td className="px-4 py-3"><Badge variant="accent">{u.role}</Badge></td>
                    <td className="px-4 py-3"><Badge variant={u.active ? 'success' : 'error'}>{u.active ? 'Active' : 'Inactive'}</Badge></td>
                    <td className="px-4 py-3 text-sm text-ink-500">{u.createdAt}</td>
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
