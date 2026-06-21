/**
 * routes/nutrition.js — All Nutrition API Endpoints
 *
 * ALL business logic runs server-side here (as required by the problem).
 * Frontend only sends raw input; this file does all calculations.
 *
 * In-Memory Storage:
 *   meals[] array stores all logged meals for the session.
 *   Data resets when server restarts — no database needed.
 *
 * Available Endpoints:
 *   POST   /api/nutrition/calculate       Nutrient Scaling Algorithm
 *   GET    /api/nutrition/meals           Fetch all logged meals
 *   DELETE /api/nutrition/meals/:id       Delete a meal by ID
 *   GET    /api/nutrition/goals           Get fitness goal thresholds
 *   POST   /api/nutrition/mock-scan       Simulate AI image scanner
 *   POST   /api/nutrition/validate-budget Server-side budget check
 */

const express = require('express');
const router  = express.Router();
const { foodDatabase, fitnessGoals, mockFoods } = require('../data/foodDatabase');

// ── In-Memory Meal Storage ───────────────────────────────────────────────────
// All meals logged in the current server session.
// This acts as our "database" — simple, fast, no setup needed.
let meals = [];

// ── POST /api/nutrition/calculate ────────────────────────────────────────────
// CORE FEATURE: Nutrient Scaling Algorithm
//
// Flow:
//   1. Receive foodName + grams from frontend
//   2. Validate inputs on server-side
//   3. Look up food in database (or use default if unknown)
//   4. Calculate scaling factor: factor = grams / 100
//   5. Multiply all 100g baseline values by factor
//   6. Save result to meals[] array
//   7. Return the calculated meal to frontend
router.post('/calculate', (req, res) => {
  const { foodName, grams } = req.body;

  // ── Input Validation ───────────────────────────────────────
  if (!foodName || typeof foodName !== 'string' || foodName.trim() === '') {
    return res.status(400).json({ error: 'Food name is required' });
  }

  const portionGrams = parseFloat(grams);
  if (!portionGrams || portionGrams <= 0 || isNaN(portionGrams)) {
    return res.status(400).json({ error: 'Valid portion weight in grams is required' });
  }

  // ── Food Lookup ────────────────────────────────────────────
  // Convert to lowercase for case-insensitive matching
  // If food not found, use "default" values (200 cal / 10g protein / 25g carbs / 8g fats)
  const key  = foodName.toLowerCase().trim();
  const base = foodDatabase[key] || foodDatabase['default'];

  // ── Nutrient Scaling ───────────────────────────────────────
  // factor = userGrams / 100  (since all DB values are per 100g)
  // e.g. 300g banana → factor = 3.0 → calories = 89 * 3.0 = 267 kcal
  const factor = portionGrams / 100;

  // Build the meal with scaled values, rounded to 1 decimal place
  const meal = {
    _id:         Date.now().toString(),   // unique ID from timestamp
    name:        foodName.trim(),
    grams:       portionGrams,
    calories:    parseFloat((base.calories * factor).toFixed(1)),
    protein:     parseFloat((base.protein  * factor).toFixed(1)),
    carbs:       parseFloat((base.carbs    * factor).toFixed(1)),
    fats:        parseFloat((base.fats     * factor).toFixed(1)),
    isKnownFood: key in foodDatabase,     // true = found in DB, false = estimated
    loggedAt:    new Date().toISOString()
  };

  // Save to in-memory array
  meals.push(meal);

  // Return the saved meal to frontend
  res.json(meal);
});

// ── GET /api/nutrition/meals ─────────────────────────────────────────────────
// Returns all meals stored in memory for this session.
// Frontend uses this to initialize state when app loads.
router.get('/meals', (req, res) => {
  res.json(meals);
});

// ── DELETE /api/nutrition/meals/:id ─────────────────────────────────────────
// Removes a single meal by its ID.
// Frontend passes the meal's _id in the URL: DELETE /api/nutrition/meals/1719123456789
// Progress bars recalculate automatically on the frontend after this.
router.delete('/meals/:id', (req, res) => {
  const idToDelete  = req.params.id;
  const beforeCount = meals.length;

  // Filter out the meal with the matching ID
  meals = meals.filter(m => m._id !== idToDelete);

  // If nothing was deleted, the ID didn't exist
  if (meals.length === beforeCount) {
    return res.status(404).json({ error: 'Meal not found' });
  }

  res.json({ success: true, message: 'Meal deleted successfully' });
});

// ── GET /api/nutrition/goals ─────────────────────────────────────────────────
// Returns the calorie + macro thresholds for all 3 fitness goals.
// Frontend uses these to:
//   - Set the max value for progress bars
//   - Determine when to trigger the "exceeded" state
//   - Calculate the percentage filled in each bar
router.get('/goals', (req, res) => {
  res.json(fitnessGoals);
});

// ── POST /api/nutrition/mock-scan ────────────────────────────────────────────
// Simulates an AI food photo recognition system.
// In a real app, this would call a vision AI model.
// Here we return a random food from our mock list to auto-fill the form.
router.post('/mock-scan', (req, res) => {
  const randomIndex = Math.floor(Math.random() * mockFoods.length);
  const detectedFood = mockFoods[randomIndex];
  res.json(detectedFood);  // { name: "Grilled Chicken", grams: 150 }
});

// ── POST /api/nutrition/validate-budget ─────────────────────────────────────
// Server-side budget validation (Backend Tracking State as required).
// Frontend sends current total + selected goal, server returns validation result.
// This is the "validation status flag" that controls the frontend color layout.
router.post('/validate-budget', (req, res) => {
  const { totalCalories, fitnessGoal } = req.body;

  // Get the goal thresholds (default to maintenance if goal not found)
  const goal = fitnessGoals[fitnessGoal] || fitnessGoals['maintenance'];

  // Calculate budget status
  const isExceeded = totalCalories > goal.calories;
  const remaining  = parseFloat((goal.calories - totalCalories).toFixed(1));
  const percentage = parseFloat(Math.min((totalCalories / goal.calories) * 100, 100).toFixed(1));

  res.json({
    isExceeded,              // true → turn bar red, show modal
    remaining,               // positive = calories left, negative = over by X
    percentage,              // 0–100 for progress bar width
    targetCalories: goal.calories
  });
});

module.exports = router;
