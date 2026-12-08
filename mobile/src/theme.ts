// Peach design tokens, from the Peach design doc and its canvas.
export const colors = {
  // shared
  brown: '#3B2418', // text, headings
  brownDark: '#5E2914', // pressed primary
  primary: '#9A4A2A', // primary pill button, active tab
  onPrimary: '#FFF7F0',
  cream: '#FDF1E6', // page background
  sand: '#F3DCCB', // avatar, chip buttons
  sandLight: '#F8E2D2', // icon wells
  muted: '#6E5446', // secondary text
  body: '#5A3D2E', // card supporting text
  line: '#F3E6DB',
  track: '#EFE3D8', // empty bars and dots
  white: '#FFFFFF',
  // sleep tile
  plum: '#5A3A4A',
  plumBar: '#7A5868',
  plumText: '#F2C9DA',
  plumOn: '#FFF3F6',
  pink: '#F2B8CF',
  // signals
  green: '#3E7B45',
  greenLight: '#E2F1E2',
  greenTrack: '#CFE5CF',
  rose: '#C8673E',
  roseText: '#A33F22',
  lilac: '#7D63B0',
  lilacLight: '#ECE6F6',
  // kept for the start screens
  sage: '#F3DCCB',
  orange: '#C8673E',
} as const;

// Card colours per mood. Happy, Sleepy and Worried match the background baked into Peach's art.
export const moodColors = {
  happy: '#F4D4BB',
  calm: '#F7E9D7',
  sleepy: '#E4DCF1',
  worried: '#F4D9D2',
  curious: '#ECE7E3',
} as const;

export const fonts = {
  regular: 'Nunito_500Medium',
  medium: 'Nunito_600SemiBold',
  semibold: 'Nunito_700Bold',
  bold: 'Nunito_800ExtraBold',
  extrabold: 'Fredoka_600SemiBold', // headlines
  display: 'Fredoka_600SemiBold',
} as const;

export const radius = { card: 22, peach: 26, pill: 999 } as const;
