import { AREAS, CALENDAR_KEPT, CALENDAR_NEVER_KEPT, continueLabel, toggle } from '../content';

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
