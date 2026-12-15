import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetSpringConfigs,
  useBottomSheetTimingConfigs,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { BackHandler, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getLight, type Answer, type LightId } from '../../data/lights';
import { sheetCloseFeedback, sheetOpenFeedback } from '../../lib/haptics';
import { pickFact } from '../../lib/pickFact';
import { colors, motion, shape, space, stateOpacity, type } from '../../theme';
import PartIllustration from './PartIllustration';
import UrgencyGauge from './UrgencyGauge';

export type InfoSheetHandle = { present: () => void; dismiss: () => void };

type Props = { lightId: LightId | null; answer: Answer | null };

const InfoSheet = forwardRef<InfoSheetHandle, Props>(function InfoSheet({ lightId, answer }, ref) {
  const modalRef = useRef<BottomSheetModal>(null);
  const lastFactRef = useRef<string | null>(null);
  const lastHapticRef = useRef<'open' | 'close' | null>(null);
  const [fact, setFact] = useState<string | null>(null);
  const [presented, setPresented] = useState(false);
  const [openCount, setOpenCount] = useState(0);
  const reduced = useReducedMotion();
  const insets = useSafeAreaInsets();

  const spring = useBottomSheetSpringConfigs(motion.sheetSpring);
  const timing = useBottomSheetTimingConfigs(motion.sheetReduced);

  useImperativeHandle(
    ref,
    () => ({
      present: () => {
        if (!lightId) return;
        const next = pickFact(getLight(lightId).facts, lastFactRef.current);
        lastFactRef.current = next;
        setFact(next);
        setOpenCount((n) => n + 1);
        setPresented(true);
        modalRef.current?.present();
      },
      dismiss: () => modalRef.current?.dismiss(),
    }),
    [lightId],
  );

  useEffect(() => {
    if (!presented) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      modalRef.current?.dismiss();
      return true;
    });
    return () => subscription.remove();
  }, [presented]);

  const handleAnimate = useCallback((fromIndex: number, toIndex: number) => {
    if (fromIndex === -1 && toIndex >= 0) {
      if (lastHapticRef.current !== 'open') {
        lastHapticRef.current = 'open';
        sheetOpenFeedback();
      }
    } else if (toIndex === -1 && fromIndex >= 0) {
      if (lastHapticRef.current !== 'close') {
        lastHapticRef.current = 'close';
        sheetCloseFeedback();
      }
    }
  }, []);

  const handleDismiss = useCallback(() => {
    setPresented(false);
    lastHapticRef.current = null;
  }, []);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
        style={[props.style, styles.scrim]}
        opacity={stateOpacity.scrim}
      />
    ),
    [],
  );

  const light = lightId ? getLight(lightId) : null;
  const entering = (delay: number) => (reduced ? undefined : FadeInDown.delay(delay).springify());

  return (
    <BottomSheetModal
      ref={modalRef}
      enableDynamicSizing
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.indicator}
      bottomInset={insets.bottom}
      animationConfigs={reduced ? timing : spring}
      onAnimate={handleAnimate}
      onDismiss={handleDismiss}
    >
      <BottomSheetView>
        {light && answer ? (
          <View key={openCount} style={styles.content}>
            <Text style={styles.title}>{light.name}</Text>
            <Animated.View entering={entering(0)} style={styles.center}>
              <PartIllustration lightId={light.id} />
            </Animated.View>
            <Animated.View entering={entering(motion.staggerMs)} style={styles.fact}>
              <Text style={styles.factLabel}>Ciekawostka</Text>
              <Text style={styles.factText}>{fact}</Text>
            </Animated.View>
            <Animated.View entering={entering(2 * motion.staggerMs)} style={styles.center}>
              <UrgencyGauge value={answer.urgency} tone={answer.tone} delayMs={2 * motion.staggerMs} />
            </Animated.View>
          </View>
        ) : null}
      </BottomSheetView>
    </BottomSheetModal>
  );
});

export default InfoSheet;

const styles = StyleSheet.create({
  background: {
    backgroundColor: colors.surfaceContainerLow,
    borderTopLeftRadius: shape.extraLarge,
    borderTopRightRadius: shape.extraLarge,
  },
  scrim: { backgroundColor: colors.scrim },
  indicator: { backgroundColor: colors.onSurfaceVariant },
  content: {
    paddingHorizontal: space(3),
    paddingTop: space(1),
    paddingBottom: space(3),
    gap: space(3),
  },
  title: { ...type.titleLarge, color: colors.onSurface },
  center: { alignItems: 'center' },
  fact: { gap: space(1) },
  factLabel: { ...type.titleMedium, color: colors.onSurface },
  factText: { ...type.bodyLarge, color: colors.onSurfaceVariant },
});
