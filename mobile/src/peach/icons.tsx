import Svg, { Circle, Path } from 'react-native-svg';

// Line icons from the Peach canvas (24×24 viewBox).
const PATHS = {
  chat: 'M4 5h16v11H9l-5 4z',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  moon: 'M19 15A8 8 0 019 5a8 8 0 1010 10z',
  apple: 'M12 7c-3-2-7 0-7 5s3 8 5 8c1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-3 5-8s-4-7-7-5zM12 7c0-2 1-3 3-4',
  steps: 'M7 4c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5zM17 10c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5z',
  check: 'M5 12l5 5 9-10',
  coffee: 'M5 8h11v5a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 10h2a2 2 0 010 4h-2',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z',
  import: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  bell: 'M6 16V11a6 6 0 0112 0v5l2 2H4zM10 20a2 2 0 004 0',
  areas: 'M4 6h16M4 12h10M4 18h6',
} as const;

export type IconName = keyof typeof PATHS | 'me';

export function Icon({ name, size = 18, color, stroke = 2 }: { name: IconName; size?: number; color: string; stroke?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {name === 'me' ? (
        <>
          <Circle cx={12} cy={8} r={4} />
          <Path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
        </>
      ) : (
        <Path d={PATHS[name]} />
      )}
    </Svg>
  );
}
