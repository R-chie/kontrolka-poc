# Kontrolka

A one-screen proof of concept for drivers who see a warning light on the dashboard and don't know whether to keep driving. Tap the light you see and get one big answer. The UI is in Polish.

The key idea: **the same light can mean different things**. A steady engine light means "you can drive carefully", a flashing one means "slow down and stop".

| Light | State | Answer | Tone |
|---|---|---|---|
| Oil pressure (red) | – | STOP | critical |
| Engine (yellow) | Świeci (steady) | Możesz jechać ostrożnie | caution |
| Engine (yellow) | Miga (flashing) | Zwolnij i zatrzymaj się | critical |
| Tyre pressure (yellow) | – | Sprawdź ciśnienie | caution |

## Demo

[Screen recording from the Android emulator](docs/demo.mp4)

## Features

- **Dashboard cluster.** A dark instrument panel with three hand-drawn ISO-style SVG symbols.
  - At launch all lamps light up for about a second, like a real car's bulb check, then dim.
  - Tapping a lamp lights it and shows the answer. Tapping the already selected lamp does nothing.
- **Steady/flashing toggle.** A segmented button that only appears for the engine light. When "Miga" is selected the lamp blinks.
- **"Co to znaczy?" drawer.** A bottom sheet with:
  - an illustration of the part
  - a random fact, never the same one twice in a row
  - an urgency gauge that springs to its value

  The three blocks enter staggered. The sheet opens and closes with a spring, and the Android Back button closes it.
- **Haptics.**
  - Each tap gives exactly one haptic: a warning for critical answers, a selection tick otherwise.
  - The drawer gives one haptic when it starts opening and one when it starts closing.
- **Reduce Motion.** When it's on:
  - The lamps switch on and off instantly, with no fade.
  - The flashing engine lamp stays lit and shows a "MIGA" tag instead of blinking.
  - The gauge shows its value without a spring.
  - The drawer content appears without a stagger, and the sheet uses a short timing animation instead of a spring.

## Stack

- Expo SDK 58 (React Native 0.88, React 19.3), TypeScript (strict)
- react-native-reanimated 4 + react-native-worklets
- react-native-gesture-handler 3
- @gorhom/bottom-sheet 5
- react-native-svg
- expo-haptics
- react-native-safe-area-context

No UI component library. Styling follows Material 3 dark, with tokens defined in `src/theme.ts`.

## Getting started

```bash
npm install
npx expo start          # then press "a" for Android or "i" for iOS
```

Every native module used is bundled in Expo Go, so no development build is needed.

Add dependencies with `npx expo install <package>` so versions stay compatible with the SDK.

### Checks

```bash
npx tsc --noEmit
npx expo-doctor
```

## Project structure

```
App.tsx                         Home screen and providers (gesture root, safe area, bottom-sheet modal)
index.ts                        Entry point
src/
  theme.ts                      Design tokens
  data/
    lights.json                 All content: lights, answers per state, facts
    lights.ts                   Types, getLight, resolveAnswer
  lib/
    haptics.ts                  tapFeedback(tone), sheetOpenFeedback, sheetCloseFeedback
    pickFact.ts                 Random fact that never repeats the previous one
  components/
    AnswerCard.tsx              Big answer, coloured by tone
    FilledButton.tsx            M3 filled button
    cluster/
      Cluster.tsx               Panel, bulb check, selection
      Lamp.tsx                  Single lamp: glow, blink, MIGA tag
      EngineModeToggle.tsx      Świeci | Miga segmented button
      icons/                    Oil, engine, tyre SVG symbols
    sheet/
      InfoSheet.tsx             Bottom sheet: spring, haptics, back button, staggered content
      PartIllustration.tsx      Part SVG
      UrgencyGauge.tsx          Animated semicircle gauge
```

## Content

All user-facing copy for the lights lives in `src/data/lights.json`.

- Each light has an `answers.steady` entry. Lights with `"hasModes": true` also have `answers.blinking`.
- Each answer has a `headline`, a `detail`, a `tone` (`critical` or `caution`) and an `urgency` (0 to 1).
- The `tone` sets the card colour, the gauge colour and the tap haptic.
- The headline must carry the condition, so it can't be read as "all clear".

## Design tokens

`src/theme.ts` holds only what the app uses:

- **Colors:** the Material 3 dark roles that are actually used. They were generated once from seed `#2E6B8A` with `@material/material-color-utilities`, which is not a project dependency.
- **`caution`:** a custom color group for amber answers.
- **`cluster`:** dashboard and lamp colors, kept separate from the UI roles.
- **`type`:** the M3 type styles in use.
- **`space(n)`:** the 8dp grid.
- **`shape`:** M3 corner radii.
- **`touchTarget`:** 48dp.
- **`stateOpacity` and `withAlpha`:** pressed, disabled and scrim states.
- **`motion`:** spring and timing values for the sheet, gauge, stagger, bulb check, lamp fade and blink.

Add a token only when a component needs it.

## Known limitations

- Proof of concept: one screen, three lights, no navigation, no persistence.
- Tested on an Android emulator (Expo Go) and on a physical phone.
- @gorhom/bottom-sheet still uses the deprecated `Gesture` builder API from Gesture Handler 3. It also triggers Reanimated 4's dev warning "Dependencies should only be used on the web", which is harmless.
- The facts are for general information only. They are not mechanical advice.
