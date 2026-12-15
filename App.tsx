import { useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import AnswerCard from './src/components/AnswerCard';
import FilledButton from './src/components/FilledButton';
import Cluster from './src/components/cluster/Cluster';
import EngineModeToggle from './src/components/cluster/EngineModeToggle';
import InfoSheet, { type InfoSheetHandle } from './src/components/sheet/InfoSheet';
import { getLight, resolveAnswer, type EngineMode, type LightId } from './src/data/lights';
import { tapFeedback } from './src/lib/haptics';
import { colors, space, touchTarget, type } from './src/theme';

function Home() {
  const [selected, setSelected] = useState<LightId | null>(null);
  const [engineMode, setEngineMode] = useState<EngineMode>('steady');
  const sheetRef = useRef<InfoSheetHandle>(null);

  const answer = selected ? resolveAnswer(selected, engineMode) : null;
  const showModes = selected ? getLight(selected).hasModes : false;

  const handleSelect = (id: LightId) => {
    if (id === selected) return;
    setSelected(id);
    tapFeedback(resolveAnswer(id, engineMode).tone);
  };

  const handleModeChange = (mode: EngineMode) => {
    setEngineMode(mode);
    if (selected) tapFeedback(resolveAnswer(selected, mode).tone);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom', 'left', 'right']}>
      <Text style={styles.title} accessibilityRole="header">
        Kontrolka
      </Text>
      <Cluster selected={selected} engineMode={engineMode} onSelect={handleSelect} />
      <View style={styles.modeSlot}>
        {showModes ? <EngineModeToggle value={engineMode} onChange={handleModeChange} /> : null}
      </View>
      <View style={styles.answer}>
        <AnswerCard answer={answer} />
      </View>
      <FilledButton
        label="Co to znaczy?"
        disabled={!selected}
        onPress={() => sheetRef.current?.present()}
      />
      <InfoSheet ref={sheetRef} lightId={selected} answer={answer} />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <BottomSheetModalProvider>
          <Home />
          <StatusBar style="light" />
        </BottomSheetModalProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
    paddingHorizontal: space(2),
    paddingBottom: space(2),
    gap: space(2),
  },
  title: { ...type.titleLarge, color: colors.onSurface, paddingTop: space(1) },
  modeSlot: { height: touchTarget, justifyContent: 'center' },
  answer: { flex: 1 },
});
