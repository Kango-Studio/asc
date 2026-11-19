import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';
import { colorScheme as nativewindColorScheme } from 'nativewind';

import { DARK_COLORS, LIGHT_COLORS, type ThemeColors } from '@/lib/colors';
import {
  getThemePreference,
  resolveTheme,
  setThemePreference,
  type ResolvedTheme,
  type ThemePreference,
} from '@/services/themeService';

export type { ResolvedTheme };

type ThemeContextValue = {
  /** What the user chose: 'light' | 'dark' | 'system'. Drives the Aparência screen's selected radio. */
  preference: ThemePreference;
  /** What's actually on screen right now — always 'light' or 'dark', even when preference is 'system'. */
  resolvedTheme: ResolvedTheme;
  /** JS-side color mirror for native props (Lucide `color`, tintColor, Switch, StatusBar, ...) — see lib/colors.ts. */
  colors: ThemeColors;
  setPreference: (preference: ThemePreference) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Wraps the whole app (app/_layout.tsx, above the Stack) so every screen —
 * including Login, which mounts outside the authenticated shell — can read
 * `useTheme()`. By the time this provider's first render happens,
 * services/themeService.ts's restoreThemePreference() has already resolved
 * the preference and called nativewind's colorScheme.set() with a concrete
 * light/dark value during boot (see appInitialization.ts), so there's no
 * flash, no re-render-to-correct.
 *
 * `react-native`'s own useColorScheme (NOT nativewind's) is what drives live
 * system-scheme tracking here — it re-renders whenever the OS Appearance
 * changes. Whenever preference is 'system', this effect re-resolves and
 * re-syncs nativewind's colorScheme (always with a concrete 'light'/'dark',
 * never the literal 'system' — see themeService.ts for why that matters).
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useSystemColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>(getThemePreference);

  const resolvedTheme: ResolvedTheme = preference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : preference;

  useEffect(() => {
    nativewindColorScheme.set(resolvedTheme);
  }, [resolvedTheme]);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    nativewindColorScheme.set(resolveTheme(next));
    setThemePreference(next);
  }, []);

  const colors = resolvedTheme === 'dark' ? DARK_COLORS : LIGHT_COLORS;

  const value = useMemo<ThemeContextValue>(
    () => ({ preference, resolvedTheme, colors, setPreference }),
    [preference, resolvedTheme, colors, setPreference]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}
