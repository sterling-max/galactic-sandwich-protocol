// src/telemetry.js
/**
 * Sandwich Telemetry v2
 * Monitors bread emotions and mood swings.
 */
export function logBreadMood(bread) {
  const moods = ['Joy', 'Sadness', 'Anger', 'Fear', 'Disgust'];
  const currentMood = moods[Math.floor(Math.random() * moods.length)];
  console.log(`Bread Telemetry: Current mood is ${currentMood}.`);
  return currentMood;
}
