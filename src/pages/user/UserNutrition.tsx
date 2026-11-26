import { useState } from 'react';
import { Apple, CheckCircle, Flame, Droplets } from 'lucide-react';
import { mockDietPlan } from '@/mockData';

export default function UserNutrition() {
  const [meals, setMeals] = useState(mockDietPlan.meals);

  const toggleMeal = (id: number) => {
    setMeals(meals.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m)));
  };

  const totalCalories = meals.filter((m) => m.completed).reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.filter((m) => m.completed).reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.filter((m) => m.completed).reduce((sum, m) => sum + m.carbs, 0);
  const totalFats = meals.filter((m) => m.completed).reduce((sum, m) => sum + m.fats, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Nutrition</h1>
        <p className="mt-1 text-sm text-ink-500">Track your daily meals and nutritional intake.</p>
      </div>

      {/* Daily Targets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-orange-50 text-orange-500 w-fit mb-3"><Flame className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Calories</p>
          <p className="text-lg font-semibold text-ink-900">{totalCalories} / {mockDietPlan.dailyCalorieTarget}</p>
          <div className="h-1.5 bg-ink-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-orange-400 rounded-full" style={{ width: `${Math.min((totalCalories / mockDietPlan.dailyCalorieTarget) * 100, 100)}%` }} />
          </div>
        </div>
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-accent-50 text-accent-600 w-fit mb-3"><Apple className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Protein</p>
          <p className="text-lg font-semibold text-ink-900">{totalProtein} / {mockDietPlan.proteinTarget}g</p>
          <div className="h-1.5 bg-ink-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-accent-500 rounded-full" style={{ width: `${Math.min((totalProtein / mockDietPlan.proteinTarget) * 100, 100)}%` }} />
          </div>
        </div>
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-blue-50 text-blue-500 w-fit mb-3"><Droplets className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Carbs</p>
          <p className="text-lg font-semibold text-ink-900">{totalCarbs} / {mockDietPlan.carbsTarget}g</p>
          <div className="h-1.5 bg-ink-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-blue-400 rounded-full" style={{ width: `${Math.min((totalCarbs / mockDietPlan.carbsTarget) * 100, 100)}%` }} />
          </div>
        </div>
        <div className="card p-5">
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-500 w-fit mb-3"><Flame className="h-5 w-5" /></div>
          <p className="text-xs text-ink-400">Fats</p>
          <p className="text-lg font-semibold text-ink-900">{totalFats} / {mockDietPlan.fatsTarget}g</p>
          <div className="h-1.5 bg-ink-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${Math.min((totalFats / mockDietPlan.fatsTarget) * 100, 100)}%` }} />
          </div>
        </div>
      </div>

      {/* Water Intake */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-500"><Droplets className="h-5 w-5" /></div>
            <div>
              <p className="font-semibold text-ink-900">Water Intake</p>
              <p className="text-sm text-ink-500">2.1L of {mockDietPlan.waterTarget}L target</p>
            </div>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className={`h-8 w-6 rounded-md ${i < 4 ? 'bg-blue-400' : 'bg-ink-100'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Meals */}
      <div className="card p-5">
        <h3 className="font-semibold text-ink-900 mb-4">Today's Meals</h3>
        <div className="space-y-3">
          {meals.map((meal) => (
            <div key={meal.id} className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${meal.completed ? 'bg-accent-50/50 border-accent-200' : 'bg-white border-ink-200'}`}>
              <button
                onClick={() => toggleMeal(meal.id)}
                className={`h-6 w-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                  meal.completed ? 'bg-accent-600 border-accent-600 text-white' : 'border-ink-300 hover:border-accent-400'
                }`}
                aria-label={meal.completed ? 'Mark incomplete' : 'Mark complete'}
              >
                {meal.completed && <CheckCircle className="h-4 w-4" />}
              </button>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className={`font-medium ${meal.completed ? 'text-ink-500 line-through' : 'text-ink-900'}`}>{meal.name}</p>
                  <span className="badge bg-ink-100 text-ink-600">{meal.type.charAt(0) + meal.type.slice(1).toLowerCase()}</span>
                </div>
                <p className="text-xs text-ink-400 mt-1">{meal.items.join(', ')}</p>
                <div className="flex gap-4 mt-2 text-xs text-ink-500">
                  <span>{meal.calories} kcal</span>
                  <span>P: {meal.protein}g</span>
                  <span>C: {meal.carbs}g</span>
                  <span>F: {meal.fats}g</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
