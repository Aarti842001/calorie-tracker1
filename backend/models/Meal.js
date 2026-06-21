const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  grams:       { type: Number, required: true },
  calories:    { type: Number, required: true },
  protein:     { type: Number, required: true },
  carbs:       { type: Number, required: true },
  fats:        { type: Number, required: true },
  isKnownFood: { type: Boolean, default: false },
  loggedAt:    { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Meal', mealSchema);
