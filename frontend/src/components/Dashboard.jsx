/**
 * Dashboard.jsx — Visual Progress Dashboard
 *
 * Displays:
 *   1. Stat summary cards (calories consumed, remaining, percentage)
 *   2. Large Daily Calorie Budget bar (GREEN when ok, CRIMSON when exceeded)
 *   3. Three smaller Macronutrient bars (Protein, Carbs, Fats)
 *
 * The main calorie bar color is controlled by the isExceeded prop:
 *   isExceeded = false → emerald green (#10b981)
 *   isExceeded = true  → crimson red (#DC143C) + glow animation
 *
 * Props:
 *   totals     → { calories, protein, carbs, fats } — running totals from App.jsx
 *   goal       → { calories, protein, carbs, fats } — current goal thresholds
 *   isExceeded → boolean — whether daily budget has been exceeded
 */

/**
 * MacroBar — Small horizontal progress bar for one macronutrient
 * Props: emoji, label, current (consumed), max (target), color (hex), unit
 */
function MacroBar({ emoji, label, current, max, color }) {
  // Calculate fill percentage, cap at 100% so bar doesn't overflow
  const pct = max > 0 ? Math.min((current / max) * 100, 100) : 0;

  return (
    <div className="mb-3">
      {/* Label row: macro name on left, consumed/target on right */}
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-semibold text-slate-700">
          {emoji} {label}
        </span>
        <span className="text-xs font-medium text-slate-400">
          {current.toFixed(1)}g
          <span className="text-slate-300 mx-1">/</span>
          {max}g
        </span>
      </div>

      {/* Progress bar track */}
      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
        {/* Progress bar fill — uses progress-fill class for smooth CSS transition */}
        <div
          className="h-2.5 rounded-full progress-fill"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>

      {/* Percentage label below bar */}
      <p className="text-right text-xs text-slate-400 mt-0.5">{pct.toFixed(0)}%</p>
    </div>
  );
}

/**
 * StatCard — Small summary card showing a single metric
 */
function StatCard({ label, value, sub, color }) {
  return (
    <div className={`${color} rounded-xl p-3 text-center`}>
      <p className="text-xs font-semibold text-slate-500 mb-1">{label}</p>
      <p className="text-lg font-black text-slate-800 leading-none">{value}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  );
}

function Dashboard({ totals, goal, isExceeded }) {
  // Calculate calorie progress percentage (capped at 100%)
  const caloriePct = goal.calories > 0
    ? Math.min((totals.calories / goal.calories) * 100, 100)
    : 0;

  // Remaining calories (negative if exceeded)
  const remaining = goal.calories - totals.calories;

  // Main bar color: GREEN normally, CRIMSON when exceeded
  const barColor  = isExceeded ? '#DC143C' : '#10b981';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <h2 className="text-base font-black text-slate-800 mb-4">📊 Daily Progress</h2>

      {/* ── STAT SUMMARY CARDS ─────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard
          label="Consumed"
          value={`${Math.round(totals.calories)}`}
          sub="kcal"
          color="bg-slate-50"
        />
        <StatCard
          label={isExceeded ? 'Over By' : 'Remaining'}
          value={`${Math.abs(Math.round(remaining))}`}
          sub="kcal"
          color={isExceeded ? 'bg-red-50' : 'bg-emerald-50'}
        />
        <StatCard
          label="Progress"
          value={`${caloriePct.toFixed(0)}%`}
          sub={`of ${goal.calories}`}
          color="bg-blue-50"
        />
      </div>

      {/* ── MAIN CALORIE BUDGET BAR ──────────────────────────── */}
      <div className={`mb-6 p-4 rounded-xl border-2 transition-all duration-500 ${
        isExceeded
          ? 'border-red-200 bg-red-50 exceeded-glow'   // red container when exceeded
          : 'border-slate-100 bg-slate-50'              // neutral container when ok
      }`}>

        {/* Bar header */}
        <div className="flex justify-between items-center mb-3">
          <span className="font-bold text-slate-700 text-sm">🔥 Daily Calorie Budget</span>
          <span className={`text-sm font-black ${isExceeded ? 'text-red-600' : 'text-emerald-600'}`}>
            {Math.round(totals.calories)} / {goal.calories} kcal
          </span>
        </div>

        {/* Large progress bar track */}
        <div className="w-full bg-white rounded-full h-7 overflow-hidden shadow-inner border border-slate-200">
          {/* Fill — turns crimson when exceeded, green when ok */}
          <div
            className="h-7 rounded-full progress-fill flex items-center justify-end pr-3"
            style={{
              width:           `${Math.max(caloriePct, caloriePct > 0 ? 1.5 : 0)}%`,
              backgroundColor: barColor
            }}
          >
            {/* Show percentage text inside bar when wide enough */}
            {caloriePct > 15 && (
              <span className="text-white text-xs font-black">{caloriePct.toFixed(0)}%</span>
            )}
          </div>
        </div>

        {/* Status text below bar */}
        <p className={`text-xs font-semibold mt-2 ${isExceeded ? 'text-red-600' : 'text-slate-400'}`}>
          {isExceeded
            ? `⚠️ You are ${Math.abs(Math.round(remaining))} kcal over your daily target!`
            : `✅ ${Math.round(remaining)} kcal remaining for today`
          }
        </p>
      </div>

      {/* ── THREE MACRO PROGRESS BARS ────────────────────────── */}
      <div className="border-t border-slate-100 pt-4">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
          Macronutrient Breakdown
        </p>

        {/* Protein — blue */}
        <MacroBar
          emoji="🥩"
          label="Protein"
          current={totals.protein}
          max={goal.protein}
          color="#3b82f6"
        />

        {/* Carbohydrates — amber */}
        <MacroBar
          emoji="🌾"
          label="Carbohydrates"
          current={totals.carbs}
          max={goal.carbs}
          color="#f59e0b"
        />

        {/* Fats — rose */}
        <MacroBar
          emoji="🧈"
          label="Fats"
          current={totals.fats}
          max={goal.fats}
          color="#f43f5e"
        />
      </div>
    </div>
  );
}

export default Dashboard;
