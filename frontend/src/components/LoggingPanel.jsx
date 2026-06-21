/**
 * LoggingPanel.jsx — Food Item Logging Form
 *
 * Lets the user log a food item in two ways:
 *   1. Manual entry: type food name + portion weight in grams
 *   2. Image Upload: click button → backend returns mock AI-detected food
 *                   → form auto-fills with detected name + grams
 *
 * On submit, sends data to parent App.jsx → App calls the backend API.
 * Clears the form after successful submission.
 *
 * Props:
 *   onAddMeal  → async function(foodName, grams) — called when user clicks Add
 *   onMockScan → async function() — called when user clicks Image Upload
 *                returns { name, grams } or null on error
 */

import { useState } from 'react';

function LoggingPanel({ onAddMeal, onMockScan }) {
  // ── Local Form State ───────────────────────────────────────────────────
  const [foodName,   setFoodName]   = useState('');    // food name input value
  const [grams,      setGrams]      = useState('');    // portion weight input value
  const [isAdding,   setIsAdding]   = useState(false); // true while API call is in progress
  const [isScanning, setIsScanning] = useState(false); // true while mock scan is running

  // Form is valid only when both fields have values
  const isValid = foodName.trim() !== '' && parseFloat(grams) > 0;

  // ── Handle Add Food ────────────────────────────────────────────────────
  const handleAdd = async () => {
    if (!isValid || isAdding) return; // prevent double submission

    setIsAdding(true);
    await onAddMeal(foodName.trim(), parseFloat(grams)); // delegate to App.jsx
    // Clear form after adding
    setFoodName('');
    setGrams('');
    setIsAdding(false);
  };

  // Allow pressing Enter in either field to submit
  const handleKeyDown = (e) => { if (e.key === 'Enter') handleAdd(); };

  // ── Handle Image Upload / AI Scan ─────────────────────────────────────
  // Calls mock scan endpoint → auto-fills the form fields
  const handleImageScan = async () => {
    setIsScanning(true);
    const detected = await onMockScan(); // returns { name, grams } from backend
    if (detected) {
      setFoodName(detected.name);
      setGrams(detected.grams.toString());
    }
    setIsScanning(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">

      {/* Panel header */}
      <h2 className="text-base font-black text-slate-800 mb-1">✍️ Log Food Item</h2>
      <p className="text-xs text-slate-400 mb-4">
        Type a food name and portion weight, or use AI scan to auto-fill
      </p>

      <div className="space-y-3">

        {/* ── Food Name Input ──────────────────────────────────── */}
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
            Food Name
          </label>
          <input
            type="text"
            value={foodName}
            onChange={e => setFoodName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g., Chicken, Rice, Roti, Banana..."
            className="
              w-full border-2 border-slate-200 rounded-xl px-4 py-3
              text-slate-800 placeholder-slate-300 text-sm font-medium
              focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50
              transition-all duration-200
            "
          />
        </div>

        {/* ── Portion Weight Input ─────────────────────────────── */}
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">
            Portion Weight
          </label>
          <div className="relative">
            <input
              type="number"
              value={grams}
              onChange={e => setGrams(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g., 200"
              min="1"
              max="5000"
              className="
                w-full border-2 border-slate-200 rounded-xl px-4 py-3 pr-16
                text-slate-800 placeholder-slate-300 text-sm font-medium
                focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50
                transition-all duration-200
              "
            />
            {/* "grams" unit badge inside the input */}
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">
              grams
            </span>
          </div>
        </div>

        {/* ── Action Buttons ───────────────────────────────────── */}
        <div className="flex gap-3 pt-1">

          {/* Add Food Button — green, disabled when form is empty */}
          <button
            onClick={handleAdd}
            disabled={!isValid || isAdding}
            className={`
              flex-1 py-3.5 rounded-xl font-bold text-sm transition-all duration-200
              flex items-center justify-center gap-2
              ${isValid && !isAdding
                ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md hover:shadow-lg active:scale-95'
                : 'bg-slate-100 text-slate-300 cursor-not-allowed'
              }
            `}
          >
            {isAdding ? (
              <>
                <span className="animate-spin">⏳</span> Adding...
              </>
            ) : (
              <>+ Add Food</>
            )}
          </button>

          {/* Image Upload / AI Scan Button — purple shimmer effect */}
          <button
            onClick={handleImageScan}
            disabled={isScanning}
            className={`
              flex-1 py-3.5 rounded-xl font-bold text-sm text-white
              flex items-center justify-center gap-2
              transition-all duration-200 active:scale-95
              ${isScanning
                ? 'bg-violet-300 cursor-not-allowed'
                : 'shimmer shadow-md hover:shadow-lg hover:opacity-90'
              }
            `}
          >
            {isScanning ? (
              <>
                <span className="animate-pulse">🔍</span> Scanning...
              </>
            ) : (
              <>📷 Image Upload</>
            )}
          </button>

        </div>

        {/* Helper tip */}
        <p className="text-center text-xs text-slate-300 pt-1">
          Press <kbd className="bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono text-xs">Enter</kbd> to quickly add food
        </p>
      </div>
    </div>
  );
}

export default LoggingPanel;
