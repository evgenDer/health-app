import { dateLine, greetingLine, HOME, MOOD_LABEL, MOOD_ORDER, trackPosition } from '../home';

test('date line matches the design', () => {
  expect(dateLine(new Date(2026, 11, 5))).toBe('Saturday · 5 Dec');
});

test('greeting works with and without a name', () => {
  expect(greetingLine('Good evening', 'Alex')).toBe('Good evening, Alex');
  expect(greetingLine('Good evening')).toBe('Good evening');
});

test('every mood has content and a card label', () => {
  for (const m of MOOD_ORDER) {
    expect(HOME[m].mood).toBe(m);
    expect(MOOD_LABEL[m]).toBeTruthy();
  }
});

test('curious is the only real (non-sample) state and shows no numbers', () => {
  expect(HOME.curious.sample).toBe(false);
  for (const m of MOOD_ORDER.filter((k) => k !== 'curious')) expect(HOME[m].sample).toBe(true);
  const text = JSON.stringify(HOME.curious.tiles);
  expect(text).not.toMatch(/\d/);
  expect(text).toContain('Not enough data yet');
});

test('curious offers the Apple Health import', () => {
  expect(HOME.curious.action.href).toBe('/health-data');
});

test('no screen copy prescribes training, caffeine, supplements or medication', () => {
  const all = JSON.stringify(HOME).toLowerCase();
  for (const banned of ['skip the', 'you should', 'take ', 'medication', 'dose', 'recovery']) {
    expect(all).not.toContain(banned);
  }
});

test('track position puts the usual range in the middle third and clamps', () => {
  expect(trackPosition(45, [45, 55])).toBeCloseTo(1 / 3);
  expect(trackPosition(55, [45, 55])).toBeCloseTo(2 / 3);
  expect(trackPosition(0, [45, 55])).toBe(0);
  expect(trackPosition(999, [45, 55])).toBe(1);
  expect(trackPosition(50, [50, 50])).toBe(0.5);
});
