import { AREAS, continueLabel, toggle } from '../content';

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
