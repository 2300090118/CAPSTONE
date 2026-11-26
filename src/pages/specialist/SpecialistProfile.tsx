import { useState } from 'react';
import { User, Mail, Phone, Briefcase, Award, BadgeCheck, MapPin } from 'lucide-react';
import { Input, Textarea, Select } from '@/components/common/Input';
import Button from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';

export default function SpecialistProfile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || 'Dr. Arjun Kumar',
    email: user?.email || 'arjun@example.com',
    phone: '+91 98765 43210',
    specialization: 'Sports Physiotherapy',
    experienceYears: '10',
    consultationFee: '500',
    location: 'Bangalore, India',
    bio: 'Sports physiotherapist specializing in injury recovery and performance optimization.',
    qualifications: 'BPT, MPT - Sports Physiotherapy',
    certifications: 'IOC Sports Physiotherapy, Dry Needling Certified',
    services: 'Sports Injury Rehab, Performance Training, Mobility Assessment',
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setEditing(false); }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">My Profile</h1>
          <p className="mt-1 text-sm text-ink-500">Manage your professional profile.</p>
        </div>
        {!editing ? (
          <Button variant="secondary" onClick={() => setEditing(true)}>Edit Profile</Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
            <Button onClick={handleSave} loading={loading}>Save</Button>
          </div>
        )}
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-5">
          <img src={user?.avatarUrl || 'https://i.pravatar.cc/300?img=13'} alt={form.name} className="h-20 w-20 rounded-2xl object-cover" />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-ink-900">{form.name}</h2>
              <BadgeCheck className="h-5 w-5 text-accent-600" />
            </div>
            <p className="text-sm text-ink-500">{form.specialization}</p>
            <p className="text-sm text-ink-500 mt-0.5">{form.location}</p>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-ink-900 mb-4">Professional Information</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Full Name" disabled={!editing} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} icon={<User className="h-4 w-4" />} />
          <Input label="Email" type="email" disabled={!editing} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} icon={<Mail className="h-4 w-4" />} />
          <Input label="Phone" disabled={!editing} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} icon={<Phone className="h-4 w-4" />} />
          <Input label="Specialization" disabled={!editing} value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} icon={<Briefcase className="h-4 w-4" />} />
          <Input label="Experience (years)" type="number" disabled={!editing} value={form.experienceYears} onChange={(e) => setForm({ ...form, experienceYears: e.target.value })} />
          <Input label="Consultation Fee" type="number" disabled={!editing} value={form.consultationFee} onChange={(e) => setForm({ ...form, consultationFee: e.target.value })} />
          <Input label="Location" disabled={!editing} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} icon={<MapPin className="h-4 w-4" />} />
          <Input label="Qualifications" disabled={!editing} value={form.qualifications} onChange={(e) => setForm({ ...form, qualifications: e.target.value })} icon={<Award className="h-4 w-4" />} />
          <Input label="Certifications" disabled={!editing} value={form.certifications} onChange={(e) => setForm({ ...form, certifications: e.target.value })} icon={<BadgeCheck className="h-4 w-4" />} />
          <Input label="Services" disabled={!editing} value={form.services} onChange={(e) => setForm({ ...form, services: e.target.value })} />
          <div className="sm:col-span-2">
            <Textarea label="Bio" rows={3} disabled={!editing} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          </div>
        </div>
      </div>
    </div>
  );
}
