import { useState } from 'react';
import { Dumbbell, CheckCircle, Flame, Clock } from 'lucide-react';
import { mockWorkoutPlan } from '@/mockData';
import { ProgressChart } from '@/components/charts/ProgressChart';
import { mockProgressRecords } from '@/mockData';

export default function UserWorkouts() {
  const [exercises, setExercises] = useState(mockWorkoutPlan.exercises);

  const toggleExercise = (id: number) => {
    setExercises(exercises.map((e) => (e.id === id ? { ...e, completed: !e.completed } : e)));
  };

  const completed = exercises.filter((e) => e.completed).length;
  const totalCalories = exercises.filter((e) => e.completed).reduce((sum, e) => sum + (e.calories || 0), 0);

  const chartData = mockProgressRecords.slice(-14).map((r) => ({
    date: r.date.slice(5),
    completed: r.workoutCompleted ? 1 : 0,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Workouts</h1>
        <p className="mt-1 text-sm text-ink-500">Track your daily exercises and workout consistency.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600 w-fit mb-3"><Dumbbell className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Today's Workout</p>
          <p className="text-lg font-semibold text-ink-900">{completed}/{exercises.length}</p>
        </div>
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-orange-50 text-orange-500 w-fit mb-3"><Flame className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Calories Burned</p>
          <p className="text-lg font-semibold text-ink-900">{totalCalories} kcal</p>
        </div>
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600 w-fit mb-3"><CheckCircle className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Completion</p>
          <p className="text-lg font-semibold text-ink-900">{Math.round((completed / exercises.length) * 100)}%</p>
        </div>
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600 w-fit mb-3"><Clock className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Plan Progress</p>
          <p className="text-lg font-semibold text-ink-900">{mockWorkoutPlan.progress}%</p>
        </div>
      </div>

      {/* Chart */}
      <div className="card p-5">
        <h3 className="font-semibold text-ink-900 mb-4">Workout Consistency (14 Days)</h3>
        <ProgressChart data={chartData} xKey="date" yKey="completed" type="bar" height={220} />
      </div>

      {/* Exercises */}
      <div className="card p-5">
        <h3 className="font-semibold text-ink-900 mb-4">Today's Exercises</h3>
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
                <p className="text-xs text-ink-400">{ex.day} · {ex.sets} sets × {ex.reps} reps{ex.duration ? ` · ${ex.duration} min` : ''}</p>
              </div>
              {ex.calories && <span className="text-xs text-ink-500">{ex.calories} kcal</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
