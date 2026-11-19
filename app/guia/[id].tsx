import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';

import { Box } from '@/components/ui/box';
import { FadeIn } from '@/components/ui/fade-in';
import { Pressable } from '@/components/ui/pressable';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { SkeletonShimmerProvider } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { AppHeader } from '@/components/shared/AppHeader';
import { AmountStatusHero } from '@/components/guide-detail/AmountStatusHero';
import { DocumentSection } from '@/components/guide-detail/DocumentSection';
import { GuideDetailSkeleton } from '@/components/guide-detail/GuideDetailSkeleton';
import { GuideDetailsSection } from '@/components/guide-detail/GuideDetailsSection';
import { GuideIdentityHeader } from '@/components/guide-detail/GuideIdentityHeader';
import { PaymentSection } from '@/components/guide-detail/PaymentSection';
import { SupportSection } from '@/components/guide-detail/SupportSection';
import { useDelayedFlag } from '@/hooks/useDelayedFlag';
import { recordAuditEvent } from '@/services/auditService';
import { getGuiaDetail } from '@/services/guiaDetailService';
import type { GuiaDetailData } from '@/services/types';

type LoadState =
  | { status: 'loading' }
  | { status: 'ready'; data: GuiaDetailData }
  | { status: 'not-found' }
  | { status: 'error' };

export default function GuiaDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const openedForId = useRef<string | null>(null);

  const load = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      const result = await getGuiaDetail(id);
      if (!result) {
        setState({ status: 'not-found' });
        return;
      }
      setState({ status: 'ready', data: result });
      // Fires once per guide id — a valid Guide Detail open, not a VIEW.
      if (openedForId.current !== result.guide.id) {
        openedForId.current = result.guide.id;
        recordAuditEvent({ type: 'OPEN', resourceType: 'guide', resourceId: result.guide.id });
      }
    } catch {
      setState({ status: 'error' });
    }
  }, [id]);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const showSkeleton = useDelayedFlag(state.status === 'loading', 150);

  if (state.status === 'not-found') {
    return (
      <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
        <AppHeader title="Detalhes da guia" />
        <Box className="flex-1 items-center justify-center px-6">
          <Text className="text-ink text-center" bold>
            Guia não encontrada
          </Text>
          <Text className="text-ink-muted text-center mt-1" size="sm">
            Volte e tente novamente.
          </Text>
        </Box>
      </SafeAreaView>
    );
  }

  if (state.status === 'error') {
    return (
      <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
        <AppHeader title="Detalhes da guia" />
        <Box className="flex-1 items-center justify-center px-6">
          <Text className="text-ink text-center" bold>
            Não foi possível carregar esta guia agora.
          </Text>
          <Pressable onPress={load} accessibilityRole="button" hitSlop={8} className="mt-3">
            <Text size="sm" bold className="text-brand">
              Tentar novamente
            </Text>
          </Pressable>
        </Box>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
      <AppHeader title="Detalhes da guia" />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {showSkeleton ? (
          <SkeletonShimmerProvider>
            <GuideDetailSkeleton />
          </SkeletonShimmerProvider>
        ) : state.status === 'ready' ? (
          <FadeIn>
            <>
              <GuideIdentityHeader guide={state.data.guide} company={state.data.company} />
              <AmountStatusHero guide={state.data.guide} />
              {state.data.guide.status !== 'paid' ? <PaymentSection guide={state.data.guide} /> : null}
              <DocumentSection guide={state.data.guide} />
              <GuideDetailsSection guide={state.data.guide} company={state.data.company} />
              <SupportSection resourceType="guide" resourceId={state.data.guide.id} />
            </>
          </FadeIn>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
