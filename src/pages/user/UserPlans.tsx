import { Dumbbell, Apple, Activity, HeartPulse } from 'lucide-react';
import { mockWorkoutPlan, mockDietPlan, mockPhysiotherapyPlan, mockWellnessPlan } from '@/mockData';

const plans = [
  { data: mockWorkoutPlan, icon: Dumbbell, type: 'Workout' },
  { data: mockDietPlan, icon: Apple, type: 'Nutrition' },
  { data: mockPhysiotherapyPlan, icon: Activity, type: 'Physiotherapy' },
  { data: mockWellnessPlan, icon: HeartPulse, type: 'Wellness' },
];

export default function UserPlans() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">My Plans</h1>
        <p className="mt-1 text-sm text-ink-500">Your personalized health and wellness plans from your specialists.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {plans.map(({ data, icon: Icon, type }) => (
          <div key={data.id} className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600"><Icon className="h-5 w-5" /></div>
              <div>
                <h3 className="font-semibold text-ink-900">{data.name}</h3>
                <p className="text-xs text-ink-500">{type} Plan · by {data.createdBy}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-ink-500">Progress</span>
              <span className="font-medium text-ink-700">{data.progress}%</span>
            </div>
            <div className="h-2 bg-ink-100 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-accent-500 rounded-full transition-all duration-500" style={{ width: `${data.progress}%` }} />
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div>
                <p className="text-xs text-ink-400">Start Date</p>
                <p className="text-ink-700">{data.startDate}</p>
              </div>
              <div>
                <p className="text-xs text-ink-400">End Date</p>
                <p className="text-ink-700">{data.endDate}</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs text-ink-400 mb-2">Goals</p>
              <div className="flex flex-wrap gap-1.5">
                {data.goals.map((g, i) => (
                  <span key={i} className="badge bg-accent-50 text-accent-700">{g}</span>
                ))}
              </div>
            </div>

            <p className="text-sm text-ink-500 bg-ink-50 rounded-xl p-3">{data.instructions}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
