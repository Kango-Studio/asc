/**
 * JS-side mirror of tailwind.config.js / global.css's color tokens — the
 * single source for places that can't consume a Tailwind className (Lucide
 * `color` props, ActivityIndicator/RefreshControl `tintColor`, Switch
 * track/thumb colors, StatusBar, TextInput `placeholderTextColor`, etc.).
 * Keep these values in lockstep with global.css's `:root` / `.dark:root`
 * blocks — nothing here should ever diverge from those.
 *
 * `LIGHT_COLORS` and `DARK_COLORS` share one shape; `useThemeColors()` (see
 * contexts/ThemeContext.tsx) picks whichever matches the app's resolved
 * theme so components read `colors.inkMuted` instead of branching on
 * `isDark`. `COLORS` (== `LIGHT_COLORS`) stays exported standalone for the
 * handful of genuinely theme-invariant cases — the brand-green splash
 * background/logo chief among them: the ASC brand green never changes
 * between themes, so that one specific usage has no reason to route through
 * the hook at all.
 *
 * Brand values are sourced from the official ASC brand manual:
 *   primary   Pantone 7481 C  #00B74F
 *   secondary Pantone 2242 C  #00A376
 */
export const LIGHT_COLORS = {
  brandPrimary: '#00B74F',
  brandSecondary: '#00A376',
  brandDeep: '#00893B',
  brandSoft: '#E3F7EA',
  brandForeground: '#FFFFFF',

  ink: '#111827',
  inkSecondary: '#374151',
  inkMuted: '#6B7280',
  inkFaint: '#9CA3AF',
  inkInverse: '#F9FAFB',

  surface: '#FFFFFF',
  surfaceSunken: '#F7F8F7',
  surfaceSecondary: '#F3F4F6',
  surfaceElevated: '#FFFFFF',
  surfaceInverse: '#0F1115',

  border: '#E5E7EB',
  borderStrong: '#D1D5DB',

  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  warning: '#D97706',
  warningSoft: '#FFFBEB',
  success: '#059669',
  successSoft: '#ECFDF5',
  information: '#2563EB',
  informationSoft: '#EFF6FF',

  skeletonBase: '#F3F4F6',
  skeletonHighlight: '#FAFAFA',

  overlay: '#0F1115',
} as const;

// Sophisticated dark surfaces (charcoal, not pure black), off-white text
// (not pure white), brand green held identical to light — see
// PRODUCT.md "Dark Mode" and global.css's `.dark:root` block, which this
// mirrors exactly. Status DEFAULTs are brightened versions of their light
// counterparts (kept — not re-hued) for adequate contrast on dark surfaces;
// their "soft" surfaces are dark-tinted instead of near-white.
export const DARK_COLORS = {
  brandPrimary: '#00B74F',
  brandSecondary: '#00A376',
  brandDeep: '#00893B',
  brandSoft: '#0F2A1C',
  brandForeground: '#FFFFFF',

  ink: '#F2F3F5',
  inkSecondary: '#C4C8CF',
  inkMuted: '#8B909B',
  inkFaint: '#6B7078',
  inkInverse: '#111827',

  surface: '#15171B',
  surfaceSunken: '#0B0D10',
  surfaceSecondary: '#1C1F24',
  surfaceElevated: '#24272D',
  surfaceInverse: '#0F1115',

  border: '#2E323A',
  borderStrong: '#3C414B',

  danger: '#F87171',
  dangerSoft: '#3B1414',
  warning: '#FBBF24',
  warningSoft: '#3A2A0D',
  success: '#34D399',
  successSoft: '#123023',
  information: '#60A5FA',
  informationSoft: '#10233F',

  skeletonBase: '#1C1F24',
  skeletonHighlight: '#2A2E35',

  overlay: '#000000',
} as const;

export type ThemeColors = { [K in keyof typeof LIGHT_COLORS]: string };

/** Theme-invariant export — see file header for when this (vs. the hook) is the right choice. */
export const COLORS = LIGHT_COLORS;
