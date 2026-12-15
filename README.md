# Kontrolka

Prototyp (PoC) z jednym ekranem dla kierowcy, któremu na desce rozdzielczej zapaliła się kontrolka i który nie wie, czy może jechać dalej. Dotykasz kontrolki, którą widzisz, i dostajesz jedną dużą odpowiedź.

Najważniejsze: **ta sama kontrolka może znaczyć coś innego**. Gdy kontrolka silnika świeci, możesz jechać ostrożnie. Gdy miga, trzeba zwolnić i się zatrzymać.

| Kontrolka | Stan | Odpowiedź | Waga |
|---|---|---|---|
| Ciśnienie oleju (czerwona) | – | STOP | krytyczna |
| Silnik (żółta) | Świeci | Możesz jechać ostrożnie | ostrzeżenie |
| Silnik (żółta) | Miga | Zwolnij i zatrzymaj się | krytyczna |
| Ciśnienie w oponach (żółta) | – | Sprawdź ciśnienie | ostrzeżenie |

## Demo

[Nagranie ekranu z emulatora Androida](docs/demo.mp4)

## Funkcje

- **Deska rozdzielcza.** Ciemny panel z trzema kontrolkami, narysowanymi samodzielnie w SVG na wzór symboli ISO.
  - Przy starcie wszystkie kontrolki zapalają się na około sekundę, jak w prawdziwym aucie po przekręceniu kluczyka, a potem gasną.
  - Dotknięcie kontrolki zapala ją i pokazuje odpowiedź. Ponowne dotknięcie już wybranej kontrolki nic nie robi.
- **Przełącznik Świeci / Miga.** Pojawia się tylko przy kontrolce silnika, bo tylko tam stan zmienia odpowiedź. Przy „Miga” kontrolka na desce naprawdę miga.
- **Szuflada „Co to znaczy?”** Dolny panel, w którym są:
  - ilustracja części
  - losowa ciekawostka, nigdy ta sama dwa razy z rzędu
  - wskaźnik pilności, który dojeżdża do swojej wartości sprężystym ruchem

  Te trzy elementy pojawiają się kolejno, jeden po drugim. Szuflada otwiera się i zamyka sprężyście, a systemowy przycisk Wstecz na Androidzie ją zamyka.
- **Ograniczenie ruchu.** Gdy w systemie włączone jest ograniczenie animacji:
  - kontrolki zapalają się i gasną od razu, bez płynnego przejścia
  - migająca kontrolka silnika świeci stale i ma etykietę „MIGA”
  - wskaźnik od razu pokazuje wartość, bez sprężyny
  - elementy szuflady pojawiają się razem, a sama szuflada przesuwa się krótko i bez sprężyny

## Decyzje

Nie jestem kierowcą, więc ekran musi być zrozumiały dla kogoś, kto nie zna się na samochodach. Z tego wynika większość decyzji:

- **Jedna duża odpowiedź zamiast opisu technicznego.** Najpierw mówimy, co zrobić. Wyjaśnienie jest dopiero w szufladzie, dla chętnych.
- **Nagłówek zawiera warunek.** Pierwsza wersja dla świecącej kontrolki silnika brzmiała „Jedź dalej”. Ktoś bez wiedzy o autach mógł to odczytać jako „wszystko w porządku”, więc zmieniłem ją na „Możesz jechać ostrożnie”. Szczegóły, czyli „umów serwis jak najszybciej”, są w zdaniu pod nagłówkiem.
- **Kolor mówi o wadze.** Czerwony oznacza „zatrzymaj się”, bursztynowy „uważaj”. Te same kolory mają karta z odpowiedzią i wskaźnik pilności.
- **Kontrolki wyglądają jak na prawdziwej desce**, a nie jak przyciski aplikacji, żeby łatwo było rozpoznać symbol, który widzi się w aucie. Z tego samego powodu przy starcie jest test żarówek.
- **Na początku nic nie jest wybrane.** Ekran pyta „Którą kontrolkę widzisz?”, a przycisk „Co to znaczy?” jest nieaktywny, dopóki nie wybierzesz kontrolki.
- **Przełącznik Świeci / Miga tylko tam, gdzie ma znaczenie.** Miejsce na niego jest zarezerwowane, więc odpowiedź nie przeskakuje, gdy się pojawia.
- **Wskaźnik pilności** pokazuje, jak poważna jest sytuacja, bez żargonu.
- **Technicznie:**
  - Bez Expo Router, bo jest tylko jeden ekran.
  - Bez biblioteki UI. Wygląd to Material 3 w ciemnym motywie, z własnymi tokenami w `src/theme.ts`.
  - Wszystkie teksty kontrolek są w `src/data/lights.json`.

## Haptyka

Zasada: najwyżej jedna wibracja na jedno dotknięcie.

| Gdzie | Co się dzieje |
|---|---|
| Dotknięcie kontrolki | Krótkie „tyknięcie”. Jeśli odpowiedź jest krytyczna (olej, migający silnik), zamiast tego wibracja ostrzegawcza. |
| Przełącznik Świeci / Miga | Ta sama zasada: „Miga” daje ostrzeżenie, „Świeci” tyknięcie. |
| Ponowne dotknięcie wybranej kontrolki | Nic. |
| Przycisk „Co to znaczy?” | Sam przycisk nie wibruje. Wibrację daje szuflada. |
| Szuflada się otwiera | Lekki impuls w chwili, gdy zaczyna się przesuwać, a nie gdy dojedzie na miejsce. |
| Szuflada się zamyka | Miękki impuls na początku ruchu: po przesunięciu w dół, dotknięciu tła lub przycisku Wstecz. |

## Praca z AI

Projekt powstał z pomocą [Claude Code](https://claude.com/claude-code).

1. **Plan i dyskusja.** Zanim powstał kod, Claude przygotował plan ekranu. Omówiliśmy go w kilku rundach.
   - **Moje poprawki do planu:** bez Expo Router, nagłówek z warunkiem zamiast „Jedź dalej”, treści w JSON-ie, kontrolki jak na prawdziwej desce, jedna wibracja na dotknięcie, ograniczenie ruchu.
   - **Pytania Claude'a, na które odpowiedziałem:** dokładne brzmienie nagłówka, wygląd kontrolek przed wyborem i po nim (stąd test żarówek), zachowanie migającej kontrolki przy ograniczeniu ruchu.
   - **Kolejne poprawki:** wibracja na początku ruchu szuflady, ostrzeżenie dla krytycznych odpowiedzi, sprężyna w szufladzie, kolejne pojawianie się jej elementów, zamykanie przyciskiem Wstecz.
2. **Fundament.** Główny agent przygotował wspólną bazę:
   - motyw: kolory Material 3 wygenerowane raz skryptem, zakresy typografii, siatka 8dp
   - treści w `lights.json`
   - logikę odpowiedzi
   - pomocnicze funkcje haptyki i losowania ciekawostek
3. **Subagenci.** Dwa subagenty (model Sonnet) pracowały równolegle, każdy w osobnym git worktree:
   - jeden zbudował deskę rozdzielczą z kontrolkami i przełącznik
   - drugi zbudował szufladę z ilustracją, ciekawostką i wskaźnikiem

   Każdy otworzył PR do gałęzi integracyjnej. Główny agent przejrzał oba PR-y, scalił je i połączył całość w `App.tsx`.
4. **Weryfikacja.** Claude sprawdził aplikację na emulatorze Androida:
   - zrzuty ekranu każdego stanu
   - log wibracji systemu, który potwierdził jedną wibrację na dotknięcie
   - przycisk Wstecz
   - brak powtórzeń ciekawostek

   Ja przetestowałem aplikację na telefonie. Haptyka działała dobrze. Zgłosiłem jedną poprawkę: ponowne dotknięcie wybranej kontrolki ma nic nie robić.
5. **Przegląd.** Każda zmiana trafiała do `main` przez PR, który przeglądałem i scalałem ja.

## Stos

- Expo SDK 58 (React Native 0.88, React 19.3), TypeScript (strict)
- react-native-reanimated 4 + react-native-worklets
- react-native-gesture-handler 3
- @gorhom/bottom-sheet 5
- react-native-svg
- expo-haptics
- react-native-safe-area-context

## Uruchomienie

```bash
npm install
npx expo start          # potem „a” dla Androida albo „i” dla iOS
```

Wszystkie moduły natywne są dostępne w Expo Go, więc nie trzeba budować wersji deweloperskiej. Nowe zależności dodawaj przez `npx expo install <pakiet>`.

Sprawdzenia:

```bash
npx tsc --noEmit
npx expo-doctor
```

## Ograniczenia

- To prototyp: jeden ekran, trzy kontrolki, bez nawigacji i bez zapisywania danych.
- Testowany na emulatorze Androida (Expo Go) i na fizycznym telefonie.
- @gorhom/bottom-sheet korzysta z przestarzałego API `Gesture` z Gesture Handler 3. W trybie deweloperskim wywołuje też ostrzeżenie Reanimated 4 „Dependencies should only be used on the web”, które jest niegroźne.
- Ciekawostki mają charakter ogólny i nie zastępują porady mechanika.
