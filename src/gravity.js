// src/gravity.js
/**
 * Sandwich Gravity Engine
 * Ensures ingredients stay between bread slices.
 * Warning: High carb density may warp local spacetime.
 */
export function applyGravity(ingredients) {
  console.log("Applying carbs-based gravity...");
  return ingredients.map(ing => ({ ...ing, state: 'grounded' }));
}
