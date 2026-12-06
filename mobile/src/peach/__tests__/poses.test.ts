import { MOOD_ORDER } from '../home';
import { POSES } from '../parts';

jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));

test('every mood has a distinct pose', () => {
  for (const m of MOOD_ORDER) expect(POSES[m]).toBeDefined();
  expect(new Set(MOOD_ORDER.map((m) => POSES[m])).size).toBe(MOOD_ORDER.length);
});
