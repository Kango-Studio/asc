/**
 * The real, measured height of Home's green header (components/home/HomeHeader.tsx),
 * reported via that component's own onLayout.
 *
 * AnimatedSplashTransition's reveal animation must end exactly flush with
 * the real header — hand-computing that height from Tailwind classes
 * (safe-area inset + padding + line-heights) would be precisely the kind of
 * fragile, duplicated magic number this avoids, and it would silently drift
 * out of sync the next time HomeHeader's own padding changes. This is the
 * single source of truth instead.
 *
 * The fallback below only matters for the theoretical case where the reveal
 * needs this value before Home's first layout pass has committed. In
 * practice Home is mounted behind the splash overlay from the moment the
 * app is "ready" (see app/_layout.tsx), so HomeHeader has already measured
 * itself well before the reveal animation (~280ms in) ever reads this.
 */
let measuredHeight: number | null = null;

const FALLBACK_HOME_HEADER_HEIGHT = 160;

export function reportHomeHeaderHeight(height: number): void {
  measuredHeight = height;
}

export function getHomeHeaderHeight(): number {
  return measuredHeight ?? FALLBACK_HOME_HEADER_HEIGHT;
}
