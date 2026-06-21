/**
 * server.js — Main Express Server Entry Point
 *
 * Sets up middleware and routes, then starts the HTTP server.
 * Uses in-memory storage (no database needed — just run and go!).
 *
 * HOW TO RUN:
 *   npm install
 *   node server.js
 *
 * Server starts at: http://localhost:5000
 */

const express = require('express');
const cors    = require('cors');

// Import all nutrition API route handlers
const nutritionRoutes = require('./routes/nutrition');

const app  = express();
const PORT = 5000;

// ── Middleware Setup ─────────────────────────────────────────────────────────

// Allow React frontend (running on port 5173) to call this API
// Without this, browser blocks cross-origin requests (CORS policy)
app.use(cors({
  origin:  ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'DELETE']
}));

// Parse JSON bodies from incoming requests
// e.g. req.body will have { foodName: "rice", grams: 200 }
app.use(express.json());

// ── Route Registration ───────────────────────────────────────────────────────

// All nutrition-related endpoints live under /api/nutrition
// e.g. POST /api/nutrition/calculate, GET /api/nutrition/meals, etc.
app.use('/api/nutrition', nutritionRoutes);

// Simple health-check endpoint — to verify server is alive
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running fine!' });
});

// ── Start Listening ──────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('✅  Server is running!');
  console.log(`🚀  API → http://localhost:${PORT}/api/nutrition`);
  console.log('');
});
