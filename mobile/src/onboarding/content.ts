// Content for the start screens. Pure data and functions, so it is easy to test.

export type Area = { key: string; label: string; icon: string; tint: string };

// Keys match the factor names planned for config/factors.yaml.
export const AREAS: readonly Area[] = [
  { key: 'sleep', label: 'Sleep', icon: '🌙', tint: '#e6e1f7' },
  { key: 'food', label: 'Food', icon: '🍴', tint: '#fbeccd' },
  { key: 'training', label: 'Training', icon: '🏃', tint: '#d6ebe8' },
  { key: 'cycle', label: 'Cycle', icon: '🌗', tint: '#e6e1f7' },
  { key: 'supplements', label: 'Vitamins', icon: '💊', tint: '#e2ecd5' },
  { key: 'stress', label: 'Stress', icon: '🔔', tint: '#fbe3d0' },
  { key: 'caffeine', label: 'Caffeine', icon: '☕', tint: '#fbe3d0' },
  { key: 'alcohol', label: 'Alcohol', icon: '🍷', tint: '#fbe3d0' },
  { key: 'weather', label: 'Weather', icon: '🌤', tint: '#d6ebe8' },
  { key: 'work', label: 'Work', icon: '📄', tint: '#ece4de' },
  { key: 'social', label: 'Social life', icon: '🫂', tint: '#e6e1f7' },
  { key: 'illness', label: 'Illness', icon: '🤒', tint: '#fbe3d0' },
  { key: 'test_results', label: 'Test results', icon: '🧪', tint: '#ece4de' },
];

// What F1 (health data import) brings in from the phone.
export const IMPORTED_SIGNALS: readonly string[] = [
  'Sleep',
  'Steps',
  'Resting heart rate',
  'Heart rate variability',
  'Period',
  'Caffeine',
  'Wrist temperature',
];

export function continueLabel(nSelected: number): string {
  return nSelected > 0 ? `Continue with ${nSelected}` : 'Continue';
}

export function toggle(selected: readonly string[], key: string): string[] {
  return selected.includes(key) ? selected.filter((k) => k !== key) : [...selected, key];
}
