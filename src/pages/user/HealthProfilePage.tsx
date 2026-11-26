import { useEffect, useState } from 'react';
import { AlertCircle, LoaderCircle, Mail, MapPin, Save, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Input, Select } from '@/components/common/Input';
import Button from '@/components/common/Button';
import { getCurrentProfile, saveCurrentProfile, type SupabaseProfile } from '@/api/profileApi';

const languageOptions = ['English', 'Hindi', 'Telugu', 'Marathi', 'Tamil', 'Kannada', 'Malayalam', 'Gujarati', 'Punjabi', 'Bengali'];

export default function HealthProfilePage() {
  const { session, isLoading: authLoading } = useAuth();
  const [profile, setProfile] = useState<SupabaseProfile | null>(null);
  const [form, setForm] = useState({ fullName: '', phone: '', preferredLanguage: 'English' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!session?.user) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError('');
    void getCurrentProfile(session.user.id)
      .then((currentProfile) => {
        if (!active) return;
        setProfile(currentProfile);
        setForm({
          fullName: currentProfile?.full_name || session.user.user_metadata?.full_name || '',
          phone: currentProfile?.phone || session.user.user_metadata?.phone || '',
          preferredLanguage: currentProfile?.preferred_language || 'English',
        });
      })
      .catch((loadError) => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'We could not load your patient profile.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authLoading, session]);

  const save = async () => {
    if (!session?.user) return;
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const savedProfile = await saveCurrentProfile(session.user.id, {
        full_name: form.fullName.trim(),
        phone: form.phone.trim(),
        preferred_language: form.preferredLanguage,
      });
      setProfile(savedProfile);
      setMessage('Patient profile saved.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'We could not save your patient profile.');
    } finally {
      setSaving(false);
    }
  };

  if (authLoading || loading) {
    return <div className="flex min-h-[300px] items-center justify-center" aria-live="polite"><LoaderCircle className="h-7 w-7 animate-spin text-accent-600" /><span className="sr-only">Loading patient profile</span></div>;
  }

  if (!session?.user) {
    return <div className="card p-6 text-center"><h1 className="text-xl font-bold text-ink-900">Sign in to view your patient profile</h1><p className="mt-2 text-sm text-ink-500">Your profile is available only to your authenticated account.</p></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-ink-900">Patient Profile</h1><p className="mt-1 text-sm text-ink-500">Manage your account-linked patient details.</p></div>
        <Button onClick={save} loading={saving}><Save className="h-4 w-4" /> Save Profile</Button>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">{error}</div>}
      {message && <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700" role="status">{message}</div>}
      {!profile && !error && <div className="rounded-xl border border-accent-200 bg-accent-50 p-4 text-sm text-accent-800">No patient profile exists yet. Complete these details and save to create it.</div>}

      <div className="card p-6">
        <h2 className="mb-4 flex items-center gap-2 font-semibold text-ink-900"><UserIcon className="h-4 w-4 text-accent-600" /> Account Details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full Name" value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} icon={<UserIcon className="h-4 w-4" />} />
          <Input label="Phone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} icon={<MapPin className="h-4 w-4" />} />
          <Input label="Email" value={session.user.email || ''} readOnly icon={<Mail className="h-4 w-4" />} />
          <Select label="Preferred Language" value={form.preferredLanguage} onChange={(event) => setForm({ ...form, preferredLanguage: event.target.value })}>
            {languageOptions.map((language) => <option key={language} value={language}>{language}</option>)}
          </Select>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4"><AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" /><p className="text-xs text-amber-700">Quick health assessment information is kept separate from this account profile.</p></div>
    </div>
  );
}
