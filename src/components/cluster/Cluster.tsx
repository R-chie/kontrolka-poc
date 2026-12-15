import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { cluster, motion, shape, space } from '../../theme';
import { lights } from '../../data/lights';
import type { EngineMode, LightId } from '../../data/lights';
import Lamp from './Lamp';

type Props = {
  selected: LightId | null;
  engineMode: EngineMode;
  onSelect: (id: LightId) => void;
};

export default function Cluster({ selected, engineMode, onSelect }: Props) {
  const reducedMotion = useReducedMotion();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setChecking(false), motion.bulbCheckMs);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.panel}>
      <View style={styles.curve} pointerEvents="none" />
      <View style={styles.row} accessibilityRole="radiogroup">
        {lights.map((light) => {
          const isSelected = selected === light.id;
          return (
            <Lamp
              key={light.id}
              light={light}
              lit={checking || isSelected}
              selected={isSelected}
              blinking={light.id === 'engine' && isSelected && engineMode === 'blinking'}
              reducedMotion={reducedMotion}
              disabled={checking}
              onPress={() => onSelect(light.id)}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: cluster.panel,
    borderWidth: 2,
    borderColor: cluster.panelEdge,
    borderRadius: shape.extraLarge,
    paddingVertical: space(3),
    paddingHorizontal: space(2),
    overflow: 'hidden',
  },
  curve: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    borderRadius: shape.extraLarge,
    borderTopWidth: space(1),
    borderTopColor: cluster.panelEdge,
    opacity: 0.35,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space(1),
  },
});
