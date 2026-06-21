/**
 * FitnessGoalToggle.jsx — "Vibe Check" Fitness Goal Selector
 *
 * Renders three clickable goal cards: Weight Loss / Maintenance / Muscle Gain.
 * When a goal is selected:
 *   - The card highlights with a colored border + background
 *   - Parent App.jsx updates fitnessGoal state
 *   - Dashboard immediately recalculates progress bar percentages
 *   - Budget threshold shifts to the new goal's calorie limit
 *   - Logged meals are NOT cleared (as required by the problem)
 *
 * Props:
 *   currentGoal  → string key of currently selected goal
 *   onGoalChange → callback to update App.jsx state
 */

// Goal configuration — each goal has a key, display label, emoji, calorie target, and accent color
const GOALS = [
  {
    key:     'weight_loss',
    label:   'Weight Loss',
    emoji:   '🏃',
    cal:     '1,500 kcal',
    desc:    'Calorie deficit',
    color:   'from-orange-400 to-red-400',
    border:  'border-orange-400',
    bg:      'bg-gradient-to-br from-orange-50 to-red-50',
    text:    'text-orange-600',
    active:  'bg-gradient-to-br from-orange-400 to-red-400'
  },
  {
    key:     'maintenance',
    label:   'Maintenance',
    emoji:   '⚖️',
    cal:     '2,000 kcal',
    desc:    'Balanced intake',
    color:   'from-blue-400 to-indigo-500',
    border:  'border-blue-400',
    bg:      'bg-gradient-to-br from-blue-50 to-indigo-50',
    text:    'text-blue-600',
    active:  'bg-gradient-to-br from-blue-400 to-indigo-500'
  },
  {
    key:     'muscle_gain',
    label:   'Muscle Gain',
    emoji:   '💪',
    cal:     '2,500 kcal',
    desc:    'Calorie surplus',
    color:   'from-emerald-400 to-teal-500',
    border:  'border-emerald-400',
    bg:      'bg-gradient-to-br from-emerald-50 to-teal-50',
    text:    'text-emerald-600',
    active:  'bg-gradient-to-br from-emerald-400 to-teal-500'
  }
];

function FitnessGoalToggle({ currentGoal, onGoalChange }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">

      {/* Section label */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-base font-black text-slate-800">🎯 Fitness Goal</span>
        <span className="text-xs text-slate-400 font-medium bg-slate-100 px-2 py-0.5 rounded-full">
          Vibe Check
        </span>
      </div>

      {/* Three goal cards */}
      <div className="grid grid-cols-3 gap-3">
        {GOALS.map(goal => {
          const isActive = currentGoal === goal.key;
          return (
            <button
              key={goal.key}
              onClick={() => onGoalChange(goal.key)}
              className={`
                relative flex flex-col items-center py-4 px-2 rounded-xl
                border-2 cursor-pointer transition-all duration-300 text-center
                ${isActive
                  /* Active: coloured gradient background, white text */
                  ? `${goal.active} border-transparent shadow-lg scale-105 text-white`
                  /* Inactive: white background, slate text, light hover */
                  : `bg-white ${goal.border} ${goal.text} hover:${goal.bg} hover:scale-102`
                }
              `}
            >
              {/* Goal emoji */}
              <span className="text-3xl mb-2">{goal.emoji}</span>

              {/* Goal name */}
              <span className="font-bold text-sm leading-tight">{goal.label}</span>

              {/* Calorie target */}
              <span className={`text-xs mt-1 font-semibold ${isActive ? 'text-white/80' : 'opacity-60'}`}>
                {goal.cal}
              </span>

              {/* Short description */}
              <span className={`text-xs mt-0.5 ${isActive ? 'text-white/70' : 'opacity-50'}`}>
                {goal.desc}
              </span>

              {/* Active checkmark indicator */}
              {isActive && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-white/30 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default FitnessGoalToggle;
