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
import { DocumentActionsSection } from '@/components/documento-detail/DocumentActionsSection';
import { DocumentDetailSkeleton } from '@/components/documento-detail/DocumentDetailSkeleton';
import { DocumentIdentityHeader } from '@/components/documento-detail/DocumentIdentityHeader';
import { DocumentInfoSection } from '@/components/documento-detail/DocumentInfoSection';
import { SupportSection } from '@/components/guide-detail/SupportSection';
import { useDelayedFlag } from '@/hooks/useDelayedFlag';
import { recordAuditEvent } from '@/services/auditService';
import { getDocumentoDetail, type DocumentoDetailData } from '@/services/documentosService';

type LoadState =
  | { status: 'loading' }
  | { status: 'ready'; data: DocumentoDetailData }
  | { status: 'not-found' }
  | { status: 'error' };

export default function DocumentoDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const openedForId = useRef<string | null>(null);

  const load = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      const result = await getDocumentoDetail(id);
      if (!result) {
        setState({ status: 'not-found' });
        return;
      }
      setState({ status: 'ready', data: result });
      // Fires once per document id — a valid Document Detail open, not a
      // VIEW. Opening this screen must never clear "Novo" by itself.
      if (openedForId.current !== result.document.id) {
        openedForId.current = result.document.id;
        recordAuditEvent({ type: 'OPEN', resourceType: 'document', resourceId: result.document.id });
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
        <AppHeader title="Documento" />
        <Box className="flex-1 items-center justify-center px-6">
          <Text className="text-ink text-center" bold>
            Documento não encontrado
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
        <AppHeader title="Documento" />
        <Box className="flex-1 items-center justify-center px-6">
          <Text className="text-ink text-center" bold>
            Não foi possível carregar este documento agora.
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
      <AppHeader title="Documento" />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {showSkeleton ? (
          <SkeletonShimmerProvider>
            <DocumentDetailSkeleton />
          </SkeletonShimmerProvider>
        ) : state.status === 'ready' ? (
          <FadeIn>
            <>
              <DocumentIdentityHeader document={state.data.document} company={state.data.company} />
              <DocumentActionsSection document={state.data.document} />
              <DocumentInfoSection document={state.data.document} company={state.data.company} />
              <SupportSection resourceType="document" resourceId={state.data.document.id} />
            </>
          </FadeIn>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
