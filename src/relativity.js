// src/relativity.js
/**
 * Mayo Relativity Implementation
 * The more mayo you add, the slower time moves during lunch.
 */
export function calculateMayoDilation(mayoVolume) {
  const C = 299792458; // Speed of light
  const M = mayoVolume * 0.5; // Mayo constant
  return Math.sqrt(1 - (M / C));
}
