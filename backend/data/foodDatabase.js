/**
 * foodDatabase.js — Food Nutrition Constants & Fitness Goal Thresholds
 *
 * ALL values are per 100g (standard baseline).
 * The Nutrient Scaling Algorithm in routes/nutrition.js multiplies
 * these by (userGrams / 100) to get actual portion nutrition.
 *
 * Example: User logs 200g of rice
 *   factor   = 200 / 100 = 2.0
 *   calories = 130 * 2.0 = 260 kcal  ✓
 */

// ── Food Nutrition Database (values per 100g) ────────────────────────────────
const foodDatabase = {

  // ── Grains & Carbohydrates ──────────────────────────────────────────────────
  "rice":           { calories: 130, protein: 2.7,  carbs: 28.0, fats: 0.3  },
  "brown rice":     { calories: 112, protein: 2.6,  carbs: 23.5, fats: 0.9  },
  "oats":           { calories: 389, protein: 17.0, carbs: 66.0, fats: 7.0  },
  "oatmeal":        { calories: 71,  protein: 2.5,  carbs: 12.0, fats: 1.5  },
  "bread":          { calories: 265, protein: 9.0,  carbs: 49.0, fats: 3.2  },
  "pasta":          { calories: 131, protein: 5.0,  carbs: 25.0, fats: 1.1  },
  "roti":           { calories: 297, protein: 10.0, carbs: 50.0, fats: 7.0  },
  "chapati":        { calories: 297, protein: 10.0, carbs: 50.0, fats: 7.0  },
  "idli":           { calories: 39,  protein: 1.9,  carbs: 7.9,  fats: 0.2  },
  "dosa":           { calories: 168, protein: 3.8,  carbs: 26.0, fats: 5.7  },

  // ── Proteins ────────────────────────────────────────────────────────────────
  "chicken":        { calories: 165, protein: 31.0, carbs: 0.0,  fats: 3.6  },
  "chicken breast": { calories: 165, protein: 31.0, carbs: 0.0,  fats: 3.6  },
  "grilled chicken":{ calories: 165, protein: 31.0, carbs: 0.0,  fats: 3.6  },
  "egg":            { calories: 155, protein: 13.0, carbs: 1.1,  fats: 11.0 },
  "eggs":           { calories: 155, protein: 13.0, carbs: 1.1,  fats: 11.0 },
  "salmon":         { calories: 208, protein: 20.0, carbs: 0.0,  fats: 13.0 },
  "tuna":           { calories: 144, protein: 30.0, carbs: 0.0,  fats: 1.0  },
  "paneer":         { calories: 265, protein: 18.0, carbs: 1.2,  fats: 20.0 },
  "dal":            { calories: 116, protein: 9.0,  carbs: 20.0, fats: 0.4  },
  "lentils":        { calories: 116, protein: 9.0,  carbs: 20.0, fats: 0.4  },

  // ── Dairy ───────────────────────────────────────────────────────────────────
  "milk":           { calories: 61,  protein: 3.2,  carbs: 4.8,  fats: 3.3  },
  "yogurt":         { calories: 59,  protein: 10.0, carbs: 3.6,  fats: 0.4  },
  "greek yogurt":   { calories: 59,  protein: 10.0, carbs: 3.6,  fats: 0.4  },

  // ── Fruits & Vegetables ─────────────────────────────────────────────────────
  "banana":         { calories: 89,  protein: 1.1,  carbs: 23.0, fats: 0.3  },
  "apple":          { calories: 52,  protein: 0.3,  carbs: 14.0, fats: 0.2  },
  "orange":         { calories: 47,  protein: 0.9,  carbs: 12.0, fats: 0.1  },
  "broccoli":       { calories: 34,  protein: 2.8,  carbs: 7.0,  fats: 0.4  },
  "potato":         { calories: 77,  protein: 2.0,  carbs: 17.0, fats: 0.1  },
  "sweet potato":   { calories: 86,  protein: 1.6,  carbs: 20.0, fats: 0.1  },

  // ── Other Foods ─────────────────────────────────────────────────────────────
  "almonds":        { calories: 579, protein: 21.0, carbs: 22.0, fats: 50.0 },
  "caesar salad":   { calories: 180, protein: 8.0,  carbs: 10.0, fats: 12.0 },
  "banana smoothie":{ calories: 75,  protein: 3.5,  carbs: 15.0, fats: 1.2  },
  "pizza":          { calories: 266, protein: 11.0, carbs: 33.0, fats: 10.0 },

  // ── Default fallback for any unrecognized food name ─────────────────────────
  "default":        { calories: 200, protein: 10.0, carbs: 25.0, fats: 8.0  }
};

// ── Fitness Goal Thresholds ──────────────────────────────────────────────────
// Daily calorie + macro targets for each fitness mode.
// Switching the Fitness Goal toggle in the UI updates which
// of these values is used as the "budget limit".
const fitnessGoals = {
  weight_loss: {
    label:    "Weight Loss",
    calories: 1500,   // lower calories to create deficit
    protein:  120,    // high protein to preserve muscle
    carbs:    150,
    fats:     50
  },
  maintenance: {
    label:    "Maintenance",
    calories: 2000,   // balanced intake
    protein:  150,
    carbs:    225,
    fats:     65
  },
  muscle_gain: {
    label:    "Muscle Gain",
    calories: 2500,   // calorie surplus to build muscle
    protein:  200,    // highest protein for muscle synthesis
    carbs:    300,
    fats:     80
  }
};

// ── Mock Foods for AI Image Scan Simulation ──────────────────────────────────
// When user clicks "Image Upload", one of these is randomly returned
// to simulate what an AI food recognition model would detect.
const mockFoods = [
  { name: "Grilled Chicken", grams: 150 },
  { name: "Brown Rice",      grams: 200 },
  { name: "Caesar Salad",    grams: 250 },
  { name: "Oatmeal",         grams: 100 },
  { name: "Banana Smoothie", grams: 300 },
  { name: "Salmon",          grams: 120 },
  { name: "Greek Yogurt",    grams: 200 },
  { name: "Paneer",          grams: 100 },
  { name: "Dal",             grams: 250 }
];

module.exports = { foodDatabase, fitnessGoals, mockFoods };
