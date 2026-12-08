import { AREAS, CALENDAR_KEPT, CALENDAR_NEVER_KEPT, continueLabel, SOURCES, toggle } from '../content';

test('continue label counts the selection', () => {
  expect(continueLabel(0)).toBe('Continue');
  expect(continueLabel(3)).toBe('Continue with 3');
});

test('toggle adds then removes', () => {
  expect(toggle([], 'sleep')).toEqual(['sleep']);
  expect(toggle(['sleep', 'food'], 'sleep')).toEqual(['food']);
});

test('area keys are unique', () => {
  const keys = AREAS.map((a) => a.key);
  expect(new Set(keys).size).toBe(keys.length);
});

// Mirrors what the Python ICS parser stores (F2): times plus the four meta fields, nothing else.
test('calendar keeps metadata only', () => {
  expect(CALENDAR_KEPT).toEqual([
    'Start and end time',
    'Number of people',
    'Your response',
    'All-day or not',
    'Event ID',
  ]);
  const kept = CALENDAR_KEPT.join(' ').toLowerCase();
  for (const word of ['title', 'description', 'location', 'name', 'email']) {
    expect(kept).not.toContain(word);
  }
  expect(CALENDAR_NEVER_KEPT).toEqual(
    expect.arrayContaining(['Titles', 'Descriptions', 'Locations', "People's names and emails"]),
  );
});

// The server accepts only these keys (AREA_KEYS in src/healthapp/config.py); keep both lists equal.
test('area keys match the server list', () => {
  expect(AREAS.map((a) => a.key)).toEqual([
    'sleep', 'food', 'training', 'cycle', 'supplements', 'stress', 'caffeine',
    'alcohol', 'weather', 'work', 'social', 'illness', 'test_results',
  ]);
});

test('every data source opens its own screen', () => {
  expect(SOURCES.map((s) => [s.key, s.href])).toEqual([
    ['apple_health', '/health-data'],
    ['calendar', '/calendar'],
  ]);
});
