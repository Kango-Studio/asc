import { restoreOnboardingSeen } from './onboardingService';
import { restoreSession } from './sessionService';
import { restoreThemePreference } from './themeService';

export type AppInitResult = { hasSession: boolean; hasSeenOnboarding: boolean };

/**
 * Boot-time initialization — everything the app needs to know before it can
 * decide which screen to show first (see app/_layout.tsx and
 * hooks/useAppInitialization.ts, which hold the splash screen open for the
 * full duration of this call).
 *
 * Keep this list to genuinely essential work only:
 *   - fonts (none custom yet — see loadFonts below)
 *   - session restoration
 *   - selected/authorized company restoration + validation
 * Guides, documents, notifications, and any dashboard data are NOT
 * essential to *which screen* opens — they load after boot through their
 * own screen-level queries with their own loading/error/skeleton states.
 * Holding the splash for them would trade a real screen for a longer splash
 * with nothing to show for it.
 *
 * Theme resolution belongs here too (see restoreThemePreference): it must
 * finish — and apply, via nativewind's colorScheme.set() — before the
 * splash is allowed to hide, exactly like session restoration, or the app
 * would flash one theme then repaint into the other the instant the real
 * screen mounts.
 *
 * A failure here is a critical error: we don't know what state to trust, so
 * the caller must fall back to a safe, known-good state (Login) instead of
 * holding the splash screen forever — see the catch block below and how
 * app/_layout.tsx treats { hasSession: false }.
 */
export async function initializeApp(): Promise<AppInitResult> {
  try {
    await loadFonts();
    const [{ hasSession }, hasSeenOnboarding] = await Promise.all([
      restoreSession(),
      restoreOnboardingSeen(),
      restoreThemePreference(),
    ]);
    return { hasSession, hasSeenOnboarding };
  } catch {
    // Unknown state: land on Login without the carousel, the safe known-good screen.
    return { hasSession: false, hasSeenOnboarding: true };
  }
}

/**
 * The brand manual specifies Mark Pro as ASC's official typeface, but no
 * licensed Mark Pro font files exist in this project (checked assets/ and
 * the repo) — see lib/typography.ts for the full seam this leaves ready.
 * Until those files are supplied, this is a no-op and the app renders with
 * the platform system font, same as today.
 *
 * This function exists so that once Mark Pro is available, loading it
 * (via expo-font's `Font.loadAsync`) slots in here and the splash-hold
 * ordering doesn't need to change: fonts must finish loading before
 * hideAsync() is ever called, exactly like session restoration does.
 */
async function loadFonts(): Promise<void> {
  return Promise.resolve();
}
