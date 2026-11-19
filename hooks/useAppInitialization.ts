import { useEffect, useState } from 'react';

import { initializeApp } from '@/services/appInitialization';

export type AppInitState = { status: 'loading' } | { status: 'ready'; hasSession: boolean; hasSeenOnboarding: boolean };

/**
 * Orchestrates boot-time initialization for app/_layout.tsx. The root
 * layout must keep the native splash screen visible for this hook's entire
 * 'loading' state and render nothing itself during it — see
 * SplashScreen.preventAutoHideAsync()/hideAsync() in _layout.tsx, which key
 * off `status` here rather than any individual screen's own data.
 */
export function useAppInitialization(): AppInitState {
  const [state, setState] = useState<AppInitState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    initializeApp().then((result) => {
      if (cancelled) return;
      setState({
        status: 'ready',
        hasSession: result.hasSession,
        hasSeenOnboarding: result.hasSeenOnboarding,
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
