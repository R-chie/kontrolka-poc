import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { cluster, colors, motion, shape, space, touchTarget, type } from '../../theme';
import type { Light } from '../../data/lights';
import EngineIcon from './icons/EngineIcon';
import OilIcon from './icons/OilIcon';
import TyreIcon from './icons/TyreIcon';

type Props = {
  light: Light;
  lit: boolean;
  selected: boolean;
  blinking: boolean;
  reducedMotion: boolean;
  onPress: () => void;
  disabled: boolean;
};

const CELL = space(9);
const ICON = space(5);
const FADE_MS = 150;

const icons = { oil: OilIcon, engine: EngineIcon, tyres: TyreIcon } as const;

export default function Lamp({
  light,
  lit,
  selected,
  blinking,
  reducedMotion,
  onPress,
  disabled,
}: Props) {
  const Icon = icons[light.id];
  const lampColor = light.lamp === 'red' ? cluster.lampRed : cluster.lampAmber;
  const opacity = useSharedValue(lit ? 1 : 0);
  const showBlink = blinking && lit;
  const flashes = showBlink && !reducedMotion;

  useEffect(() => {
    cancelAnimation(opacity);
    if (reducedMotion) {
      opacity.value = lit ? 1 : 0;
    } else if (flashes) {
      opacity.value = 1;
      opacity.value = withRepeat(
        withSequence(
          withDelay(motion.blinkHalfPeriodMs, withTiming(0, { duration: 0 })),
          withDelay(motion.blinkHalfPeriodMs, withTiming(1, { duration: 0 })),
        ),
        -1,
      );
    } else {
      opacity.value = withTiming(lit ? 1 : 0, { duration: FADE_MS });
    }
  }, [lit, flashes, reducedMotion, opacity]);

  const litStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));
  const label = showBlink ? `${light.name}, miga` : light.name;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      accessibilityLabel={label}
      style={styles.root}
    >
      <View style={[styles.cell, selected && styles.cellSelected]}>
        <View style={styles.layer}>
          <Icon size={ICON} color={cluster.lampOff} />
        </View>
        <Animated.View style={[styles.layer, litStyle]}>
          <Svg width={CELL} height={CELL} style={StyleSheet.absoluteFill}>
            <Defs>
              <RadialGradient id={`glow-${light.id}`} cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor={lampColor} stopOpacity={0.55} />
                <Stop offset="0.6" stopColor={lampColor} stopOpacity={0.18} />
                <Stop offset="1" stopColor={lampColor} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Circle cx={CELL / 2} cy={CELL / 2} r={CELL / 2} fill={`url(#glow-${light.id})`} />
          </Svg>
          <Icon size={ICON} color={lampColor} />
        </Animated.View>
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {light.name}
      </Text>
      {showBlink && reducedMotion ? (
        <View style={styles.tag}>
          <Text style={styles.tagText}>MIGA</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    minHeight: touchTarget,
    gap: space(1),
  },
  cell: {
    width: CELL,
    height: CELL,
    borderRadius: shape.large,
    backgroundColor: cluster.panel,
    borderWidth: 1,
    borderColor: cluster.panelEdge,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  cellSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  layer: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    ...type.labelSmall,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  tag: {
    paddingHorizontal: space(1),
    borderRadius: shape.extraSmall,
    backgroundColor: cluster.lampAmber,
  },
  tagText: {
    ...type.labelSmall,
    color: cluster.panel,
  },
});
