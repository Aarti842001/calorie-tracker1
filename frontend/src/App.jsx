/**
 * App.jsx — Root Application Component
 *
 * This is the brain of the frontend.
 * Responsibilities:
 *   - Holds ALL application state (meals, fitness goal, goals thresholds)
 *   - Makes all API calls to the backend
 *   - Passes data and handlers down to child components
 *   - Calculates running totals from meals array
 *   - Determines if budget is exceeded (controls red bar + modal)
 *
 * State:
 *   meals        → array of all logged meal objects
 *   fitnessGoal  → "weight_loss" | "maintenance" | "muscle_gain"
 *   goals        → thresholds fetched from backend (calories, protein, carbs, fats)
 *   showModal    → true when budget is first exceeded (triggers warning)
 *   errorMsg     → any error string to show to the user
 *   loading      → true while fetching initial data from backend
 */

import { useState, useEffect, useCallback } from 'react';
import FitnessGoalToggle  from './components/FitnessGoalToggle.jsx';
import Dashboard          from './components/Dashboard.jsx';
import LoggingPanel       from './components/LoggingPanel.jsx';
import MealHistory        from './components/MealHistory.jsx';
import BudgetExceededModal from './components/BudgetExceededModal.jsx';

// Base URL for all API calls — Vite proxy forwards /api to localhost:5000
const API = '/api/nutrition';

// Default goal values used while fetching from backend (prevents flash)
const DEFAULT_GOALS = {
  weight_loss: { label: 'Weight Loss', calories: 1500, protein: 120, carbs: 150, fats: 50  },
  maintenance: { label: 'Maintenance', calories: 2000, protein: 150, carbs: 225, fats: 65  },
  muscle_gain: { label: 'Muscle Gain', calories: 2500, protein: 200, carbs: 300, fats: 80  }
};

function App() {
  // ── State Variables ──────────────────────────────────────────────────────
  const [meals,       setMeals]       = useState([]);              // all logged meals
  const [fitnessGoal, setFitnessGoal] = useState('maintenance');   // selected fitness goal key
  const [goals,       setGoals]       = useState(DEFAULT_GOALS);   // thresholds from backend
  const [showModal,   setShowModal]   = useState(false);           // budget exceeded modal
  const [errorMsg,    setErrorMsg]    = useState('');              // error display
  const [loading,     setLoading]     = useState(true);            // initial loading state

  // ── On Mount: Fetch Goals + Existing Meals from Backend ─────────────────
  useEffect(() => {
    Promise.all([
      fetch(`${API}/goals`).then(r => r.json()),   // fitness goal thresholds
      fetch(`${API}/meals`).then(r => r.json())    // any meals already logged
    ])
    .then(([goalsData, mealsData]) => {
      setGoals(goalsData);
      setMeals(mealsData);
    })
    .catch(() => {
      setErrorMsg('Cannot connect to backend. Make sure server is running on port 5000.');
    })
    .finally(() => setLoading(false));
  }, []);

  // ── Derived State: Running Totals ────────────────────────────────────────
  // Recalculated every time meals array changes.
  // These feed directly into the progress bars.
  const totals = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein:  acc.protein  + meal.protein,
      carbs:    acc.carbs    + meal.carbs,
      fats:     acc.fats     + meal.fats
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  // Current goal thresholds based on selected fitness goal
  const currentGoal = goals[fitnessGoal] || goals.maintenance;

  // Budget exceeded flag — drives the red bar + modal logic
  const isExceeded = totals.calories > currentGoal.calories;

  // ── Handler: Add a Meal ──────────────────────────────────────────────────
  // Sends food name + grams to backend → backend scales nutrients → saves
  const handleAddMeal = useCallback(async (foodName, grams) => {
    setErrorMsg('');
    try {
      const res = await fetch(`${API}/calculate`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ foodName, grams: parseFloat(grams) })
      });

      // Handle server-side validation errors
      if (!res.ok) {
        const err = await res.json();
        setErrorMsg(err.error || 'Failed to add meal');
        return;
      }

      const newMeal    = await res.json();
      const prevTotal  = meals.reduce((sum, m) => sum + m.calories, 0);
      const newTotal   = prevTotal + newMeal.calories;

      // Add new meal to local state
      setMeals(prev => [...prev, newMeal]);

      // Show warning modal ONLY when crossing the budget threshold for the first time
      // (not every time user adds a meal while already over budget)
      if (newTotal > currentGoal.calories && prevTotal <= currentGoal.calories) {
        setShowModal(true);
      }
    } catch {
      setErrorMsg('Connection error — is the backend server running?');
    }
  }, [meals, currentGoal]);

  // ── Handler: AI Image Scan (Mock) ────────────────────────────────────────
  // Calls backend which returns a random mock food to auto-fill the form
  const handleMockScan = useCallback(async () => {
    try {
      const res  = await fetch(`${API}/mock-scan`, { method: 'POST' });
      const data = await res.json();
      return data; // { name: "Grilled Chicken", grams: 150 }
    } catch {
      setErrorMsg('Mock scan failed — check backend connection.');
      return null;
    }
  }, []);

  // ── Handler: Delete a Meal ────────────────────────────────────────────────
  // Removes meal from backend memory + local state
  // Progress bars recalculate automatically (via totals derived state)
  const handleDeleteMeal = useCallback(async (id) => {
    try {
      await fetch(`${API}/meals/${id}`, { method: 'DELETE' });
      // Remove from local state — totals recalculate instantly
      setMeals(prev => prev.filter(m => m._id !== id));
    } catch {
      setErrorMsg('Failed to delete meal.');
    }
  }, []);

  // ── Loading Screen ───────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center fade-up">
          <div className="text-7xl mb-5">🥗</div>
          <p className="text-slate-600 font-semibold text-lg">Loading your dashboard...</p>
          <p className="text-slate-400 text-sm mt-1">Connecting to backend on port 5000</p>
        </div>
      </div>
    );
  }

  // ── Main Render ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-100">

      {/* ── HEADER ── */}
      <header className="bg-gradient-to-r from-indigo-600 via-blue-600 to-blue-500 shadow-lg sticky top-0 z-20">
        <div className="max-w-2xl mx-auto px-5 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">
              🥗 Calorie Tracker
            </h1>
            <p className="text-blue-200 text-xs font-medium mt-0.5">
              Macro Dashboard · Daily Food Journal
            </p>
          </div>

          {/* Status badge — changes based on budget */}
          <div className={`px-4 py-1.5 rounded-full text-xs font-bold border-2 transition-all ${
            isExceeded
              ? 'bg-red-500 border-red-400 text-white exceeded-glow'
              : 'bg-white/20 border-white/30 text-white'
          }`}>
            {isExceeded ? '⚠️ Over Budget' : '✅ On Track'}
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main className="max-w-2xl mx-auto px-4 py-5 space-y-4">

        {/* Error Banner */}
        {errorMsg && (
          <div className="bg-amber-50 border-l-4 border-amber-400 text-amber-800 px-4 py-3 rounded-xl text-sm font-medium fade-up">
            ⚠️ {errorMsg}
          </div>
        )}

        {/* Vibe Check — Fitness Goal Toggle (as required by problem) */}
        <div className="fade-up" style={{ animationDelay: '0ms' }}>
          <FitnessGoalToggle currentGoal={fitnessGoal} onGoalChange={setFitnessGoal} />
        </div>

        {/* Visual Dashboard — calorie bar + macro bars */}
        <div className="fade-up" style={{ animationDelay: '50ms' }}>
          <Dashboard totals={totals} goal={currentGoal} isExceeded={isExceeded} />
        </div>

        {/* Logging Panel — food input form */}
        <div className="fade-up" style={{ animationDelay: '100ms' }}>
          <LoggingPanel onAddMeal={handleAddMeal} onMockScan={handleMockScan} />
        </div>

        {/* Daily Meal History — list of logged meals with delete */}
        <div className="fade-up" style={{ animationDelay: '150ms' }}>
          <MealHistory meals={meals} onDelete={handleDeleteMeal} />
        </div>

      </main>

      {/* Budget Exceeded Modal — pops up when calories cross the limit */}
      {showModal && (
        <BudgetExceededModal
          exceeded={Math.round(totals.calories - currentGoal.calories)}
          onClose={() => setShowModal(false)}
        />
      )}

    </div>
  );
}

export default App;
