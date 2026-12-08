// What the Home screen shows for each of Peach's moods. Pure data and functions, so it is easy to test.
//
// The mood itself is decided in Python later (peach_mood(day), see the Peach design doc).
// Until there is data and an API, Home shows Curious, which is the honest state with nothing imported.
// The other moods are SAMPLE content from the design, shown only in the dev mood preview.

export type MoodKey = 'happy' | 'calm' | 'sleepy' | 'worried' | 'curious';

export const MOOD_ORDER: readonly MoodKey[] = ['curious', 'happy', 'calm', 'sleepy', 'worried'];

export const MOOD_LABEL: Record<MoodKey, string> = {
  happy: 'Peach says',
  calm: 'Peach says',
  sleepy: 'Peach noticed',
  worried: 'Peach is worried',
  curious: 'Peach is curious',
};

export type Action = { label: string; href?: '/' | '/health-data' | '/calendar' | '/me' | '/welcome' };

export type Tile =
  | { kind: 'sleep'; value: string; bars: number[]; note: string }
  | { kind: 'hrv'; value: string; unit: string; note: string; usual?: [number, number]; current?: number }
  | { kind: 'restingHr'; value: string; unit: string; note: string; bars: number[] }
  | { kind: 'empty'; title: string; note: string };

// Every insight carries n, period, effect with interval, data quality and alternatives (CLAUDE.md).
export type Insight = {
  effect: string; // with its interval
  n: number;
  period: string;
  quality: 'good' | 'fair' | 'poor';
  alternatives: string;
};

export type Row = {
  icon: 'steps' | 'coffee' | 'moon' | 'import' | 'calendar' | 'bell' | 'areas';
  title: string;
  sub: string;
  insight?: Insight;
  trailing?: { type: 'check' } | { type: 'chip'; label: string; href?: Action['href'] };
};

export type ListCard =
  | { kind: 'rows'; title: string; rows: Row[] }
  | { kind: 'feeling'; title: string; options: string[]; note: string };

export type HomeContent = {
  mood: MoodKey;
  greeting: string;
  headline: string;
  support: string;
  action: Action;
  tiles: [Tile, Tile];
  list: ListCard;
  sample: boolean; // true = design sample, not my data
};

const SLEEP_WEEK = [14, 12, 15, 13, 14, 12];

export const HOME: Record<MoodKey, HomeContent> = {
  curious: {
    mood: 'curious',
    greeting: 'Hello',
    headline: "I don't know you yet.",
    support: 'Bring in your Apple Health export and I can start learning your usual.',
    action: { label: 'Import data', href: '/health-data' },
    tiles: [
      { kind: 'sleep', value: '—', bars: [], note: 'Not enough data yet' },
      { kind: 'hrv', value: '—', unit: '', note: 'Not enough data yet' },
    ],
    list: {
      kind: 'rows',
      title: 'Get started',
      rows: [
        {
          icon: 'import',
          title: 'Apple Health export',
          sub: 'Your full history from export.xml',
          trailing: { type: 'chip', label: 'Import', href: '/health-data' },
        },
        {
          icon: 'calendar',
          title: 'Calendar',
          sub: 'Meeting times only, never titles',
          trailing: { type: 'chip', label: 'Import', href: '/calendar' },
        },
        {
          icon: 'areas',
          title: 'What to keep an eye on',
          sub: 'Sleep, cycle, caffeine, training…',
          trailing: { type: 'chip', label: 'Pick', href: '/me' },
        },
      ],
    },
    sample: false,
  },
  happy: {
    mood: 'happy',
    greeting: 'Good evening',
    headline: 'Best sleep this week — 7h 12m!',
    support: '48 min above your usual (95% interval 30–66 min, last 14 nights).',
    action: { label: 'Plan a walk' },
    tiles: [
      { kind: 'sleep', value: '7h 12m', bars: [...SLEEP_WEEK, 22], note: 'Best this week' },
      { kind: 'hrv', value: '52', unit: 'ms', note: 'Within your usual 45–55', usual: [45, 55], current: 52 },
    ],
    list: {
      kind: 'rows',
      title: "Today's wins",
      rows: [{ icon: 'steps', title: '8,420 steps', sub: '420 above your usual', trailing: { type: 'check' } }],
    },
    sample: true,
  },
  calm: {
    mood: 'calm',
    greeting: 'Good evening',
    headline: 'A normal day.',
    support: 'Nothing stands out against your last 14 days.',
    action: { label: 'See the week' },
    tiles: [
      { kind: 'sleep', value: '7h 01m', bars: [...SLEEP_WEEK, 14], note: 'Close to your usual' },
      { kind: 'hrv', value: '49', unit: 'ms', note: 'Within your usual 45–55', usual: [45, 55], current: 49 },
    ],
    list: {
      kind: 'rows',
      title: 'Today',
      rows: [{ icon: 'steps', title: '7,980 steps', sub: 'Close to your usual', trailing: { type: 'check' } }],
    },
    sample: true,
  },
  sleepy: {
    mood: 'sleepy',
    greeting: 'Easy does it',
    headline: 'Short night — only 5h 10m.',
    support: '1h 40m under your usual (95% interval 1h 15m–2h 05m, last 14 nights).',
    action: { label: 'Plan a nap' },
    tiles: [
      { kind: 'sleep', value: '5h 10m', bars: [...SLEEP_WEEK, 4], note: '1h 40m under your usual' },
      { kind: 'hrv', value: '38', unit: 'ms', note: 'Below your usual 45–55', usual: [45, 55], current: 38 },
    ],
    list: {
      kind: 'rows',
      title: 'From your data',
      rows: [
        {
          icon: 'coffee',
          title: 'Nights after coffee past 14:00',
          sub: 'Compared with nights without',
          insight: {
            effect: '40 min less sleep (95% interval 15–65 min)',
            n: 12,
            period: 'last 90 days',
            quality: 'fair',
            alternatives: 'late training, a stressful day',
          },
        },
        {
          icon: 'moon',
          title: 'Lights out by 22:30',
          sub: 'Your 8 h nights started before 22:45',
          insight: {
            effect: '35 min more sleep (95% interval 20–50 min)',
            n: 18,
            period: 'last 90 days',
            quality: 'good',
            alternatives: 'weekends, a later alarm',
          },
          trailing: { type: 'chip', label: 'Remind me' },
        },
      ],
    },
    sample: true,
  },
  worried: {
    mood: 'worried',
    greeting: 'Checking in',
    headline: 'Your heart rate is up today.',
    support: 'Resting HR 9 above your usual (last 14 days). How do you feel?',
    action: { label: 'Check in' },
    tiles: [
      { kind: 'restingHr', value: '67', unit: 'bpm', bars: [8, 8, 8, 8, 8, 8, 22], note: '9 above your usual' },
      { kind: 'hrv', value: '41', unit: 'ms', note: 'Below your usual 45–55', usual: [45, 55], current: 41 },
    ],
    list: {
      kind: 'feeling',
      title: 'How are you feeling?',
      options: ['Fine', 'Tired', 'Stressed', 'Unwell'],
      note: "If you feel unwell or it stays high for a few days, it's worth checking in with a doctor.",
    },
    sample: true,
  },
};

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Saturday · 5 Dec", in the device's local time. */
export function dateLine(d: Date): string {
  return `${WEEKDAYS[d.getDay()]} · ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/** The two small lines under an insight row. */
export function insightLines(i: Insight): [string, string] {
  return [`${i.effect} · n = ${i.n} · ${i.period}`, `Data quality: ${i.quality} · Could also be: ${i.alternatives}`];
}

/** "Good evening, Alex", or just "Good evening" without a name. */
export function greetingLine(greeting: string, name?: string): string {
  return name ? `${greeting}, ${name}` : greeting;
}

/** Position 0..1 of a value on a track that shows the usual range in the middle third. */
export function trackPosition(value: number, usual: [number, number]): number {
  const [lo, hi] = usual;
  if (hi <= lo) return 0.5;
  const span = hi - lo;
  const min = lo - span;
  const max = hi + span;
  return Math.min(1, Math.max(0, (value - min) / (max - min)));
}
