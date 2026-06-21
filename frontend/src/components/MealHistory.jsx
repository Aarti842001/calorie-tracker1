/**
 * MealHistory.jsx — Daily Meal History List
 *
 * Displays all meals logged today in a scrollable list.
 * Each meal row shows:
 *   - Food name + portion weight badge
 *   - "estimated" badge if food wasn't in our database
 *   - Calorie count (highlighted in orange)
 *   - Protein / Carbs / Fats breakdown
 *   - Trash icon button to delete the meal (calls backend DELETE endpoint)
 *
 * When a meal is deleted:
 *   - It's removed from backend memory
 *   - Removed from local state in App.jsx
 *   - Progress bars recalculate automatically
 *
 * At the bottom, shows running totals for the full day.
 *
 * Props:
 *   meals    → array of meal objects from App.jsx state
 *   onDelete → async function(id) — called when trash icon is clicked
 */

/**
 * MealRow — Single row in the meal history list
 * Props: meal object, onDelete callback
 */
function MealRow({ meal, onDelete }) {
  return (
    <div className="slide-in flex items-center gap-3 p-4 bg-slate-50 hover:bg-blue-50
      rounded-xl border border-slate-100 hover:border-blue-100 transition-all duration-200 group">

      {/* ── Meal Info (left side) ────────────────────────────── */}
      <div className="flex-1 min-w-0">

        {/* Food name + badges row */}
        <div className="flex items-center gap-2 flex-wrap mb-1.5">
          {/* Food name */}
          <span className="font-bold text-slate-800 text-sm">{meal.name}</span>

          {/* Portion weight badge */}
          <span className="text-xs bg-white border border-slate-200 text-slate-500
            rounded-full px-2 py-0.5 font-medium">
            {meal.grams}g
          </span>

          {/* "estimated" badge when food wasn't found in database */}
          {!meal.isKnownFood && (
            <span className="text-xs bg-amber-50 text-amber-500 border border-amber-200
              rounded-full px-2 py-0.5 font-medium">
              estimated
            </span>
          )}
        </div>

        {/* Nutrition details row */}
        <div className="flex gap-3 flex-wrap text-xs">
          {/* Calories — more prominent orange color */}
          <span className="font-black text-orange-500">
            🔥 {meal.calories} kcal
          </span>
          {/* Macros — subtle slate color */}
          <span className="text-slate-400 font-medium">🥩 {meal.protein}g pro</span>
          <span className="text-slate-400 font-medium">🌾 {meal.carbs}g carb</span>
          <span className="text-slate-400 font-medium">🧈 {meal.fats}g fat</span>
        </div>
      </div>

      {/* ── Calorie Badge (center) ───────────────────────────── */}
      <div className="flex-shrink-0 hidden sm:block">
        <span className="bg-orange-100 text-orange-600 font-black text-sm
          px-3 py-1.5 rounded-xl">
          {meal.calories}
          <span className="text-xs font-medium ml-0.5">kcal</span>
        </span>
      </div>

      {/* ── Delete Button (right side) ───────────────────────── */}
      {/* Trash icon — visible on hover, calls onDelete with meal._id */}
      <button
        onClick={() => onDelete(meal._id)}
        title="Remove this meal"
        className="flex-shrink-0 w-8 h-8 flex items-center justify-center
          rounded-full text-slate-200 hover:text-red-400 hover:bg-red-50
          transition-all duration-200 opacity-0 group-hover:opacity-100"
      >
        🗑️
      </button>
    </div>
  );
}

function MealHistory({ meals, onDelete }) {

  // ── Empty State ──────────────────────────────────────────────────────────
  // Show a friendly prompt when no meals have been logged yet
  if (meals.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center">
        <div className="text-5xl mb-3">🍽️</div>
        <h3 className="text-slate-600 font-bold text-base mb-1">No meals logged yet</h3>
        <p className="text-slate-400 text-sm">
          Add your first food item using the form above!
        </p>
      </div>
    );
  }

  // ── Calculate Day Totals ──────────────────────────────────────────────────
  // Sum up all macros across all logged meals
  const dayTotals = meals.reduce(
    (acc, m) => ({
      calories: acc.calories + m.calories,
      protein:  acc.protein  + m.protein,
      carbs:    acc.carbs    + m.carbs,
      fats:     acc.fats     + m.fats
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">

      {/* Header row */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-black text-slate-800">
          📋 Today's Meals
        </h2>
        {/* Meal count badge */}
        <span className="bg-blue-100 text-blue-600 text-xs font-bold px-3 py-1 rounded-full">
          {meals.length} item{meals.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* ── Meal Rows ─────────────────────────────────────────── */}
      <div className="space-y-2">
        {meals.map((meal, index) => (
          <div key={meal._id} style={{ animationDelay: `${index * 50}ms` }}>
            <MealRow meal={meal} onDelete={onDelete} />
          </div>
        ))}
      </div>

      {/* ── Day Totals Footer ─────────────────────────────────── */}
      {/* Shows cumulative nutrition for all logged meals */}
      <div className="mt-4 pt-4 border-t-2 border-dashed border-slate-100">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Day Total
        </p>
        <div className="flex flex-wrap gap-3">
          <span className="bg-orange-50 text-orange-600 font-black text-sm px-3 py-1.5 rounded-xl">
            🔥 {Math.round(dayTotals.calories)} kcal
          </span>
          <span className="bg-blue-50 text-blue-600 font-semibold text-sm px-3 py-1.5 rounded-xl">
            🥩 {dayTotals.protein.toFixed(1)}g
          </span>
          <span className="bg-amber-50 text-amber-600 font-semibold text-sm px-3 py-1.5 rounded-xl">
            🌾 {dayTotals.carbs.toFixed(1)}g
          </span>
          <span className="bg-rose-50 text-rose-600 font-semibold text-sm px-3 py-1.5 rounded-xl">
            🧈 {dayTotals.fats.toFixed(1)}g
          </span>
        </div>
      </div>
    </div>
  );
}

export default MealHistory;
