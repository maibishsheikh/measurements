// src/utils/measurementMath.js
// Length formatting and conversion utilities for Grade 2 Measurement

export function formatLength(value, unit = 'cm') {
  if (value === null || value === undefined) return '';
  return `${value} ${unit}`;
}

export function formatCmToM(cm) {
  if (cm < 100) return `${cm} cm`;
  const m = Math.floor(cm / 100);
  const rem = cm % 100;
  if (rem === 0) return `${m} m`;
  return `${m} m ${rem} cm`;
}

export function parseLengthString(str) {
  const clean = String(str).trim();
  const cmMatch = clean.match(/^(\d+)\s*cm$/i);
  if (cmMatch) return { value: parseInt(cmMatch[1], 10), unit: 'cm' };

  const mMatch = clean.match(/^(\d+)\s*m$/i);
  if (mMatch) return { value: parseInt(mMatch[1], 10), unit: 'm' };

  return { value: parseInt(clean, 10) || 0, unit: 'cm' };
}
