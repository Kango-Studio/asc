/**
 * Official ASC typography seam.
 *
 * The brand manual specifies Mark Pro as the official typeface. This
 * project's assets/ directory and repository were checked and contain no
 * licensed Mark Pro font files (.ttf/.otf) — only brand imagery (logo
 * variants). Faking Mark Pro with a similar-looking substitute would
 * violate the brand manual's own integrity rules, so every value below
 * intentionally falls back to `undefined`, which makes React Native use
 * the platform system font (San Francisco on iOS, Roboto on Android) —
 * exactly what the app already renders today. No visual change happens
 * until real files are supplied.
 *
 * Once Mark Pro's .ttf/.otf files are provided and confirmed licensed for
 * this project:
 *   1. Add them under assets/fonts/
 *   2. Load them in services/appInitialization.ts's loadFonts() via
 *      expo-font's Font.loadAsync — the splash screen already stays up
 *      until that resolves (see that file and app/_layout.tsx)
 *   3. Replace the `undefined` values below with the loaded family names
 * components/ui/heading.tsx and components/ui/text.tsx already read from
 * this file, so no other component needs to change.
 *
 * The Regular/Medium/Bold weight set below is this project's working
 * assumption for what a typical Mark Pro license would ship (matching the
 * three weights the app's existing type scale actually uses) — it is
 * NOT a confirmed list. Adjust it once the real files/license are in hand.
 */
export const FONT_FAMILY = {
  regular: undefined as string | undefined, // TODO: 'MarkPro-Regular'
  medium: undefined as string | undefined, // TODO: 'MarkPro-Medium'
  bold: undefined as string | undefined, // TODO: 'MarkPro-Bold'
} as const;
