// src/gravity.js
/**
 * Sandwich Gravity Engine
 * Ensures ingredients stay between bread slices.
 * Warning: High carb density may warp local spacetime.
 */
export function applyGravity(ingredients) {
  console.log("Applying carbs-based gravity...");
  return ingredients.map(ing => {
    if (ing.name === 'lettuce' && ing.isSelfAware) {
      console.warn("Suppressing lettuce monologue: 'I am Groot' detected.");
      return { ...ing, isSelfAware: false, state: 'grounded' };
    }
    return { ...ing, state: 'grounded' };
  });
}
