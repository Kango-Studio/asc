import { useState } from 'react';
import { Image } from 'react-native';
import { router } from 'expo-router';

import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Text } from '@/components/ui/text';
import { signIn } from '@/services/sessionService';

/**
 * Minimal, functional Login — no real backend exists yet (see
 * sessionService.signIn), so this exists to make the Login branch of the
 * startup flow (app/_layout.tsx's <Redirect>) genuinely reachable and
 * testable, not as a finished auth screen. Biometrics slots in after
 * signIn() succeeds, before navigating into the app — see PRODUCT.md
 * "App startup" for the prepared (not yet implemented) flow.
 */
export default function LoginScreen() {
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    await signIn();
    router.replace('/');
  };

  return (
    <SafeAreaView className="flex-1 bg-surface">
      <Box className="flex-1 items-center justify-center px-8">
        {/* Official ASC mark, already in full brand color — resizeMode
            "contain" only, no tint/recolor per the brand manual's
            integrity rules; box matches the asset's own 999×753 ratio. */}
        <Image
          source={require('@/assets/logo-padrao.png')}
          style={{ width: 72, height: 54 }}
          resizeMode="contain"
        />
        <Heading size="lg" className="text-ink mt-5 text-center">
          ASC Mobile
        </Heading>
        <Text size="sm" className="text-ink-muted mt-1 text-center">
          Acompanhe suas guias, documentos e avisos da ASC Contábil.
        </Text>

        <Button className="mt-8 w-full rounded-full" onPress={handleSignIn} disabled={isSigningIn}>
          <ButtonText>{isSigningIn ? 'Entrando...' : 'Entrar'}</ButtonText>
        </Button>
      </Box>
    </SafeAreaView>
  );
}
