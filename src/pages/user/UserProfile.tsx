import { useState } from 'react';
import { User, Mail, Phone, Calendar, MapPin, Target, Heart, AlertCircle, Activity, Moon, Apple, Save } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useOnboarding } from '@/context/OnboardingContext';
import { Input, Textarea, Select } from '@/components/common/Input';
import Button from '@/components/common/Button';
import HealthMetricCard from '@/components/dashboard/HealthMetricCard';
import type { ActivityLevel, HealthProfile } from '@/types';

export default function UserProfile() {
  const { user, updateUser } = useAuth();
  const { healthProfile, setHealthProfile } = useOnboarding();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    dateOfBirth: user?.dateOfBirth || '',
    gender: user?.gender || 'MALE',
    location: healthProfile?.location || '',
    height: String(healthProfile?.height || '175'),
    weight: String(healthProfile?.weight || '72.5'),
    conditions: healthProfile?.conditions?.join(', ') || '',
    previousInjuries: healthProfile?.previousInjuries || '',
    allergies: healthProfile?.allergies?.join(', ') || '',
    currentMedications: healthProfile?.currentMedications || '',
    previousSurgeries: healthProfile?.previousSurgeries || '',
    activityLevel: healthProfile?.activityLevel || 'MODERATE',
    sleepDuration: healthProfile?.sleepDuration || '7-8',
    dietPreference: healthProfile?.dietPreference || 'Balanced',
    fitnessGoal: 'Weight management',
    medicalNotes: healthProfile?.medicalNotes || '',
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      const height = Number(form.height) || 170;
      const weight = Number(form.weight) || 70;
      const bmi = Number((weight / Math.pow(height / 100, 2)).toFixed(1));
      const profile: HealthProfile = {
        userId: user?.id || 1,
        fullName: form.name,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender as HealthProfile['gender'],
        phone: form.phone,
        email: form.email,
        height,
        weight,
        bmi,
        location: form.location,
        conditions: form.conditions ? form.conditions.split(',').map((s) => s.trim()) : [],
        previousInjuries: form.previousInjuries,
        allergies: form.allergies ? form.allergies.split(',').map((s) => s.trim()) : [],
        currentMedications: form.currentMedications,
        previousSurgeries: form.previousSurgeries,
        activityLevel: form.activityLevel as HealthProfile['activityLevel'],
        sleepDuration: form.sleepDuration,
        dietPreference: form.dietPreference,
        medicalNotes: form.medicalNotes,
      };
      setHealthProfile(profile);
      if (user) updateUser({ ...user, name: form.name, email: form.email, phone: form.phone, dateOfBirth: form.dateOfBirth, gender: form.gender as any });
      setLoading(false);
      setEditing(false);
    }, 600);
  };

  const bmi = (Number(form.weight) / Math.pow(Number(form.height) / 100, 2)).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">My Profile</h1>
          <p className="mt-1 text-sm text-ink-500">Manage your personal and health information.</p>
        </div>
        {!editing ? (
          <Button variant="secondary" onClick={() => setEditing(true)}>Edit Profile</Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
            <Button onClick={handleSave} loading={loading}><Save className="h-4 w-4" /> Save Changes</Button>
          </div>
        )}
      </div>

      {/* Profile Header */}
      <div className="card p-6">
        <div className="flex items-center gap-5">
          <img src={user?.avatarUrl || `https://i.pravatar.cc/200?img=14`} alt={user?.name} className="h-20 w-20 rounded-2xl object-cover" />
          <div>
            <h2 className="text-xl font-bold text-ink-900">{form.name}</h2>
            <p className="text-sm text-ink-500">{form.email}</p>
            <p className="text-sm text-ink-500 mt-0.5">{form.phone}</p>
          </div>
        </div>
      </div>

      {/* Health Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <HealthMetricCard icon={Heart} label="BMI" value={bmi} subtitle="Normal range" />
        <HealthMetricCard icon={User} label="Weight" value={form.weight} unit="kg" />
        <HealthMetricCard icon={Target} label="Fitness Goal" value={form.fitnessGoal} />
        <HealthMetricCard icon={Calendar} label="Upcoming" value={2} subtitle="appointments" />
      </div>

      {/* Personal Information */}
      <div className="card p-6">
        <h3 className="font-semibold text-ink-900 mb-4 flex items-center gap-2"><User className="h-4 w-4 text-accent-600" /> Personal Information</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Full Name" disabled={!editing} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} icon={<User className="h-4 w-4" />} />
          <Input label="Email" type="email" disabled={!editing} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} icon={<Mail className="h-4 w-4" />} />
          <Input label="Phone" disabled={!editing} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} icon={<Phone className="h-4 w-4" />} />
          <Input label="Date of Birth" type="date" disabled={!editing} value={form.dateOfBirth} onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })} icon={<Calendar className="h-4 w-4" />} />
          <Select label="Gender" disabled={!editing} value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value as any })}>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </Select>
          <Input label="Location" disabled={!editing} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} icon={<MapPin className="h-4 w-4" />} placeholder="Mumbai, India" />
        </div>
      </div>

      {/* Health Information */}
      <div className="card p-6">
        <h3 className="font-semibold text-ink-900 mb-4 flex items-center gap-2"><Activity className="h-4 w-4 text-accent-600" /> Health Information</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Height (cm)" type="number" disabled={!editing} value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} />
          <Input label="Weight (kg)" type="number" disabled={!editing} value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
          <Input label="Existing Health Conditions" disabled={!editing} value={form.conditions} onChange={(e) => setForm({ ...form, conditions: e.target.value })} placeholder="e.g. Hypertension, Diabetes" />
          <Input label="Previous Injuries" disabled={!editing} value={form.previousInjuries} onChange={(e) => setForm({ ...form, previousInjuries: e.target.value })} placeholder="e.g. Knee injury (2023)" />
          <Input label="Allergies" disabled={!editing} value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} placeholder="e.g. Penicillin, Peanuts" />
          <Input label="Current Medications" disabled={!editing} value={form.currentMedications} onChange={(e) => setForm({ ...form, currentMedications: e.target.value })} placeholder="e.g. Metformin" />
          <Input label="Previous Surgeries" disabled={!editing} value={form.previousSurgeries} onChange={(e) => setForm({ ...form, previousSurgeries: e.target.value })} placeholder="e.g. Appendectomy (2020)" />
          <Select label="Activity Level" disabled={!editing} value={form.activityLevel} onChange={(e) => setForm({ ...form, activityLevel: e.target.value as ActivityLevel })}>
            <option value="SEDENTARY">Sedentary</option>
            <option value="LIGHT">Light</option>
            <option value="MODERATE">Moderate</option>
            <option value="ACTIVE">Active</option>
            <option value="VERY_ACTIVE">Very Active</option>
          </Select>
          <Select label="Sleep Duration" disabled={!editing} value={form.sleepDuration} onChange={(e) => setForm({ ...form, sleepDuration: e.target.value })}>
            <option value="less-than-5">Less than 5 hours</option>
            <option value="5-6">5-6 hours</option>
            <option value="7-8">7-8 hours</option>
            <option value="more-than-8">More than 8 hours</option>
          </Select>
          <Select label="Dietary Preferences" disabled={!editing} value={form.dietPreference} onChange={(e) => setForm({ ...form, dietPreference: e.target.value })}>
            <option>Balanced</option>
            <option>Vegetarian</option>
            <option>Vegan</option>
            <option>High Protein</option>
            <option>Keto</option>
            <option>Low Carb</option>
          </Select>
          <div className="sm:col-span-2">
            <Textarea label="Medical Notes" rows={3} disabled={!editing} value={form.medicalNotes} onChange={(e) => setForm({ ...form, medicalNotes: e.target.value })} placeholder="Any medical conditions, allergies, or notes..." />
          </div>
        </div>
      </div>

      {/* Wellness Goals */}
      <div className="card p-6">
        <h3 className="font-semibold text-ink-900 mb-4 flex items-center gap-2"><Target className="h-4 w-4 text-accent-600" /> Wellness Goals</h3>
        <div className="flex flex-wrap gap-2">
          {['Weight management', 'Fitness', 'Pain management', 'Rehabilitation', 'Nutrition', 'Mobility', 'Sleep improvement', 'Stress/wellness', 'General health improvement'].map((goal) => {
            const selected = form.fitnessGoal === goal;
            return (
              <button
                key={goal}
                disabled={!editing}
                onClick={() => setForm({ ...form, fitnessGoal: goal })}
                className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
                  selected ? 'bg-accent-600 text-white' : 'bg-white text-ink-600 border border-ink-200 hover:bg-ink-50'
                }`}
              >
                {goal}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-700">Your health information is used to personalize your WellCare experience. WellCare does not provide emergency medical diagnosis.</p>
      </div>
    </div>
  );
}
