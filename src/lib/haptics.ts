import * as Haptics from 'expo-haptics';
import type { Tone } from '../data/lights';

export const tapFeedback = (tone: Tone) =>
  tone === 'critical'
    ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)
    : Haptics.selectionAsync();

export const sheetOpenFeedback = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

export const sheetCloseFeedback = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft);
