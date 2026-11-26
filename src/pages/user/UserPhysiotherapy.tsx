import { useState } from 'react';
import { Activity, CheckCircle, Heart } from 'lucide-react';
import { mockPhysiotherapyPlan } from '@/mockData';
import { mockProgressRecords } from '@/mockData';
import { ProgressChart } from '@/components/charts/ProgressChart';

export default function UserPhysiotherapy() {
  const [exercises, setExercises] = useState(mockPhysiotherapyPlan.exercises);
  const [painLevel, setPainLevel] = useState(3);

  const toggleExercise = (id: number) => {
    setExercises(exercises.map((e) => (e.id === id ? { ...e, completed: !e.completed } : e)));
  };

  const completed = exercises.filter((e) => e.completed).length;

  const chartData = mockProgressRecords.slice(-14).map((r) => ({
    date: r.date.slice(5),
    pain: r.painLevel,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Physiotherapy</h1>
        <p className="mt-1 text-sm text-ink-500">Track your rehabilitation exercises and recovery progress.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600 w-fit mb-3"><Activity className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Today's Exercises</p>
          <p className="text-lg font-semibold text-ink-900">{completed}/{exercises.length}</p>
        </div>
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600 w-fit mb-3"><CheckCircle className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Plan Progress</p>
          <p className="text-lg font-semibold text-ink-900">{mockPhysiotherapyPlan.progress}%</p>
        </div>
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-red-50 text-red-500 w-fit mb-3"><Heart className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Current Pain Level</p>
          <p className="text-lg font-semibold text-ink-900">{painLevel}/10</p>
        </div>
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-green-50 text-green-500 w-fit mb-3"><Activity className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Mobility Progress</p>
          <p className="text-lg font-semibold text-ink-900">Improving</p>
        </div>
      </div>

      {/* Pain Chart */}
      <div className="card p-5">
        <h3 className="font-semibold text-ink-900 mb-4">Pain Level Trend (14 Days)</h3>
        <ProgressChart data={chartData} xKey="date" yKey="pain" type="line" height={220} />
      </div>

      {/* Pain Level Recorder */}
      <div className="card p-5">
        <h3 className="font-semibold text-ink-900 mb-4">Record Today's Pain Level</h3>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="0"
            max="10"
            value={painLevel}
            onChange={(e) => setPainLevel(Number(e.target.value))}
            className="flex-1 accent-accent-600"
          />
          <span className="text-2xl font-bold text-ink-900 w-12 text-center">{painLevel}</span>
        </div>
        <p className="text-xs text-ink-400 mt-2">0 = no pain, 10 = severe pain</p>
      </div>

      {/* Exercises */}
      <div className="card p-5">
        <h3 className="font-semibold text-ink-900 mb-4">Rehabilitation Exercises</h3>
        <div className="space-y-3">
          {exercises.map((ex) => (
            <div key={ex.id} className={`flex items-center gap-4 p-3 rounded-xl border transition-all ${ex.completed ? 'bg-accent-50/50 border-accent-200' : 'bg-white border-ink-200'}`}>
              <button
                onClick={() => toggleExercise(ex.id)}
                className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  ex.completed ? 'bg-accent-600 border-accent-600 text-white' : 'border-ink-300 hover:border-accent-400'
                }`}
                aria-label={ex.completed ? 'Mark incomplete' : 'Mark complete'}
              >
                {ex.completed && <CheckCircle className="h-4 w-4" />}
              </button>
              <div className="flex-1">
                <p className={`font-medium text-sm ${ex.completed ? 'text-ink-500 line-through' : 'text-ink-900'}`}>{ex.name}</p>
                <p className="text-xs text-ink-400">{ex.day} · {ex.reps} reps{ex.painLevel ? ` · Pain: ${ex.painLevel}/10` : ''}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
