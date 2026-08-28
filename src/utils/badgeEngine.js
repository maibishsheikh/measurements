// src/utils/badgeEngine.js
// Badge definitions and unlock triggers for Measurement: Length in cm & m

export const BADGES = [
  { id: 'first_measure',    icon: '📏', label: 'First Measure',    description: 'Answered your very first measurement question correctly!' },
  { id: 'hot_streak',       icon: '🔥', label: 'Ruler Streak',     description: 'Achieved a streak of 5 correct measurement answers!' },
  { id: 'super_streak',     icon: '⚡', label: 'Measure Prodigy',  description: 'Achieved a 10-question winning streak!' },
  { id: 'lab_champ',        icon: '🧪', label: 'Lab Champion',     description: 'Completed all 4 interactive simulation stations!' },
  { id: 'world_champ',      icon: '⭐', label: 'World Star',       description: 'Scored 3 stars in a Practice World!' },
  { id: 'boss_slayer',      icon: '👑', label: 'Boss Slayer',      description: 'Defeated a World Boss in battle!' },
  { id: 'century_scorer',   icon: '🎯', label: 'Centurion',        description: 'Answered over 20 questions in Practice!' },
  { id: 'measure_master',   icon: '🏆', label: 'Measuring Master', description: 'Completed the full 5-phase Measurement journey!' },
];

export function checkBadges(state) {
  const unlocked = [];

  // First correct answer
  const totalCorrect = state.districtCorrect?.reduce((s, c) => s + (c || 0), 0) || 0;
  if (totalCorrect >= 1) unlocked.push('first_measure');

  // Streak checks
  if (state.maxStreak >= 5) unlocked.push('hot_streak');
  if (state.maxStreak >= 10) unlocked.push('super_streak');

  // Simulation completion
  if (state.simStationsComplete && state.simStationsComplete.every(Boolean)) {
    unlocked.push('lab_champ');
  }

  // 3-star district check
  if (state.districtScores && state.districtScores.some(score => score !== null && score >= 9)) {
    unlocked.push('world_champ');
  }

  // Centurion
  if (state.currentQuestion >= 20 || totalCorrect >= 20) {
    unlocked.push('century_scorer');
  }

  // Boss slayer
  if (state.bossDefeated) {
    unlocked.push('boss_slayer');
  }

  // Full journey
  if (state.phaseComplete && Object.values(state.phaseComplete).every(Boolean)) {
    unlocked.push('measure_master');
  }

  return unlocked;
}
