/**
 * AI Life Companion — Design Tokens
 *
 * Direction: "Night Console" — a calm, instrument-panel dark theme built
 * around the app's signature moment, the 11:30 PM Night Review. The base
 * is a deep navy-charcoal (never pure black), with a warm amber "glow"
 * accent standing in for the nightly check-in, a cool violet for the AI
 * Coach's voice, and a teal for data/analytics. Numbers and timestamps
 * are always set in mono to feel measured and log-like, headings in Syne
 * for a geometric, slightly unconventional display voice, and body copy
 * in DM Sans for warmth and legibility.
 */

export const colors = {
  // Base surfaces
  bg: '#0A0D13',
  bgElevated: '#10141C',
  surface: '#141926',
  surfaceAlt: '#1B2130',
  surfaceHigh: '#232B3D',
  border: '#242C3B',
  borderSoft: '#1A2130',

  // Text
  textPrimary: '#EEF1F6',
  textSecondary: '#9AA5B8',
  textTertiary: '#5C6478',
  textInverse: '#0A0D13',

  // Signature accents
  glow: '#FFB454', // night-review amber glow
  glowSoft: '#FFB45426',
  violet: '#8C82FF', // AI Coach voice accent
  violetSoft: '#8C82FF22',
  teal: '#4FD8C4', // analytics / data accent
  tealSoft: '#4FD8C422',

  // Status
  success: '#6EE7A8',
  successSoft: '#6EE7A81F',
  warning: '#FFB454',
  danger: '#FF6B6B',
  dangerSoft: '#FF6B6B1F',

  // Charts
  chartGrid: '#1E2534',
  chartLineSleep: '#8C82FF',
  chartLineWater: '#4FD8C4',
  chartLineMood: '#FFB454',
  chartBarTask: '#4FD8C4',

  // Gradients (as tuples for expo-linear-gradient)
  gradientNight: ['#1B2130', '#0A0D13'] as const,
  gradientGlow: ['#FFB454', '#FF8A5B'] as const,
  gradientVoice: ['#8C82FF', '#4FD8C4'] as const,
};

export const fonts = {
  display: 'Syne_700Bold',
  displayMedium: 'Syne_600SemiBold',
  body: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  bodyBold: 'DMSans_700Bold',
  mono: 'IBMPlexMono_500Medium',
  monoRegular: 'IBMPlexMono_400Regular',
};

export const type = {
  h1: { fontFamily: fonts.display, fontSize: 30, lineHeight: 36, letterSpacing: -0.4 },
  h2: { fontFamily: fonts.display, fontSize: 22, lineHeight: 28, letterSpacing: -0.2 },
  h3: { fontFamily: fonts.displayMedium, fontSize: 18, lineHeight: 24 },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21 },
  bodyMedium: { fontFamily: fonts.bodyMedium, fontSize: 15, lineHeight: 21 },
  caption: { fontFamily: fonts.body, fontSize: 12.5, lineHeight: 17 },
  captionMedium: { fontFamily: fonts.bodyMedium, fontSize: 12.5, lineHeight: 17 },
  mono: { fontFamily: fonts.mono, fontSize: 13, lineHeight: 18 },
  monoLg: { fontFamily: fonts.mono, fontSize: 26, lineHeight: 30 },
};

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 36,
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 26,
  pill: 999,
};

export const shadow = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 6,
  },
  glow: {
    shadowColor: colors.glow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 8,
  },
};

const theme = { colors, fonts, type, space, radius, shadow };
export default theme;
