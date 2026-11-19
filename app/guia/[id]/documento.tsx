import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { Box } from '@/components/ui/box';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { AppHeader } from '@/components/shared/AppHeader';
import { DocumentViewerPlaceholder } from '@/components/shared/DocumentViewerPlaceholder';
import { recordAuditEvent } from '@/services/auditService';
import { getGuiaDetail } from '@/services/guiaDetailService';
import type { Guide } from '@/services/types';
import { COLORS } from '@/lib/colors';

/**
 * Audit boundary: OPEN was already recorded when Guide Detail itself opened.
 * VIEW belongs here, and only here — fired by DocumentViewerPlaceholder's
 * onDisplayed callback once content has genuinely been shown, never merely
 * because this route was navigated to.
 */
export default function GuiaDocumentoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [guide, setGuide] = useState<Guide | null>(null);

  useEffect(() => {
    let cancelled = false;

    getGuiaDetail(id).then((result) => {
      if (cancelled || !result) return;
      setGuide(result.guide);
    });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleDisplayed = useCallback(() => {
    if (guide) {
      recordAuditEvent({ type: 'VIEW', resourceType: 'guide', resourceId: guide.id });
    }
  }, [guide]);

  if (!guide) {
    return (
      <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
        <AppHeader title="Documento" />
        <Box className="flex-1 items-center justify-center">
          <ActivityIndicator color={COLORS.brandPrimary} />
        </Box>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
      <AppHeader title="Documento" />
      <DocumentViewerPlaceholder title={guide.title} onDisplayed={handleDisplayed} />
    </SafeAreaView>
  );
}
