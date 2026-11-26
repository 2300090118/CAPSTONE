import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, HeartPulse, ShieldCheck } from 'lucide-react';
import Button from '@/components/common/Button';
import { Textarea } from '@/components/common/Input';
import VoiceInput from '@/components/common/VoiceInput';
import { useAuth } from '@/context/AuthContext';
import { useOnboarding } from '@/context/OnboardingContext';
import { useLanguage } from '@/context/LanguageContext';
import { findAssessmentIssue, validateAssessment, type AssessmentIssue } from '@/utils/assessmentValidation';
import type { AssessmentAccessMode, HealthAssessment } from '@/types';

type Step = 1 | 2 | 3 | 4;
type InputMode = 'self' | 'assisted';
type SafetyChoice = 'pending' | 'continue';
type Option = { value: string; label: string };

const NOT_SURE = 'NOT_SURE';
const areas: Option[] = ['Head', 'Chest', 'Back', 'Neck', 'Abdomen', 'Arm', 'Leg'].map((value) => ({ value, label: value }));
const concerns: Option[] = ['Pain', 'Stiffness', 'Weakness', 'Swelling', 'Stress', 'Sleep problem', 'Other'].map((value) => ({ value, label: value }));
const durations: Option[] = ['Today', 'Few days', 'Weeks', 'Longer'].map((value) => ({ value, label: value }));
const severityOptions: Option[] = ['Mild', 'Moderate', 'Severe'].map((value) => ({ value, label: value }));

function getSeverity(value: string): HealthAssessment['severity'] {
  return value === 'Mild' ? 'MILD' : value === 'Severe' ? 'SEVERE' : 'MODERATE';
}

export default function HealthAssessmentPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const { setHealthAssessment } = useOnboarding();
  const [accessMode, setAccessMode] = useState<AssessmentAccessMode>('normal');
  const [inputMode, setInputMode] = useState<InputMode>('self');
  const [completedBy, setCompletedBy] = useState<'patient' | 'caregiver'>('caregiver');
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [needsImmediateHelp, setNeedsImmediateHelp] = useState(false);
  const [safetyChoice, setSafetyChoice] = useState<SafetyChoice>('pending');
  const [issue, setIssue] = useState<AssessmentIssue | null>(null);
  const [clarificationResolved, setClarificationResolved] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ location: '', concern: '', severity: '', duration: '', details: '' });

  const notSureLabel = t.notSure;
  const assessment = useMemo<HealthAssessment>(() => ({
    userId: user?.id || 1,
    mainConcern: form.concern,
    concerns: [],
    severity: getSeverity(form.severity),
    duration: form.duration,
    location: form.location,
    symptoms: `${form.concern} ${form.details}`.trim(),
    painLevel: form.severity === 'Mild' ? 3 : form.severity === 'Severe' ? 9 : 6,
    triggerNotes: '',
    frequency: '',
    makesBetter: form.details,
    makesWorse: form.details,
    previousTreatment: '',
    consultedBefore: false,
    additionalInfo: form.details,
    createdAt: new Date().toISOString(),
    inputMode,
    accessMode,
    language,
    consistencyStatus: issue ? 'needs_clarification' : 'clear',
    needsImmediateHelp,
    severityUncertain: form.severity === NOT_SURE,
    durationUncertain: form.duration === NOT_SURE,
  }), [accessMode, form, inputMode, issue, language, needsImmediateHelp, user]);

  const setField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError('');
  };

  const chooseMode = (mode: AssessmentAccessMode) => {
    setAccessMode(mode);
    setInputMode(mode === 'assisted' ? 'assisted' : 'self');
    if (mode === 'assisted') setStep(1);
    setShowAllModes(false);
  };

  const [showAllModes, setShowAllModes] = useState(true);

  const questionOrder: Array<'location' | 'severity' | 'duration' | 'concern'> = accessMode === 'simple'
    ? ['location', 'severity', 'duration', 'concern']
    : ['location', 'concern', 'severity', 'duration'];
  const currentQuestion = questionOrder[step - 1];

  const next = () => {
    const requiredValue = form[currentQuestion];
    if (!requiredValue) {
      setError(t.validationRequired);
      return;
    }
    setError('');
    if (step < 4) setStep((current) => (current + 1) as Step);
  };

  const submit = () => {
    const validationError = validateAssessment(assessment);
    if (validationError) {
      setError(validationError);
      return;
    }
    const foundIssue = findAssessmentIssue(assessment);
    if (foundIssue && !issue && !clarificationResolved) {
      setIssue(foundIssue);
      return;
    }
    if (needsImmediateHelp || safetyChoice !== 'continue') return;

    setLoading(true);
    window.setTimeout(() => {
      setHealthAssessment({ ...assessment, consistencyStatus: 'clear', needsImmediateHelp: false });
      navigate('/recommendations');
    }, 1600);
  };

  const chooseClarification = (value: string) => {
    if (!issue) return;
    const selectedIssue = issue;
    setIssue(null);
    setClarificationResolved(true);
    if (value === NOT_SURE) {
      setField(selectedIssue.field === 'location' ? 'location' : selectedIssue.field === 'duration' ? 'duration' : 'severity', NOT_SURE);
    } else if (selectedIssue.field === 'location') {
      setField('location', value);
    } else if (selectedIssue.field === 'duration') {
      setField('duration', value);
    } else {
      setField('severity', value);
    }
  };

  if (loading) {
    return <div className="max-w-2xl mx-auto glass-panel rounded-3xl p-8 space-y-6" aria-live="polite"><HeartPulse className="h-10 w-10 text-accent-600 animate-pulse" /><h1 className="text-2xl font-bold text-ink-900">{t.loadingUnderstanding}</h1><p className="text-ink-600">{t.loadingAnalyzing}</p><p className="text-ink-600">{t.loadingFindingRelevant}</p></div>;
  }

  if (needsImmediateHelp) {
    return <UrgentGuidance onReturn={() => { setNeedsImmediateHelp(false); setSafetyChoice('pending'); }} message={t.urgentCareMessage} />;
  }

  const isSimple = accessMode === 'simple';
  return (
    <div className={`${isSimple ? 'text-lg' : ''} max-w-3xl space-y-5`}>
      <div className="glass-panel rounded-3xl p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold text-accent-700">{t.quickAssessment}</p><h1 className="text-2xl font-bold text-ink-900 mt-1">{accessMode === 'assisted' ? t.assistedAssessment : t.problemTitle}</h1><p className="mt-1 text-sm text-ink-600">{t.problemSubtitle}</p></div><span className="text-sm font-semibold text-accent-700 rounded-full px-3 py-1 bg-accent-50 whitespace-nowrap">{step} {t.stepOf} 4</span></div>

        {accessMode === 'assisted' && <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800"><strong>{t.assistedBanner}</strong><div className="mt-2"><span className="mr-3">Who is completing this assessment?</span><label className="mr-4"><input type="radio" checked={completedBy === 'caregiver'} onChange={() => setCompletedBy('caregiver')} /> Caregiver</label><label><input type="radio" checked={completedBy === 'patient'} onChange={() => setCompletedBy('patient')} /> Patient</label></div></div>}

        <div className="mt-5 flex flex-wrap gap-2" aria-label={t.needHelp}><button type="button" className="text-sm text-accent-700 underline focus:outline-none focus:ring-2 focus:ring-accent-500 rounded" onClick={() => setShowAllModes((value) => !value)}>{t.needHelp}</button><span className="badge bg-ink-100 text-ink-700">{accessMode === 'normal' ? 'Normal Mode' : accessMode === 'voice' ? t.voiceMode : accessMode === 'simple' ? t.simpleMode : t.assistedBanner}</span></div>
        {showAllModes && <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2"><ModeButton active={accessMode === 'normal'} label="Normal Mode" onClick={() => chooseMode('normal')} /><ModeButton active={accessMode === 'voice'} label={t.voiceMode} onClick={() => chooseMode('voice')} /><ModeButton active={accessMode === 'simple'} label={t.simpleMode} onClick={() => chooseMode('simple')} /><ModeButton active={accessMode === 'assisted'} label={t.helpingSomeone} onClick={() => chooseMode('assisted')} /></div>}

        <div className="mt-7 min-h-[300px]">
          {currentQuestion === 'location' && <Question title={t.selectArea} options={[...areas, { value: NOT_SURE, label: notSureLabel }]} value={form.location} onSelect={(value) => setField('location', value)} large={isSimple} />}
          {currentQuestion === 'severity' && <Question title={t.severityPrompt} options={[...severityOptions, { value: NOT_SURE, label: notSureLabel }]} value={form.severity} onSelect={(value) => setField('severity', value)} large={isSimple} />}
          {currentQuestion === 'duration' && <Question title={t.durationPrompt} options={[...durations, { value: NOT_SURE, label: notSureLabel }]} value={form.duration} onSelect={(value) => setField('duration', value)} large={isSimple} />}
          {currentQuestion === 'concern' && <div className="space-y-5"><Question title={t.concernPrompt} options={concerns} value={form.concern} onSelect={(value) => setField('concern', value)} large={isSimple} /><Textarea label={`${t.concernPrompt} (${t.optional})`} rows={3} value={form.details} onChange={(event) => setField('details', event.target.value)} placeholder={t.problemFeelingPlaceholder} />{(accessMode === 'voice' || accessMode === 'simple') && <VoiceInput language={language} label={t.voiceTap} listeningLabel={t.voiceListening} unsupportedMessage="Voice input is not supported in this browser. You can use Simple Mode or type your concern." value={form.details} onChange={(value) => setField('details', value)} />}</div>}
        </div>

        {error && <p className="mt-3 text-sm text-red-700" role="alert">{error}</p>}
        {issue && <div className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 space-y-3" role="alert"><div className="flex gap-2"><AlertTriangle className="h-5 w-5 text-amber-700" /><div><p className="font-semibold text-amber-900">{t.inputCheck}</p><p className="text-sm text-amber-800 mt-1">{t.mismatchTitle}</p></div></div><p className="text-sm text-amber-900">{t.selectedAnswer}: <strong>{issue.selected}</strong>. {t.descriptionMentions}: <strong>{issue.mentioned}</strong>. {t.useAnswer}</p><div className="flex flex-wrap gap-2"><button type="button" className="btn-secondary" onClick={() => chooseClarification(issue.selected)}>{issue.selected}</button><button type="button" className="btn-secondary" onClick={() => chooseClarification(issue.mentioned)}>{issue.mentioned}</button><button type="button" className="btn-secondary" onClick={() => chooseClarification(NOT_SURE)}>{notSureLabel}</button></div></div>}

        {step === 4 && <SafetyChoicePanel choice={safetyChoice} onYes={() => setNeedsImmediateHelp(true)} onNo={() => { setNeedsImmediateHelp(false); setSafetyChoice('continue'); }} t={t} />}
        <div className="mt-6 flex items-center justify-between gap-2"><Button variant="ghost" onClick={() => step > 1 && setStep((current) => (current - 1) as Step)} disabled={step === 1}><ArrowLeft className="h-4 w-4" /> {t.problemBack}</Button>{step < 4 ? <Button size="lg" onClick={next}>{t.problemContinue} <ArrowRight className="h-4 w-4" /></Button> : <Button size="lg" onClick={submit} disabled={safetyChoice !== 'continue' || !!issue}><Check className="h-4 w-4" /> {t.problemFindSpecialist}</Button>}</div>
      </div>
    </div>
  );
}

function ModeButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return <button type="button" aria-pressed={active} onClick={onClick} className={`min-h-14 rounded-xl border px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-accent-500 ${active ? 'border-accent-600 bg-accent-50 text-accent-800' : 'border-ink-200 bg-white text-ink-700 hover:border-accent-300'}`}>{label}</button>;
}

function Question({ title, options, value, onSelect, large = false }: { title: string; options: Option[]; value: string; onSelect: (value: string) => void; large?: boolean }) {
  return <div className="space-y-4 animate-fade-in"><h2 className={`${large ? 'text-2xl' : 'text-xl'} font-bold text-ink-900`}>{title}</h2><div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{options.map((option) => <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onSelect(option.value)} className={`${large ? 'min-h-20 text-lg' : 'min-h-16'} rounded-2xl border px-4 py-3 text-left font-semibold transition focus:outline-none focus:ring-2 focus:ring-accent-500 ${value === option.value ? 'border-accent-600 bg-accent-50 text-accent-800 ring-1 ring-accent-600' : 'border-ink-200 bg-white text-ink-800 hover:border-accent-300'}`}>{option.label}{option.value === NOT_SURE && <span className="block text-xs font-normal mt-1">No need to guess</span>}</button>)}</div></div>;
}

function SafetyChoicePanel({ choice, onYes, onNo, t }: { choice: SafetyChoice; onYes: () => void; onNo: () => void; t: { safetyPrompt: string; disclaimer: string; immediateHelp: string; continueSafely: string } }) {
  return <div className="mt-5 rounded-2xl border border-ink-200 bg-white/70 p-4"><div className="flex gap-2"><ShieldCheck className="h-5 w-5 text-accent-600" /><div><p className="font-semibold text-ink-900">{t.safetyPrompt}</p><p className="text-sm text-ink-600 mt-1">{t.disclaimer}</p></div></div><div className="mt-3 flex flex-wrap gap-2"><button type="button" className="btn-danger" onClick={onYes}>{t.immediateHelp}</button><button type="button" className={`btn-secondary ${choice === 'continue' ? 'ring-2 ring-accent-500' : ''}`} onClick={onNo}>{t.continueSafely}</button></div></div>;
}

function UrgentGuidance({ onReturn, message }: { onReturn: () => void; message: string }) {
  return <div className="max-w-2xl mx-auto glass-panel rounded-3xl border border-red-200 bg-red-50 p-8" role="alert"><AlertTriangle className="h-10 w-10 text-red-700" /><h1 className="mt-4 text-2xl font-bold text-red-900">Please seek urgent professional medical care or contact local emergency services.</h1><p className="mt-3 text-red-800">{message}</p><p className="mt-2 text-sm text-red-800">WellCare does not diagnose emergencies.</p><Button variant="secondary" className="mt-6" onClick={onReturn}>Return to Assessment</Button></div>;
}
