import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, shape, space, stateOpacity, type, withAlpha } from '../theme';

type Props = { label: string; onPress: () => void; disabled?: boolean };

export default function FilledButton({ label, onPress, disabled = false }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: disabled
            ? withAlpha(colors.onSurface, stateOpacity.disabledContainer)
            : colors.primary,
        },
        pressed && !disabled && { opacity: 1 - stateOpacity.pressed },
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: disabled
              ? withAlpha(colors.onSurface, stateOpacity.disabledContent)
              : colors.onPrimary,
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: space(7),
    borderRadius: shape.full,
    paddingHorizontal: space(3),
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { ...type.titleMedium },
});
