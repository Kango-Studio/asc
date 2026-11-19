import '@/global.css';

import { useCallback, useState } from 'react';
import { Redirect, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AnimatedSplashTransition } from '@/components/shared/AnimatedSplashTransition';
import { useAppInitialization } from '@/hooks/useAppInitialization';
import { ThemeProvider, useTheme } from '@/lib/theme/ThemeContext';

// Keeps the native splash (see app.json's expo-splash-screen plugin config)
// visible past auto-hide. Must run at module scope, before first render —
// wrapped because Fast Refresh can re-run this module and call it again,
// which throws. The matching hideAsync() call lives in
// AnimatedSplashTransition itself, fired the instant its first frame is
// ready to stand in for the native splash — see that component.
SplashScreen.preventAutoHideAsync().catch(() => {});

// Every screen owns its own navigation chrome: root tab screens render no
// header at all, and every secondary/internal screen renders
// components/shared/AppHeader itself. No route needs a native header here.
//
// This layout's own job is boot orchestration, not app logic: it holds the
// splash open via useAppInitialization (see hooks/useAppInitialization.ts
// and services/appInitialization.ts for what "essential" means) and, once
// ready, mounts the real app (already navigated to Login or the app shell)
// with AnimatedSplashTransition layered on top of it — see that component
// for the splash→Home/Login handoff itself. See PRODUCT.md "App startup"
// for the full flow this is preparing for (session → biometrics, not yet
// implemented → app).
export default function RootLayout() {
  const initState = useAppInitialization();
  const [showSplashTransition, setShowSplashTransition] = useState(true);

  const handleTransitionComplete = useCallback(() => {
    setShowSplashTransition(false);
  }, []);

  // Splash screen is still covering the app at this point — render nothing
  // rather than a screen that would just be replaced a moment later (the
  // white-flash / empty-Home / wrong-company sequences this task exists to
  // prevent).
  if (initState.status !== 'ready') {
    return null;
  }

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <RootStatusBar />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
          <Stack.Screen name="login" />
        </Stack>
        {!initState.hasSession ? (
          <Redirect href={initState.hasSeenOnboarding ? '/login' : '/onboarding'} />
        ) : null}

        {showSplashTransition ? (
          <AnimatedSplashTransition
            destination={initState.hasSession ? 'home' : 'login'}
            onComplete={handleTransitionComplete}
          />
        ) : null}
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

// The app-wide default — individual screens only ever override this when
// they sit on a non-adaptive background (Home's green header forces "light"
// unconditionally; AnimatedSplashTransition does the same for the same
// reason). Everywhere else inherits this, so it must track resolvedTheme,
// not be hardcoded — see PRODUCT.md "Dark Mode" item 22.
function RootStatusBar() {
  const { resolvedTheme } = useTheme();
  return <StatusBar style={resolvedTheme === 'dark' ? 'light' : 'dark'} />;
}
