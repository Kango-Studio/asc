/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // Theme architecture: every color below resolves through a CSS variable
  // (see global.css's `:root` / `.dark:root` blocks) so `dark:` never needs
  // to be sprinkled through component className strings — nativewind's
  // colorScheme (driven by services/themeService.ts) flips which block is
  // active and every existing semantic className follows automatically.
  darkMode: 'class',
  theme: {
    extend: {
      // ASC Mobile design tokens — source of truth: DESIGN.md, the official
      // ASC brand manual, and global.css's CSS variables (light/dark
      // values live there, not here). brand.DEFAULT/secondary are the two
      // manual-mandated greens (Pantone 7481 C / 2242 C) — DEFAULT is the
      // primary, highest-recognition green (splash, primary actions,
      // institutional elements); secondary is a deliberately sparing
      // complementary accent, never a substitute for functional
      // success/warning/danger/information colors. Brand values are
      // identical in light and dark — see global.css.
      colors: {
        brand: {
          DEFAULT: 'rgb(var(--color-brand) / <alpha-value>)',
          secondary: 'rgb(var(--color-brand-secondary) / <alpha-value>)',
          deep: 'rgb(var(--color-brand-deep) / <alpha-value>)',
          soft: 'rgb(var(--color-brand-soft) / <alpha-value>)',
          foreground: 'rgb(var(--color-brand-foreground) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--color-ink) / <alpha-value>)',
          secondary: 'rgb(var(--color-ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
          faint: 'rgb(var(--color-ink-faint) / <alpha-value>)',
          inverse: 'rgb(var(--color-ink-inverse) / <alpha-value>)',
        },
        surface: {
          DEFAULT: 'rgb(var(--color-surface) / <alpha-value>)',
          sunken: 'rgb(var(--color-surface-sunken) / <alpha-value>)',
          secondary: 'rgb(var(--color-surface-secondary) / <alpha-value>)',
          elevated: 'rgb(var(--color-surface-elevated) / <alpha-value>)',
          inverse: 'rgb(var(--color-surface-inverse) / <alpha-value>)',
        },
        border: {
          DEFAULT: 'rgb(var(--color-border) / <alpha-value>)',
          strong: 'rgb(var(--color-border-strong) / <alpha-value>)',
        },
        danger: {
          DEFAULT: 'rgb(var(--color-danger) / <alpha-value>)',
          soft: 'rgb(var(--color-danger-soft) / <alpha-value>)',
        },
        warning: {
          DEFAULT: 'rgb(var(--color-warning) / <alpha-value>)',
          soft: 'rgb(var(--color-warning-soft) / <alpha-value>)',
        },
        success: {
          DEFAULT: 'rgb(var(--color-success) / <alpha-value>)',
          soft: 'rgb(var(--color-success-soft) / <alpha-value>)',
        },
        information: {
          DEFAULT: 'rgb(var(--color-information) / <alpha-value>)',
          soft: 'rgb(var(--color-information-soft) / <alpha-value>)',
        },
        skeleton: {
          base: 'rgb(var(--color-skeleton-base) / <alpha-value>)',
          highlight: 'rgb(var(--color-skeleton-highlight) / <alpha-value>)',
        },
        overlay: 'rgb(var(--color-overlay) / <alpha-value>)',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
      },
    },
  },
  plugins: [],
};
