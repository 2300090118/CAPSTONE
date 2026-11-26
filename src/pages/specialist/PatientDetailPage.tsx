import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Activity, Moon, Target, Heart, AlertCircle, Calendar, ClipboardList, TrendingUp, MessageCircle, FileText } from 'lucide-react';
import { mockPatients, mockAppointments } from '@/mockData';
import Badge from '@/components/common/Badge';
import { ProgressChart } from '@/components/charts/ProgressChart';
import { mockProgressRecords } from '@/mockData';
import { Textarea, Input } from '@/components/common/Input';
import Button from '@/components/common/Button';

type Tab = 'overview' | 'health' | 'concern' | 'appointments' | 'plans' | 'progress' | 'notes';

export default function PatientDetailPage() {
  const { id } = useParams();
  const patient = mockPatients.find((p) => p.id === Number(id));
  const [tab, setTab] = useState<Tab>('overview');
  const [notes, setNotes] = useState({
    observations: '',
    patientConcerns: '',
    recommendedActivities: '',
    followUpDate: '',
    additionalNotes: '',
  });
  const [notesSaved, setNotesSaved] = useState(false);

  if (!patient) {
    return (
      <div className="section py-20 text-center">
        <h2 className="text-xl font-semibold text-ink-800">Patient not found</h2>
        <Link to="/specialist/patients" className="btn-primary mt-4 inline-flex">Back to Patients</Link>
      </div>
    );
  }

  const appointments = mockAppointments.filter((a) => a.userId === patient.id);
  const progressData = mockProgressRecords.slice(-14).map((r) => ({
    date: r.date.slice(5),
    weight: r.weight,
    pain: r.painLevel,
  }));

  const handleSaveNotes = () => {
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 2000);
  };

  const tabs: { key: Tab; label: string; icon: typeof User }[] = [
    { key: 'overview', label: 'Overview', icon: User },
    { key: 'health', label: 'Health Profile', icon: Activity },
    { key: 'concern', label: 'Current Concern', icon: AlertCircle },
    { key: 'appointments', label: 'Appointments', icon: Calendar },
    { key: 'plans', label: 'Plans', icon: ClipboardList },
    { key: 'progress', label: 'Progress', icon: TrendingUp },
    { key: 'notes', label: 'Consultation Notes', icon: FileText },
  ];

  return (
    <div className="space-y-6">
      <Link to="/specialist/patients" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-accent-600">
        <ArrowLeft className="h-4 w-4" /> Back to Patients
      </Link>

      <div className="card p-6">
        <div className="flex items-center gap-5">
          <img src={patient.avatarUrl} alt={patient.name} className="h-20 w-20 rounded-2xl object-cover" />
          <div>
            <h1 className="text-xl font-bold text-ink-900">{patient.name}</h1>
            <p className="text-sm text-ink-500">{patient.age} years · {patient.gender.toLowerCase()}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge variant="accent">{patient.goal}</Badge>
              <Badge variant="default">{patient.currentPlan}</Badge>
              <Badge variant="success">{patient.progress}% progress</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-ink-100 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
              tab === t.key ? 'border-accent-600 text-accent-700' : 'border-transparent text-ink-500 hover:text-ink-700'
            }`}
          >
            <t.icon className="h-3.5 w-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card p-5">
            <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600 w-fit mb-3"><User className="h-5 w-5" /></div>
            <p className="text-xs text-ink-400">Height</p>
            <p className="text-lg font-semibold text-ink-900">{patient.healthInfo.height} cm</p>
          </div>
          <div className="card p-5">
            <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600 w-fit mb-3"><Activity className="h-5 w-5" /></div>
            <p className="text-xs text-ink-400">Weight</p>
            <p className="text-lg font-semibold text-ink-900">{patient.healthInfo.weight} kg</p>
          </div>
          <div className="card p-5">
            <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600 w-fit mb-3"><Target className="h-5 w-5" /></div>
            <p className="text-xs text-ink-400">BMI</p>
            <p className="text-lg font-semibold text-ink-900">{patient.healthInfo.bmi}</p>
          </div>
          <div className="card p-5">
            <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600 w-fit mb-3"><ClipboardList className="h-5 w-5" /></div>
            <p className="text-xs text-ink-400">Progress</p>
            <p className="text-lg font-semibold text-ink-900">{patient.progress}%</p>
          </div>
        </div>
      )}

      {tab === 'health' && (
        <div className="card p-6">
          <h3 className="font-semibold text-ink-900 mb-4">Health Information</h3>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Fitness Goal</span><span className="text-ink-800">{patient.healthInfo.fitnessGoal || 'N/A'}</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Diet Preference</span><span className="text-ink-800">{patient.healthInfo.dietPreference || 'N/A'}</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Activity Level</span><span className="text-ink-800 capitalize">{patient.healthInfo.activityLevel?.toLowerCase() || 'N/A'}</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Sleep Quality</span><span className="text-ink-800 capitalize">{patient.healthInfo.sleepQuality?.toLowerCase() || 'N/A'}</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Stress Level</span><span className="text-ink-800 capitalize">{patient.healthInfo.stressLevel?.toLowerCase() || 'N/A'}</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Location</span><span className="text-ink-800">{patient.healthInfo.location || 'N/A'}</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Conditions</span><span className="text-ink-800">{patient.healthInfo.conditions?.join(', ') || 'None'}</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Allergies</span><span className="text-ink-800">{patient.healthInfo.allergies?.join(', ') || 'None'}</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Medical Notes</span><span className="text-ink-800">{patient.healthInfo.medicalNotes || 'N/A'}</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Last Appointment</span><span className="text-ink-800">{patient.lastAppointment}</span></div>
          </div>
        </div>
      )}

      {tab === 'concern' && (
        <div className="card p-6">
          <h3 className="font-semibold text-ink-900 mb-4">Current Concern</h3>
          <div className="space-y-3 text-sm">
            <div className="p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Goal:</span> <span className="text-ink-800">{patient.goal}</span></div>
            <div className="p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Current Plan:</span> <span className="text-ink-800">{patient.currentPlan}</span></div>
            <div className="p-3 rounded-xl bg-ink-50"><span className="text-ink-500">Progress:</span> <span className="text-ink-800">{patient.progress}%</span></div>
          </div>
        </div>
      )}

      {tab === 'appointments' && (
        <div className="card p-6">
          <h3 className="font-semibold text-ink-900 mb-4">Appointment History</h3>
          {appointments.length === 0 ? (
            <p className="text-sm text-ink-400">No appointments yet.</p>
          ) : (
            <div className="space-y-3">
              {appointments.map((apt) => (
                <div key={apt.id} className="flex items-center justify-between p-3 rounded-xl bg-ink-50 text-sm">
                  <div className="flex items-center gap-2 text-ink-600"><Calendar className="h-4 w-4 text-ink-400" /> {apt.date} at {apt.time}</div>
                  <Badge variant={apt.status === 'COMPLETED' ? 'info' : apt.status === 'CONFIRMED' ? 'success' : apt.status === 'CANCELLED' ? 'error' : 'warning'}>{apt.status}</Badge>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'plans' && (
        <div className="card p-6">
          <h3 className="font-semibold text-ink-900 mb-4">Current Plan</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-ink-50">
              <div className="p-2 rounded-xl bg-accent-50 text-accent-600"><ClipboardList className="h-5 w-5" /></div>
              <div>
                <p className="font-medium text-ink-900">{patient.currentPlan}</p>
                <p className="text-xs text-ink-500">Progress: {patient.progress}%</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'progress' && (
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="card p-5">
            <h3 className="font-semibold text-ink-900 mb-4">Weight Trend</h3>
            <ProgressChart data={progressData} xKey="date" yKey="weight" type="area" height={220} />
          </div>
          <div className="card p-5">
            <h3 className="font-semibold text-ink-900 mb-4">Pain Level</h3>
            <ProgressChart data={progressData} xKey="date" yKey="pain" type="line" height={220} />
          </div>
        </div>
      )}

      {tab === 'notes' && (
        <div className="card p-6 space-y-4">
          <h3 className="font-semibold text-ink-900">Consultation Notes</h3>
          <p className="text-sm text-ink-500">Record your professional observations and recommendations. These are professional notes, not automated medical diagnosis.</p>
          <Textarea label="Main Observations" rows={3} value={notes.observations} onChange={(e) => setNotes({ ...notes, observations: e.target.value })} placeholder="Your main observations from the consultation..." />
          <Textarea label="Patient Concerns" rows={2} value={notes.patientConcerns} onChange={(e) => setNotes({ ...notes, patientConcerns: e.target.value })} placeholder="What the patient expressed concern about..." />
          <Textarea label="Recommended Activities" rows={2} value={notes.recommendedActivities} onChange={(e) => setNotes({ ...notes, recommendedActivities: e.target.value })} placeholder="Activities or exercises recommended..." />
          <Input label="Follow-up Date" type="date" value={notes.followUpDate} onChange={(e) => setNotes({ ...notes, followUpDate: e.target.value })} />
          <Textarea label="Additional Notes" rows={2} value={notes.additionalNotes} onChange={(e) => setNotes({ ...notes, additionalNotes: e.target.value })} placeholder="Any additional notes..." />
          <div className="flex items-center gap-3">
            <Button onClick={handleSaveNotes}>Save Notes</Button>
            {notesSaved && <span className="text-sm text-green-600">Notes saved successfully!</span>}
          </div>
        </div>
      )}
    </div>
  );
}
