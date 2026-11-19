import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { Box } from '@/components/ui/box';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { AppHeader } from '@/components/shared/AppHeader';
import { DocumentViewerPlaceholder } from '@/components/shared/DocumentViewerPlaceholder';
import { recordAuditEvent } from '@/services/auditService';
import { getDocumentoDetail, markDocumentAsViewed } from '@/services/documentosService';
import type { ClientDocument } from '@/services/types';
import { COLORS } from '@/lib/colors';

/**
 * Audit boundary: OPEN was already recorded when Document Detail itself
 * opened. VIEW belongs here, and only here — fired by
 * DocumentViewerPlaceholder's onDisplayed callback once content has
 * genuinely been shown. This is also the only place "Novo" is cleared.
 */
export default function DocumentoVisualizarScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [document, setDocument] = useState<ClientDocument | null>(null);

  useEffect(() => {
    let cancelled = false;

    getDocumentoDetail(id).then((result) => {
      if (cancelled || !result) return;
      setDocument(result.document);
    });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleDisplayed = useCallback(() => {
    if (document) {
      recordAuditEvent({ type: 'VIEW', resourceType: 'document', resourceId: document.id });
      markDocumentAsViewed(document.id);
    }
  }, [document]);

  if (!document) {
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
      <DocumentViewerPlaceholder title={document.title} onDisplayed={handleDisplayed} />
    </SafeAreaView>
  );
}
