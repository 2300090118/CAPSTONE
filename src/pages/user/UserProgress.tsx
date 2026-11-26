import { useState, useMemo } from 'react';
import { ProgressChart, MultiSeriesChart } from '@/components/charts/ProgressChart';
import { mockProgressRecords } from '@/mockData';

type Filter = '7' | '30' | '90' | '180' | '365';

const filterDays: Record<Filter, number> = { '7': 7, '30': 30, '90': 90, '180': 180, '365': 365 };

export default function UserProgress() {
  const [filter, setFilter] = useState<Filter>('30');

  const data = useMemo(() => {
    const days = filterDays[filter];
    const records = mockProgressRecords.slice(-Math.min(days, mockProgressRecords.length));
    return records.map((r) => ({
      date: r.date.slice(5),
      weight: r.weight,
      bmi: r.bmi,
      workout: r.workoutCompleted ? 1 : 0,
      calories: r.calories,
      water: r.waterIntake,
      pain: r.painLevel,
    }));
  }, [filter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">Progress Tracking</h1>
          <p className="mt-1 text-sm text-ink-500">Monitor your health metrics over time.</p>
        </div>
        <div className="flex gap-2">
          {(['7', '30', '90', '180', '365'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                filter === f ? 'bg-accent-600 text-white' : 'bg-white text-ink-600 border border-ink-200 hover:bg-ink-50'
              }`}
            >
              {f === '7' ? '7D' : f === '30' ? '30D' : f === '90' ? '3M' : f === '180' ? '6M' : '1Y'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Weight Trend</h3>
          <ProgressChart data={data} xKey="date" yKey="weight" type="area" height={240} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">BMI Trend</h3>
          <ProgressChart data={data} xKey="date" yKey="bmi" type="line" height={240} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Workout Consistency</h3>
          <ProgressChart data={data} xKey="date" yKey="workout" type="bar" height={240} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Calories Intake</h3>
          <ProgressChart data={data} xKey="date" yKey="calories" type="bar" height={240} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Water Intake</h3>
          <ProgressChart data={data} xKey="date" yKey="water" type="area" height={240} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 mb-4">Pain Reduction</h3>
          <ProgressChart data={data} xKey="date" yKey="pain" type="line" height={240} />
        </div>
      </div>
    </div>
  );
}
