import { StyleSheet, Text, View } from 'react-native';
import type { Answer } from '../data/lights';
import { colors, shape, space, type } from '../theme';

type Props = { answer: Answer | null };

const palette = {
  critical: { container: colors.errorContainer, content: colors.onErrorContainer },
  caution: { container: colors.cautionContainer, content: colors.onCautionContainer },
  idle: { container: colors.surfaceContainerLow, content: colors.onSurface },
} as const;

export default function AnswerCard({ answer }: Props) {
  const tone = palette[answer?.tone ?? 'idle'];
  const headline = answer?.headline ?? 'Którą kontrolkę widzisz?';
  const detail = answer?.detail ?? 'Dotknij kontrolkę na desce rozdzielczej powyżej.';

  return (
    <View
      style={[styles.card, { backgroundColor: tone.container }]}
      accessibilityLiveRegion="polite"
      accessible
      accessibilityLabel={`${headline}. ${detail}`}
    >
      <Text style={[styles.headline, { color: tone.content }]}>{headline}</Text>
      <Text style={[styles.detail, { color: tone.content }]}>{detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: shape.large,
    padding: space(3),
    gap: space(1),
    minHeight: space(20),
    justifyContent: 'center',
  },
  headline: { ...type.displaySmall },
  detail: { ...type.bodyLarge },
});
