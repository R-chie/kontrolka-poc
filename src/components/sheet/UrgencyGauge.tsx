import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import type { Tone } from '../../data/lights';
import { colors, motion, space, type } from '../../theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);

const RADIUS = space(12);
const STROKE = space(2);
const WIDTH = RADIUS * 2 + STROKE;
const HEIGHT = RADIUS + STROKE;
const CENTER_X = RADIUS + STROKE / 2;
const CENTER_Y = RADIUS + STROKE / 2;
const ARC = `M ${STROKE / 2} ${CENTER_Y} A ${RADIUS} ${RADIUS} 0 0 1 ${WIDTH - STROKE / 2} ${CENTER_Y}`;
const LENGTH = Math.PI * RADIUS;

type Props = { value: number; tone: Tone; delayMs: number };

export default function UrgencyGauge({ value, tone, delayMs }: Props) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(reduced ? value : 0);

  useEffect(() => {
    if (reduced) {
      progress.value = value;
      return;
    }
    progress.value = 0;
    progress.value = withDelay(delayMs, withSpring(value, motion.gaugeSpring));
  }, [value, delayMs, reduced, progress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: LENGTH * (1 - Math.min(Math.max(progress.value, 0), 1)),
  }));

  const fill = tone === 'critical' ? colors.error : colors.caution;

  return (
    <View
      style={styles.root}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Pilność"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}
    >
      <Svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <Path
          d={ARC}
          stroke={colors.surfaceContainerHighest}
          strokeWidth={STROKE}
          strokeLinecap="round"
          fill="none"
        />
        <AnimatedPath
          d={ARC}
          stroke={fill}
          strokeWidth={STROKE}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${LENGTH} ${LENGTH}`}
          animatedProps={animatedProps}
        />
      </Svg>
      <Text style={styles.title}>Pilność</Text>
      <View style={[styles.ends, { width: WIDTH }]}>
        <Text style={styles.end}>niska</Text>
        <Text style={styles.end}>krytyczna</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', gap: space(1) },
  title: { ...type.labelLarge, color: colors.onSurface },
  ends: { flexDirection: 'row', justifyContent: 'space-between' },
  end: { ...type.labelSmall, color: colors.onSurfaceVariant },
});
