import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, Video, Building2, Calendar, Clock, User } from 'lucide-react';
import { mockSpecialists } from '@/mockData';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const specialist = mockSpecialists.find((s) => s.id === Number(id));
  const [step, setStep] = useState(1);
  const [type, setType] = useState<'VIDEO' | 'IN_PERSON'>('VIDEO');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  if (!specialist) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ink-50">
        <div className="text-center">
          <p className="text-lg font-medium text-ink-800">Specialist not found</p>
          <Link to="/specialists" className="btn-primary mt-4 inline-flex">Browse Specialists</Link>
        </div>
      </div>
    );
  }

  const handleConfirm = () => {
    setConfirmed(true);
  };

  const steps = ['Consultation Type', 'Select Date', 'Select Time', 'Summary', 'Confirm'];

  return (
    <div className="min-h-screen bg-ink-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link to={`/specialists/${specialist.id}`} className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-accent-600 mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to {specialist.name}
        </Link>

        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-4 mb-6">
            <img src={specialist.avatarUrl} alt={specialist.name} className="h-14 w-14 rounded-xl object-cover" />
            <div>
              <h1 className="font-semibold text-ink-900">{specialist.name}</h1>
              <p className="text-sm text-ink-500">{specialist.specialization}</p>
            </div>
          </div>

          {!confirmed ? (
            <>
              <div className="flex items-center justify-between mb-8">
                {steps.map((s, i) => (
                  <div key={s} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i + 1 <= step ? 'bg-accent-600 text-white' : 'bg-ink-100 text-ink-400'}`}>
                        {i + 1}
                      </div>
                      <span className="text-[10px] text-ink-400 mt-1 hidden sm:block">{s}</span>
                    </div>
                    {i < steps.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${i + 1 < step ? 'bg-accent-600' : 'bg-ink-200'}`} />}
                  </div>
                ))}
              </div>

              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="font-semibold text-ink-900">Select consultation type</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {specialist.onlineConsultation && (
                      <button onClick={() => { setType('VIDEO'); setStep(2); }} className={`p-4 rounded-xl border-2 text-left transition-all ${type === 'VIDEO' ? 'border-accent-500 bg-accent-50' : 'border-ink-200 hover:border-accent-300'}`}>
                        <Video className="h-6 w-6 text-accent-600 mb-2" />
                        <p className="font-medium text-ink-900">Video Consultation</p>
                        <p className="text-xs text-ink-500">Connect from anywhere</p>
                      </button>
                    )}
                    {specialist.inPerson && (
                      <button onClick={() => { setType('IN_PERSON'); setStep(2); }} className={`p-4 rounded-xl border-2 text-left transition-all ${type === 'IN_PERSON' ? 'border-accent-500 bg-accent-50' : 'border-ink-200 hover:border-accent-300'}`}>
                        <Building2 className="h-6 w-6 text-accent-600 mb-2" />
                        <p className="font-medium text-ink-900">In-Person Visit</p>
                        <p className="text-xs text-ink-500">Visit the specialist's clinic</p>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h2 className="font-semibold text-ink-900">Select a date</h2>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {specialist.availableDates.map((d) => (
                      <button key={d} onClick={() => { setDate(d); setStep(3); }} className={`p-3 rounded-xl border text-sm font-medium transition-all ${date === d ? 'border-accent-500 bg-accent-50 text-accent-700' : 'border-ink-200 text-ink-700 hover:border-accent-300'}`}>
                        {new Date(d).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}
                      </button>
                    ))}
                  </div>
                  <Button variant="ghost" onClick={() => setStep(1)} className="mt-4"><ArrowLeft className="h-4 w-4" /> Back</Button>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h2 className="font-semibold text-ink-900">Select a time slot</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {specialist.availableSlots.map((t) => (
                      <button key={t} onClick={() => { setTime(t); setStep(4); }} className={`p-3 rounded-xl border text-sm font-medium transition-all ${time === t ? 'border-accent-500 bg-accent-50 text-accent-700' : 'border-ink-200 text-ink-700 hover:border-accent-300'}`}>
                        <Clock className="h-3.5 w-3.5 inline mr-1" /> {t}
                      </button>
                    ))}
                  </div>
                  <Button variant="ghost" onClick={() => setStep(2)} className="mt-4"><ArrowLeft className="h-4 w-4" /> Back</Button>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <h2 className="font-semibold text-ink-900">Appointment summary</h2>
                  <div className="space-y-3 p-4 rounded-xl bg-ink-50">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-500">Patient</span>
                      <span className="font-medium text-ink-900">You</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-500">Specialist</span>
                      <span className="font-medium text-ink-900">{specialist.name}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-500">Date</span>
                      <span className="font-medium text-ink-900">{date}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-500">Time</span>
                      <span className="font-medium text-ink-900">{time}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-500">Type</span>
                      <span className="font-medium text-ink-900">{type === 'VIDEO' ? 'Video Consultation' : 'In-Person'}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-500">Fee</span>
                      <span className="font-medium text-ink-900">₹{specialist.consultationFee}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-500">Duration</span>
                      <span className="font-medium text-ink-900">30 minutes</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Button variant="ghost" onClick={() => setStep(3)}><ArrowLeft className="h-4 w-4" /> Back</Button>
                    <Button onClick={() => setStep(5)}>Confirm <ArrowRight className="h-4 w-4" /></Button>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-4">
                  <h2 className="font-semibold text-ink-900">Confirm your appointment</h2>
                  <p className="text-sm text-ink-500">Please review and confirm your appointment details below.</p>
                  <div className="p-4 rounded-xl bg-ink-50 space-y-2 text-sm">
                    <p><span className="text-ink-500">Specialist:</span> <span className="font-medium text-ink-900">{specialist.name}</span></p>
                    <p><span className="text-ink-500">Date & Time:</span> <span className="font-medium text-ink-900">{date} at {time}</span></p>
                    <p><span className="text-ink-500">Type:</span> <span className="font-medium text-ink-900">{type === 'VIDEO' ? 'Video Consultation' : 'In-Person'}</span></p>
                    <p><span className="text-ink-500">Fee:</span> <span className="font-medium text-ink-900">₹{specialist.consultationFee}</span></p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Button variant="ghost" onClick={() => setStep(4)}><ArrowLeft className="h-4 w-4" /> Back</Button>
                    <Button onClick={handleConfirm}>Confirm Appointment</Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8">
              <div className="h-16 w-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h2 className="text-xl font-bold text-ink-900">Appointment Confirmed!</h2>
              <p className="mt-2 text-sm text-ink-500">Your appointment has been successfully booked.</p>
              <div className="mt-6 p-4 rounded-xl bg-ink-50 text-left max-w-sm mx-auto space-y-2 text-sm">
                <div className="flex items-center justify-between"><span className="text-ink-500">Appointment ID</span><span className="font-mono font-medium text-ink-900">WC{Date.now().toString().slice(-6)}</span></div>
                <div className="flex items-center justify-between"><span className="text-ink-500">Specialist</span><span className="font-medium text-ink-900">{specialist.name}</span></div>
                <div className="flex items-center justify-between"><span className="text-ink-500">Date</span><span className="font-medium text-ink-900">{date}</span></div>
                <div className="flex items-center justify-between"><span className="text-ink-500">Time</span><span className="font-medium text-ink-900">{time}</span></div>
                <div className="flex items-center justify-between"><span className="text-ink-500">Type</span><span className="font-medium text-ink-900">{type === 'VIDEO' ? 'Video' : 'In-Person'}</span></div>
              </div>
              <div className="mt-6 flex items-center justify-center gap-2">
                {type === 'VIDEO' && (
                  <Link to="/dashboard" className="btn-primary"><Video className="h-4 w-4" /> Join Meeting</Link>
                )}
                <Link to="/appointments" className="btn-secondary">View Appointments</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
