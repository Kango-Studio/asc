import { Appearance } from 'react-native';
import { colorScheme } from 'nativewind';

import { STORAGE_KEYS } from '@/store/persistence/keys';
import { getItem, setItem } from '@/store/persistence/storage';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

const VALID_PREFERENCES: readonly ThemePreference[] = ['light', 'dark', 'system'];

/**
 * Appearance preference — deliberately a DEVICE/APP-level setting, not part
 * of the user session (see PRODUCT.md "Dark Mode" / item 28): its own
 * storage key, untouched by sessionService.signOut(), so logging out never
 * resets a user's chosen appearance.
 *
 * IMPORTANT: nativewind's own `colorScheme.set(...)` must never be called
 * with the literal 'system' — its web/class-mode implementation only adds
 * the `.dark` DOM class (which drives every CSS-variable-backed token and
 * `dark:` utility) when given an explicit 'dark', and REMOVES it for
 * 'system' regardless of the actual OS scheme. So `resolveTheme` below
 * always converts our 3-way preference to a concrete 'light' | 'dark'
 * before it ever reaches nativewind — see lib/theme/ThemeContext.tsx, which
 * keeps this in sync as the OS scheme changes while preference is 'system'.
 */
let themePreference: ThemePreference = 'system';

function isValidPreference(value: unknown): value is ThemePreference {
  return typeof value === 'string' && (VALID_PREFERENCES as readonly string[]).includes(value);
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference === 'system') {
    return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
  }
  return preference;
}

/**
 * Boot-time restore — called from appInitialization.ts, in parallel with
 * session restoration, before the splash is ever allowed to hide. Resolving
 * colorScheme.set() here (synchronous, outside React) means the very first
 * component render already has the correct theme active: no
 * light-flash-then-dark (or the inverse) is possible.
 */
export async function restoreThemePreference(): Promise<ThemePreference> {
  const persisted = await getItem<string>(STORAGE_KEYS.themePreference);
  themePreference = isValidPreference(persisted) ? persisted : 'system';
  colorScheme.set(resolveTheme(themePreference));
  return themePreference;
}

export function getThemePreference(): ThemePreference {
  return themePreference;
}

export async function setThemePreference(preference: ThemePreference): Promise<void> {
  themePreference = preference;
  colorScheme.set(resolveTheme(preference));
  await setItem(STORAGE_KEYS.themePreference, preference);
}
