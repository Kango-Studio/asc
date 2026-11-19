import { useEffect, useState } from 'react';
import { AccessibilityInfo, StyleSheet, useWindowDimensions } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { COLORS } from '@/lib/colors';
import { getHomeHeaderHeight } from '@/lib/homeHeaderMetrics';

// Must match app.json's expo-splash-screen plugin config exactly — this
// component IS the native splash continuing, not a new screen, so any drift
// here would show up as a flash the instant the native splash hands off.
// The logo is the official ASC brand-manual asset (full mark + wordmark,
// white-on-brand-green variant) — never recolor, rotate, distort, or crop
// it; resizeMode is always "contain" and its box preserves the asset's own
// 1024×885 aspect ratio exactly, so it can never be stretched.
const NATIVE_SPLASH_BACKGROUND = COLORS.brandPrimary;
const NATIVE_SPLASH_LOGO_WIDTH = 200;
const NATIVE_SPLASH_LOGO_HEIGHT = Math.round((NATIVE_SPLASH_LOGO_WIDTH * 885) / 1024);
// require(), not import — this project has no PNG module type declarations
// (see app/login.tsx for the same established pattern).
const SPLASH_LOGO_ASSET = require('@/assets/logo-padrao-branco.png');

const LOGO_IN_MS = 300;
const LOGO_OUT_MS = 250;
const REVEAL_DELAY_MS = 280; // slight overlap with the tail of the logo entrance
const REVEAL_MS = 480;
const REDUCED_MOTION_MS = 200;

const EASE_OUT = Easing.out(Easing.cubic);

type Props = {
  /** Which screen is already mounted behind this overlay. Only 'home' gets the reveal-into-header treatment. */
  destination: 'home' | 'login';
  /** Called once the transition has fully finished — the parent should unmount this component then. */
  onComplete: () => void;
};

/**
 * The React continuation of the native splash screen (see app.json's
 * expo-splash-screen config and app/_layout.tsx, which renders this on top
 * of the already-mounted, already-ready app). Never a route — this is an
 * overlay, not a screen, and it plays exactly once per real cold start.
 *
 * Sequence: logo gains presence (subtle) → logo recedes while the green
 * panel either slides up to reveal Home flush with its real header
 * (destination="home") or simply fades to reveal Login (destination="login",
 * which has no green header to land in). See PRODUCT.md "App startup" for
 * the full flow this belongs to.
 */
export function AnimatedSplashTransition({ destination, onComplete }: Props) {
  const { height: windowHeight } = useWindowDimensions();

  const logoOpacity = useSharedValue(0.9);
  const logoScale = useSharedValue(0.96);
  const logoTranslateY = useSharedValue(4);
  const overlayOpacity = useSharedValue(1);
  const overlayTranslateY = useSharedValue(0);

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
    // Wait until we know the motion preference before animating anything —
    // this branch itself never paints (state update, not a frame), so it
    // can't produce a visible flash; it just delays which animation starts.
    if (reduceMotion === null) return;

    // The overlay's first frame already matches the native splash exactly
    // (same background, same centered logo, same size) — safe to hand off
    // from native to React now, before any animation runs.
    SplashScreen.hideAsync().catch(() => {});

    if (reduceMotion) {
      logoOpacity.value = 1;
      logoScale.value = 1;
      logoTranslateY.value = 0;
      overlayOpacity.value = withTiming(0, { duration: REDUCED_MOTION_MS, easing: EASE_OUT }, (finished) => {
        if (finished) scheduleOnRN(onComplete);
      });
      return;
    }

    logoOpacity.value = withTiming(1, { duration: LOGO_IN_MS, easing: EASE_OUT });
    logoScale.value = withTiming(1, { duration: LOGO_IN_MS, easing: EASE_OUT });
    logoTranslateY.value = withTiming(0, { duration: LOGO_IN_MS, easing: EASE_OUT });

    // Logo recedes — fully gone well before the reveal finishes, per the
    // "disappears before or during the green panel's movement" requirement.
    logoOpacity.value = withDelay(REVEAL_DELAY_MS, withTiming(0, { duration: LOGO_OUT_MS, easing: EASE_OUT }));
    logoTranslateY.value = withDelay(REVEAL_DELAY_MS, withTiming(-8, { duration: LOGO_OUT_MS, easing: EASE_OUT }));

    if (destination === 'home') {
      // Pure-transform curtain reveal: the overlay's height never changes
      // (stays a full extra screen tall, anchored at top:0), only its
      // translateY does. Translating it up by (windowHeight - headerHeight)
      // moves its bottom edge from the bottom of the screen to exactly
      // headerHeight — i.e. flush with Home's real green header — while its
      // (now off-screen) top edge never becomes visible. This reveals Home
      // from the bottom up without animating height/layout at all.
      const revealDistance = windowHeight - getHomeHeaderHeight();
      overlayTranslateY.value = withDelay(
        REVEAL_DELAY_MS,
        withTiming(-revealDistance, { duration: REVEAL_MS, easing: EASE_OUT }, (finished) => {
          if (finished) scheduleOnRN(onComplete);
        })
      );
    } else {
      // Login has no green header to land in — a plain fade reveals it instead.
      overlayOpacity.value = withDelay(
        REVEAL_DELAY_MS,
        withTiming(0, { duration: REVEAL_MS, easing: EASE_OUT }, (finished) => {
          if (finished) scheduleOnRN(onComplete);
        })
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  const overlayAnimatedStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
    transform: [{ translateY: overlayTranslateY.value }],
  }));

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }, { translateY: logoTranslateY.value }],
  }));

  return (
    <Animated.View
      style={[
        styles.overlay,
        { height: windowHeight, backgroundColor: NATIVE_SPLASH_BACKGROUND, pointerEvents: 'auto' },
        overlayAnimatedStyle,
      ]}
    >
      {/* Green is predominant for this overlay's entire lifetime — light
          status bar content throughout; removing this component on
          onComplete hands status bar control back to whatever screen is
          underneath (Home sets its own "light"; Login falls back to the
          root layout's default "dark"). */}
      <StatusBar style="light" />
      <Animated.Image
        source={SPLASH_LOGO_ASSET}
        resizeMode="contain"
        style={[{ width: NATIVE_SPLASH_LOGO_WIDTH, height: NATIVE_SPLASH_LOGO_HEIGHT }, logoAnimatedStyle]}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
