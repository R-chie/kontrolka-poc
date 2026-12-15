import Svg, { Circle, G, Line, Path, Rect } from 'react-native-svg';
import type { LightId } from '../../data/lights';
import { colors, space } from '../../theme';

const HEIGHT = space(20);
const WIDTH = space(30);

const LABELS: Record<LightId, string> = {
  oil: 'Ilustracja: bańka z olejem i kropla oleju',
  engine: 'Ilustracja: blok silnika',
  tyres: 'Ilustracja: opona z bieżnikiem',
};

const stroke = {
  stroke: colors.onSurfaceVariant,
  strokeWidth: 4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

function Oil() {
  return (
    <G>
      <Path
        d="M72 56 L72 40 L112 40 L112 56 L136 72 L136 136 L48 136 L48 72 Z"
        fill={colors.surfaceContainerHighest}
        {...stroke}
      />
      <Path d="M112 48 L152 32 L160 40 L120 56" fill="none" {...stroke} />
      <Line x1="64" y1="96" x2="120" y2="96" stroke={colors.outline} strokeWidth={4} strokeLinecap="round" />
      <Path
        d="M192 56 C192 56 168 88 168 104 A24 24 0 0 0 216 104 C216 88 192 56 192 56 Z"
        fill={colors.onSurfaceVariant}
        stroke={colors.outline}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    </G>
  );
}

function Engine() {
  return (
    <G>
      <Rect x="56" y="64" width="128" height="72" rx="8" fill={colors.surfaceContainerHighest} {...stroke} />
      <Rect x="72" y="40" width="96" height="24" rx="4" fill={colors.surfaceContainerHighest} {...stroke} />
      <Line x1="96" y1="64" x2="96" y2="136" stroke={colors.outline} strokeWidth={4} />
      <Line x1="120" y1="64" x2="120" y2="136" stroke={colors.outline} strokeWidth={4} />
      <Line x1="144" y1="64" x2="144" y2="136" stroke={colors.outline} strokeWidth={4} />
      <Path d="M56 96 L32 96 M56 120 L32 120 M184 96 L208 96" fill="none" {...stroke} />
      <Circle cx="216" cy="96" r="8" fill="none" {...stroke} />
      <Circle cx="24" cy="108" r="8" fill="none" {...stroke} />
    </G>
  );
}

function Tyres() {
  const treads = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <G>
      <Circle cx="120" cy="80" r="64" fill={colors.surfaceContainerHighest} {...stroke} />
      {treads.map((angle) => (
        <Line
          key={angle}
          x1="120"
          y1="24"
          x2="120"
          y2="36"
          stroke={colors.outline}
          strokeWidth={8}
          strokeLinecap="round"
          rotation={angle}
          origin="120, 80"
        />
      ))}
      <Circle cx="120" cy="80" r="32" fill="none" {...stroke} />
      <Circle cx="120" cy="80" r="8" fill={colors.onSurfaceVariant} />
    </G>
  );
}

export default function PartIllustration({ lightId }: { lightId: LightId }) {
  return (
    <Svg
      width={WIDTH}
      height={HEIGHT}
      viewBox="0 0 240 160"
      accessible
      accessibilityRole="image"
      accessibilityLabel={LABELS[lightId]}
    >
      {lightId === 'oil' ? <Oil /> : lightId === 'engine' ? <Engine /> : <Tyres />}
    </Svg>
  );
}
