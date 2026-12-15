import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, shape, space, touchTarget, type } from '../../theme';
import type { EngineMode } from '../../data/lights';

type Props = {
  value: EngineMode;
  onChange: (mode: EngineMode) => void;
};

const segments: { mode: EngineMode; label: string }[] = [
  { mode: 'steady', label: 'Świeci' },
  { mode: 'blinking', label: 'Miga' },
];

export default function EngineModeToggle({ value, onChange }: Props) {
  return (
    <View style={styles.root} accessibilityRole="radiogroup">
      {segments.map(({ mode, label }, index) => {
        const active = value === mode;
        return (
          <Pressable
            key={mode}
            accessibilityRole="radio"
            accessibilityState={{ selected: active }}
            accessibilityLabel={label}
            onPress={() => {
              if (!active) onChange(mode);
            }}
            style={[
              styles.segment,
              index > 0 && styles.divider,
              active && styles.segmentActive,
            ]}
          >
            {active ? (
              <Svg width={space(2)} height={space(2)} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M4 12.5l5 5L20 6.5"
                  stroke={colors.onSecondaryContainer}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            ) : null}
            <Text
              style={[
                styles.label,
                { color: active ? colors.onSecondaryContainer : colors.onSurface },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    height: touchTarget,
    borderRadius: shape.full,
    borderWidth: 1,
    borderColor: colors.outline,
    overflow: 'hidden',
  },
  segment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space(1),
    paddingHorizontal: space(2),
  },
  divider: {
    borderLeftWidth: 1,
    borderLeftColor: colors.outline,
  },
  segmentActive: {
    backgroundColor: colors.secondaryContainer,
  },
  label: {
    ...type.labelLarge,
  },
});
