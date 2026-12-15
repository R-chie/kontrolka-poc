import type { TextStyle } from 'react-native';
import { ReduceMotion } from 'react-native-reanimated';

export const colors = {
  surface: '#0f1417',
  surfaceContainerLow: '#181c1f',
  surfaceContainerHighest: '#313539',
  onSurface: '#dfe3e7',
  onSurfaceVariant: '#c0c7cd',
  outline: '#8b9297',
  outlineVariant: '#41484d',
  primary: '#90cef4',
  onPrimary: '#00344a',
  secondaryContainer: '#374955',
  onSecondaryContainer: '#d1e5f4',
  error: '#ffb4ab',
  errorContainer: '#93000a',
  onErrorContainer: '#ffdad6',
  caution: '#ffba3b',
  cautionContainer: '#604100',
  onCautionContainer: '#ffdead',
  scrim: '#000000',
} as const;

export const cluster = {
  panel: '#05080a',
  panelEdge: '#1a1f23',
  lampRed: '#ff3b30',
  lampAmber: '#ffb000',
  lampOff: '#2a3035',
} as const;

export const type = {
  displaySmall: { fontSize: 36, lineHeight: 44, fontWeight: '400', letterSpacing: 0 },
  titleLarge: { fontSize: 22, lineHeight: 28, fontWeight: '400', letterSpacing: 0 },
  titleMedium: { fontSize: 16, lineHeight: 24, fontWeight: '500', letterSpacing: 0.15 },
  bodyLarge: { fontSize: 16, lineHeight: 24, fontWeight: '400', letterSpacing: 0.5 },
  bodyMedium: { fontSize: 14, lineHeight: 20, fontWeight: '400', letterSpacing: 0.25 },
  labelLarge: { fontSize: 14, lineHeight: 20, fontWeight: '500', letterSpacing: 0.1 },
  labelSmall: { fontSize: 11, lineHeight: 16, fontWeight: '500', letterSpacing: 0.5 },
} as const satisfies Record<string, TextStyle>;

export const space = (steps: number) => steps * 8;

export const shape = {
  extraSmall: 4,
  large: 16,
  extraLarge: 28,
  full: 9999,
} as const;

export const touchTarget = 48;

export const stateOpacity = {
  pressed: 0.1,
  disabledContainer: 0.12,
  disabledContent: 0.38,
  scrim: 0.32,
} as const;

export const withAlpha = (hex: string, opacity: number) =>
  `${hex}${Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0')}`;

export const motion = {
  sheetSpring: { damping: 80, stiffness: 500, mass: 1, overshootClamping: false },
  sheetReduced: { duration: 120, reduceMotion: ReduceMotion.Never },
  gaugeSpring: { damping: 12, stiffness: 120, mass: 1 },
  staggerMs: 80,
  bulbCheckMs: 1000,
  lampFadeMs: 150,
  blinkHalfPeriodMs: 450,
} as const;
