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

// My data sources, listed on the Me screen. A new source is one more entry here.
// Statuses stay honest: nothing is imported until the parsers and the event store exist.
export type Source = {
  key: string;
  icon: string;
  title: string;
  sub: string;
  status: string;
  href: '/health-data' | '/calendar';
};

export const SOURCES: readonly Source[] = [
  {
    key: 'apple_health',
    icon: '🍎',
    title: 'Apple Health',
    sub: 'Sleep, steps, heart rate and more',
    status: 'Not connected',
    href: '/health-data',
  },
  {
    key: 'calendar',
    icon: '📅',
    title: 'Calendar',
    sub: 'Meeting times only, never titles',
    status: 'Not imported',
    href: '/calendar',
  },
];

// F2 · Calendar import. KEPT mirrors what the Python ICS parser stores: times plus the four meta
// fields (attendees, response, all_day, event_id). A test pins the exact list, so the screen and the
// parser can't drift apart.
export const CALENDAR_KEPT: readonly string[] = [
  'Start and end time',
  'Number of people',
  'Your response',
  'All-day or not',
  'Event ID',
];

export const CALENDAR_NEVER_KEPT: readonly string[] = [
  'Titles',
  'Descriptions',
  'Locations',
  "People's names and emails",
];

export function continueLabel(nSelected: number): string {
  return nSelected > 0 ? `Continue with ${nSelected}` : 'Continue';
}

export function toggle(selected: readonly string[], key: string): string[] {
  return selected.includes(key) ? selected.filter((k) => k !== key) : [...selected, key];
}
