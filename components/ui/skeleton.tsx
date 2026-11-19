import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo, View, StyleSheet, type DimensionValue, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { useTheme } from '@/lib/theme/ThemeContext';

/**
 * One shimmer clock per screen, shared by every <Skeleton> under it — a
 * single UI-thread animation drives every placeholder's opacity instead of
 * each Skeleton running its own independent timer (see PRODUCT.md
 * "Loading UX": skeletons must be cheap, no per-row JS-driven animation).
 * Reduce Motion collapses this to a static mid-tone value, no animation.
 */
const ShimmerContext = createContext<SharedValue<number> | null>(null);

export function SkeletonShimmerProvider({ children }: { children: ReactNode }) {
  const progress = useSharedValue(0.5);
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (!cancelled) setReduceMotion(enabled);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (reduceMotion === null || reduceMotion) return; // static mid-tone — no loop
    progress.value = withRepeat(
      withTiming(1, { duration: 900, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, [reduceMotion, progress]);

  return <ShimmerContext.Provider value={progress}>{children}</ShimmerContext.Provider>;
}

type SkeletonProps = {
  width?: DimensionValue;
  height?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
  className?: string;
};

/**
 * The one shared loading-placeholder primitive. Compose these into
 * screen/section-specific skeletons (HomeSkeleton, GuideListSkeleton, ...)
 * that mirror the real content's dimensions/spacing — never a generic
 * unrelated block pattern. Not accessible: screen readers skip it entirely,
 * so it's never announced as if it were real content.
 */
export function Skeleton({ width = '100%', height = 16, radius = 8, style, className }: SkeletonProps) {
  const progress = useContext(ShimmerContext);
  // Theme-reactive on purpose: dark mode uses distinctly darker
  // base/highlight tones (never a near-white skeleton on a dark screen) —
  // see lib/colors.ts's skeletonBase/skeletonHighlight per theme.
  const { colors } = useTheme();

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: progress
      ? interpolateColor(progress.value, [0, 1], [colors.skeletonBase, colors.skeletonHighlight])
      : colors.skeletonBase,
  }));

  return (
    <Animated.View
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[styles.base, { width, height, borderRadius: radius }, style, animatedStyle]}
      className={className}
    />
  );
}

/** Wraps a whole skeletonized region with exactly one semantic "loading" announcement for screen readers. */
export function SkeletonRegion({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View accessible accessibilityLabel={label} accessibilityLiveRegion="polite">
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
