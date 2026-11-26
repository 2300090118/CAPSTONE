import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse, ArrowRight, ArrowLeft, User, Activity, Moon, Droplets } from 'lucide-react';
import { Input, Select, Textarea } from '@/components/common/Input';
import Button from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';
import { useOnboarding } from '@/context/OnboardingContext';
import type { HealthProfile } from '@/types';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setHealthProfile } = useOnboarding();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    dateOfBirth: user?.dateOfBirth || '',
    gender: user?.gender || 'MALE',
    height: '',
    weight: '',
    location: '',
    preferredLanguage: 'English',
    conditions: '',
    previousInjuries: '',
    currentMedications: '',
    allergies: '',
    previousSurgeries: '',
    activityLevel: 'MODERATE',
    sleepDuration: '7-8',
    dietaryPreferences: 'Balanced',
    exerciseFrequency: '3-4',
    workType: '',
    sittingHours: '6-8',
    stressLevel: 'MODERATE',
    sleepQuality: 'GOOD',
    waterIntake: '2-3',
  });

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setLoading(true);
      const height = Number(form.height) || 170;
      const weight = Number(form.weight) || 70;
      const bmi = Number((weight / Math.pow(height / 100, 2)).toFixed(1));
      const profile: HealthProfile = {
        userId: user?.id || 1,
        fullName: form.name,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender as HealthProfile['gender'],
        phone: user?.phone,
        email: user?.email,
        height,
        weight,
        bmi,
        location: form.location,
        preferredLanguage: form.preferredLanguage,
        conditions: form.conditions ? form.conditions.split(',').map((s) => s.trim()) : [],
        previousInjuries: form.previousInjuries,
        currentMedications: form.currentMedications,
        allergies: form.allergies ? form.allergies.split(',').map((s) => s.trim()) : [],
        previousSurgeries: form.previousSurgeries,
        activityLevel: form.activityLevel as HealthProfile['activityLevel'],
        sleepDuration: form.sleepDuration,
        dietPreference: form.dietaryPreferences,
        exerciseFrequency: form.exerciseFrequency,
        workType: form.workType,
        sittingHours: form.sittingHours,
        stressLevel: form.stressLevel as HealthProfile['stressLevel'],
        sleepQuality: form.sleepQuality as HealthProfile['sleepQuality'],
        waterIntake: form.waterIntake,
      };
      setHealthProfile(profile);
      setTimeout(() => {
        setLoading(false);
        navigate('/health-assessment');
      }, 600);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-ink-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-accent-600 text-white"><HeartPulse className="h-6 w-6" /></div>
            <span className="text-2xl font-bold text-ink-900">WellCare</span>
          </div>
          <h1 className="text-2xl font-bold text-ink-900">Tell us about yourself</h1>
          <p className="mt-2 text-sm text-ink-500">This information helps WellCare recommend the right healthcare professional for you.</p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1.5 rounded-full transition-all ${s <= step ? 'bg-accent-600 w-12' : 'bg-ink-200 w-8'}`} />
          ))}
        </div>

        <div className="card p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <User className="h-5 w-5 text-accent-600" />
                <h2 className="font-semibold text-ink-900">Personal Information</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <Input label="Date of Birth" type="date" value={form.dateOfBirth} onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })} />
                <Select label="Gender" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value as any })}>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </Select>
                <Input label="Height (cm)" type="number" placeholder="170" value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} />
                <Input label="Weight (kg)" type="number" placeholder="70" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
                <Input label="Location" placeholder="Mumbai, India" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                <Select label="Preferred Language" value={form.preferredLanguage} onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}>
                  <option>English</option><option>Hindi</option><option>Marathi</option><option>Tamil</option><option>Telugu</option><option>Kannada</option><option>Malayalam</option><option>Gujarati</option><option>Punjabi</option><option>Bengali</option>
                </Select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="h-5 w-5 text-accent-600" />
                <h2 className="font-semibold text-ink-900">Health Information</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Existing Health Conditions" placeholder="e.g. Hypertension, Diabetes" value={form.conditions} onChange={(e) => setForm({ ...form, conditions: e.target.value })} />
                <Input label="Previous Injuries" placeholder="e.g. Knee injury (2023)" value={form.previousInjuries} onChange={(e) => setForm({ ...form, previousInjuries: e.target.value })} />
                <Input label="Current Medications" placeholder="e.g. Metformin" value={form.currentMedications} onChange={(e) => setForm({ ...form, currentMedications: e.target.value })} />
                <Input label="Allergies" placeholder="e.g. Penicillin, Peanuts" value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} />
                <Input label="Previous Surgeries" placeholder="e.g. Appendectomy (2020)" value={form.previousSurgeries} onChange={(e) => setForm({ ...form, previousSurgeries: e.target.value })} />
                <Select label="Current Activity Level" value={form.activityLevel} onChange={(e) => setForm({ ...form, activityLevel: e.target.value })}>
                  <option value="SEDENTARY">Sedentary (little to no exercise)</option>
                  <option value="LIGHT">Light (1-2 days/week)</option>
                  <option value="MODERATE">Moderate (3-4 days/week)</option>
                  <option value="ACTIVE">Active (5-6 days/week)</option>
                  <option value="VERY_ACTIVE">Very Active (daily exercise)</option>
                </Select>
                <Select label="Sleep Duration" value={form.sleepDuration} onChange={(e) => setForm({ ...form, sleepDuration: e.target.value })}>
                  <option value="less-than-5">Less than 5 hours</option>
                  <option value="5-6">5-6 hours</option>
                  <option value="7-8">7-8 hours</option>
                  <option value="more-than-8">More than 8 hours</option>
                </Select>
                <Select label="Dietary Preferences" value={form.dietaryPreferences} onChange={(e) => setForm({ ...form, dietaryPreferences: e.target.value })}>
                  <option>Balanced</option><option>Vegetarian</option><option>Vegan</option><option>High Protein</option><option>Keto</option><option>Low Carb</option>
                </Select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Moon className="h-5 w-5 text-accent-600" />
                <h2 className="font-semibold text-ink-900">Lifestyle</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Select label="Exercise Frequency" value={form.exerciseFrequency} onChange={(e) => setForm({ ...form, exerciseFrequency: e.target.value })}>
                  <option value="0">Rarely</option><option value="1-2">1-2 times/week</option><option value="3-4">3-4 times/week</option><option value="5+">5+ times/week</option>
                </Select>
                <Input label="Work Type" placeholder="e.g. Office, Field, Hybrid" value={form.workType} onChange={(e) => setForm({ ...form, workType: e.target.value })} />
                <Select label="Typical Sitting Hours" value={form.sittingHours} onChange={(e) => setForm({ ...form, sittingHours: e.target.value })}>
                  <option value="0-4">0-4 hours</option><option value="6-8">6-8 hours</option><option value="8+">8+ hours</option>
                </Select>
                <Select label="Stress Level" value={form.stressLevel} onChange={(e) => setForm({ ...form, stressLevel: e.target.value })}>
                  <option value="LOW">Low</option><option value="MODERATE">Moderate</option><option value="HIGH">High</option><option value="VERY_HIGH">Very High</option>
                </Select>
                <Select label="Sleep Quality" value={form.sleepQuality} onChange={(e) => setForm({ ...form, sleepQuality: e.target.value })}>
                  <option value="POOR">Poor</option><option value="FAIR">Fair</option><option value="GOOD">Good</option><option value="EXCELLENT">Excellent</option>
                </Select>
                <Select label="Daily Water Intake" value={form.waterIntake} onChange={(e) => setForm({ ...form, waterIntake: e.target.value })}>
                  <option value="0-1">0-1 liters</option><option value="2-3">2-3 liters</option><option value="3+">3+ liters</option>
                </Select>
              </div>
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                <Droplets className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700">Your information is used to personalize your WellCare experience. WellCare does not provide emergency medical diagnosis.</p>
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between">
            {step > 1 ? (
              <Button variant="ghost" onClick={handleBack}><ArrowLeft className="h-4 w-4" /> Back</Button>
            ) : <div />}
            <Button onClick={handleNext} loading={loading}>
              {step < 3 ? <>Continue <ArrowRight className="h-4 w-4" /></> : 'Complete Profile'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
